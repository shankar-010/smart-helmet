module.exports.config = {
  api: {
    bodyParser: false
  }
};
const { createClient } = require("@supabase/supabase-js");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY
);

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "POST method required" });
  }

  try {
    const chunks = [];

    for await (const chunk of req) {
      chunks.push(chunk);
    }

    const fileBuffer = Buffer.concat(chunks);


    if (!fileBuffer.length) {
  return res.status(400).json({ error: "Empty file" });
}

if (fileBuffer.length > 4 * 1024 * 1024) {
  return res.status(413).json({ error: "File too large" });
}

if (
  req.headers["content-type"] !== "image/jpeg" &&
  req.headers["content-type"] !== "image/jpg"
) {
  return res.status(415).json({ error: "JPEG images only" });
}

    if (!fileBuffer.length) {
      return res.status(400).json({ error: "No photo received" });
    }

    if (fileBuffer.length > 4 * 1024 * 1024) {
      return res.status(413).json({ error: "Photo must be under 4 MB" });
    }

    const fileName = `photo-${Date.now()}.jpg`;
    const storagePath = fileName;

    const { error: uploadError } = await supabase.storage
      .from(process.env.SUPABASE_BUCKET)
      .upload(storagePath, fileBuffer, {
        contentType: "image/jpeg",
        upsert: false
      });

    if (uploadError) throw uploadError;

    const capturedAt = req.headers["x-captured-at"] || new Date().toISOString();

    const { error: dbError } = await supabase
      .from("media_files")
      .insert({
        file_name: fileName,
        file_type: "photo",
        storage_path: storagePath,
        captured_at: capturedAt
      });

    if (dbError) throw dbError;

    return res.status(200).json({
      success: true,
      message: "Photo saved successfully",
      file_name: fileName
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Photo upload failed" });
  }
};
