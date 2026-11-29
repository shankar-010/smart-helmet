
const { createClient } = require("@supabase/supabase-js");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY
);

module.exports = async (req, res) => {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "GET method required" });
  }

  try {
    const { data, error } = await supabase
      .from("media_files")
      .select("*")
      .order("captured_at", { ascending: false });

    if (error) throw error;

    const media = await Promise.all(
      data.map(async (item) => {
        const { data: signed, error: signedError } =
          await supabase.storage
            .from(process.env.SUPABASE_BUCKET)
            .createSignedUrl(item.storage_path, 3600);

        if (signedError) throw signedError;

        return {
          ...item,
          url: signed.signedUrl
        };
      })
    );

    return res.status(200).json(media);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Could not load media" });
  }
};
