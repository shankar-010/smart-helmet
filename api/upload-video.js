
const { createClient } = require("@supabase/supabase-js");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY
);

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "POST required" });
  }

  if (
    !process.env.MEDIA_DEVICE_TOKEN ||
    req.headers["x-device-token"] !== process.env.MEDIA_DEVICE_TOKEN
  ) {
    return res.status(401).json({ error: "Unauthorized device" });
  }

  let chunks = [];
  let totalSize = 0;
  const MAX_SIZE = 4 * 1024 * 1024;

  try {
    for await (const chunk of req) {
      totalSize += chunk.length;

      if (totalSize > MAX_SIZE) {
        return res.status(413).json({ error: "Video exceeds 4 MB" });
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

    const fileName = `video-${Date.now()}.avi`;
    const storagePath = `videos/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from(process.env.SUPABASE_BUCKET)
      .upload(storagePath, buffer, {
        contentType: "video/x-msvideo",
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
      format: "avi"
    });

  } catch (error) {
    console.error("Video upload error:", error);
    return res.status(500).json({
      error: "Video upload failed",
      details: error.message
    });
  }
};

module.exports.config = {
  api: {
    bodyParser: false
  }
};
