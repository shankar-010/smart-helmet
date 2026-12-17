const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFile } = require("child_process");
const { promisify } = require("util");

const runFFmpeg = promisify(execFile);
const ffmpegPath = require("ffmpeg-static");
require("dotenv").config({ path: ".env" });

const express = require("express");
const { createClient } = require("@supabase/supabase-js");

const app = express();
app.use(express.json());
app.use(express.static(__dirname));
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY
);

app.post("/api/sos", async (req, res) => {
  if (req.headers["x-device-token"] !== process.env.SOS_DEVICE_TOKEN) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const { worker_id, message } = req.body;

  const { data, error } = await supabase
    .from("sos_alerts")
    .insert([{ worker_id, message }])
    .select();

  if (error) {
    console.error(error);
    return res.status(500).json({ error: error.message });
  }

  res.status(201).json({
    success: true,
    message: "SOS alert saved",
    data
  });
});

app.get("/api/sos", async (req, res) => {
  const { data, error } = await supabase
    .from("sos_alerts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return res.status(500).json({ error: error.message });

  res.json(data);
});



// PHOTO UPLOAD API
app.post("/api/upload", async (req, res) => {
  if (
    req.headers["x-device-token"] !== process.env.MEDIA_DEVICE_TOKEN
  ) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    const chunks = [];

    for await (const chunk of req) {
      chunks.push(chunk);
    }

    const buffer = Buffer.concat(chunks);

    if (!buffer.length) {
      return res.status(400).json({ error: "Empty photo" });
    }

    if (buffer.length > 4 * 1024 * 1024) {
      return res.status(413).json({ error: "Photo too large" });
    }

    if (
      req.headers["content-type"] !== "image/jpeg" ||
      buffer[0] !== 0xFF ||
      buffer[1] !== 0xD8
    ) {
      return res.status(415).json({ error: "Invalid JPEG" });
    }

    const fileName = `photo-${Date.now()}.jpg`;
    const storagePath = `photos/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from(process.env.SUPABASE_BUCKET)
      .upload(storagePath, buffer, {
        contentType: "image/jpeg"
      });

    if (uploadError) throw uploadError;

    const { error: dbError } = await supabase
      .from("media_files")
      .insert({
        file_name: fileName,
        file_type: "photo",
        storage_path: storagePath,
        captured_at: new Date().toISOString()
      });

    if (dbError) {
      await supabase.storage
        .from(process.env.SUPABASE_BUCKET)
        .remove([storagePath]);
      throw dbError;
    }

    res.status(201).json({
      success: true,
      file_name: fileName
    });

  } catch (error) {
    console.error("Photo upload error:", error);
    res.status(500).json({ error: "Upload failed" });
  }
});


// MEDIA LIST API

// MEDIA LIST API
app.get("/api/media", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("media_files")
      .select("*")
      .order("captured_at", { ascending: false });

    if (error) throw error;


const startTime = Date.now();

const mediaResults = await Promise.all(
  data.map(async (item) => {
    try {
      const { data: signed, error: signedError } =
        await supabase.storage
          .from(process.env.SUPABASE_BUCKET)
          .createSignedUrl(item.storage_path, 3600);

      if (signedError || !signed?.signedUrl) {
        console.error("MISSING STORAGE FILE:", {
          id: item.id,
          file_name: item.file_name,
          storage_path: item.storage_path,
          error: signedError?.message
        });

        return null;
      }

      return {
        ...item,
        url: signed.signedUrl
      };
    } catch (fileError) {
      console.error("Skipping file:", item.file_name, fileError.message);
      return null;
    }
  })
);

const media = mediaResults.filter(Boolean);

console.log(
  `Media loaded: ${media.length} of ${data.length} files in ${Date.now() - startTime}ms`
);

    return res.json(media);

  } catch (error) {
    console.error("Media loading error:", error);

    return res.status(500).json({
      error: "Could not load media",
      details: error.message
    });
  }
});



// VIDEO UPLOAD API - LOCAL TESTING

app.post("/api/upload-video", async (req, res) => {
  if (req.headers["x-device-token"] !== process.env.MEDIA_DEVICE_TOKEN) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  let tempDir;

  try {
    const chunks = [];
    let totalSize = 0;
    const MAX_SIZE = 45 * 1024 * 1024;

    for await (const chunk of req) {
      totalSize += chunk.length;

      if (totalSize > MAX_SIZE) {
        return res.status(413).json({ error: "Video exceeds 45 MB" });
      }

      chunks.push(chunk);
    }

    const buffer = Buffer.concat(chunks);

    if (
      buffer.length < 12 ||
      buffer.toString("ascii", 0, 4) !== "RIFF" ||
      buffer.toString("ascii", 8, 12) !== "AVI "
    ) {
      return res.status(415).json({ error: "Invalid AVI video" });
    }

    // Create temporary files
    tempDir = await fs.promises.mkdtemp(
      path.join(os.tmpdir(), "helmet-video-")
    );

    const inputPath = path.join(tempDir, "input.avi");
    const outputPath = path.join(tempDir, "output.mp4");

    await fs.promises.writeFile(inputPath, buffer);

    // Convert AVI to browser-compatible MP4
    await runFFmpeg(ffmpegPath, [
      "-y",
      "-i", inputPath,
      "-c:v", "libx264",
      "-preset", "ultrafast",
      "-crf", "23",
      "-pix_fmt", "yuv420p",
      "-movflags", "+faststart",
      outputPath
    ]);

    const mp4Buffer = await fs.promises.readFile(outputPath);

    if (!mp4Buffer.length) {
      throw new Error("MP4 conversion produced an empty file");
    }

    const fileName = `video-${Date.now()}.mp4`;
    const storagePath = `videos/${fileName}`;

    // Upload converted MP4 to Supabase
    const { error: uploadError } = await supabase.storage
      .from(process.env.SUPABASE_BUCKET)
      .upload(storagePath, mp4Buffer, {
        contentType: "video/mp4",
        upsert: false
      });

    if (uploadError) throw uploadError;

    const { error: dbError } = await supabase
      .from("media_files")
      .insert({
        file_name: fileName,
        file_type: "video",
        storage_path: storagePath,
        captured_at: new Date().toISOString()
      });

    if (dbError) {
      await supabase.storage
        .from(process.env.SUPABASE_BUCKET)
        .remove([storagePath]);

      throw dbError;
    }

    return res.status(201).json({
      success: true,
      file_name: fileName,
      format: "mp4"
    });

  } catch (error) {
    console.error("Video conversion/upload error:", error);
    return res.status(500).json({
      error: "Video conversion or upload failed",
      details: error.message
    });

  } finally {
    if (tempDir) {
      await fs.promises.rm(tempDir, {
        recursive: true,
        force: true
      });
    }
  }
});


app.delete("/api/media/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "Invalid media ID" });
    }

    // Find media record
    const { data: item, error: findError } = await supabase
      .from("media_files")
      .select("*")
      .eq("id", id)
      .single();

    if (findError || !item) {
      return res.status(404).json({ error: "Media not found" });
    }

    // Delete file from Supabase Storage
    const { error: storageError } = await supabase.storage
      .from(process.env.SUPABASE_BUCKET)
      .remove([item.storage_path]);

    if (storageError) throw storageError;

    // Delete database record
    const { error: deleteError } = await supabase
      .from("media_files")
      .delete()
      .eq("id", id);

    if (deleteError) throw deleteError;

    return res.json({
      success: true,
      message: "Media deleted",
      file_name: item.file_name
    });

  } catch (error) {
    console.error("Delete error:", error);
    return res.status(500).json({ error: error.message });
  }
});


app.listen(3000, () => {
  console.log("SOS server running at http://localhost:3000");
});