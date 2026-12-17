
// const { createClient } = require("@supabase/supabase-js");

// const supabase = createClient(
//   process.env.SUPABASE_URL,
//   process.env.SUPABASE_SECRET_KEY
// );

// module.exports = async (req, res) => {
//   if (req.method !== "GET") {
//     return res.status(405).json({ error: "GET method required" });
//   }

//   try {
//     const { data, error } = await supabase
//       .from("media_files")
//       .select("*")
//       .order("captured_at", { ascending: false });

//     if (error) throw error;

//     const media = await Promise.all(
//       data.map(async (item) => {
//         const { data: signed, error: signedError } =
//           await supabase.storage
//             .from(process.env.SUPABASE_BUCKET)
//             .createSignedUrl(item.storage_path, 3600);

//         if (signedError) throw signedError;

//         return {
//           ...item,
//           url: signed.signedUrl
//         };
//       })
//     );

//     return res.status(200).json(media);
//   } catch (error) {
//     console.error(error);
//     return res.status(500).json({ error: "Could not load media" });
//   }
// };




// const { createClient } = require("@supabase/supabase-js");

// const supabase = createClient(
//   process.env.SUPABASE_URL,
//   process.env.SUPABASE_SECRET_KEY
// );

// module.exports = async (req, res) => {
//   if (req.method !== "GET") {
//     return res.status(405).json({ error: "GET method required" });
//   }

//   try {
//     const { data, error } = await supabase
//       .from("media_files")
//       .select("*")
//       .order("captured_at", { ascending: false });

//     if (error) throw error;

//     const media = [];

//     for (const item of data) {
//       const { data: signed, error: signedError } =
//         await supabase.storage
//           .from(process.env.SUPABASE_BUCKET)
//           .createSignedUrl(item.storage_path, 3600);

//       if (signedError) {
//         console.error("Skipping unavailable file:", {
//           id: item.id,
//           storage_path: item.storage_path,
//           error: signedError.message
//         });
//         continue;
//       }

//       media.push({
//         ...item,
//         url: signed.signedUrl
//       });
//     }

//     return res.status(200).json(media);

//   } catch (error) {
//     console.error("Media API error:", error);

//     return res.status(500).json({
//       error: "Could not load media"
//     });
//   }
// };





const { createClient } = require("@supabase/supabase-js");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY
);

module.exports = async (req, res) => {
  try {
    // GET: Load media
    if (req.method === "GET") {
      const { data, error } = await supabase
        .from("media_files")
        .select("*")
        .order("captured_at", { ascending: false });

      if (error) throw error;

      // const media = [];

      // for (const item of data) {
      //   const { data: signed, error: signedError } =
      //     await supabase.storage
      //       .from(process.env.SUPABASE_BUCKET)
      //       .createSignedUrl(item.storage_path, 3600);

      //   if (signedError) {
      //     console.error("Skipping unavailable file:", signedError.message);
      //     continue;
      //   }

      //   media.push({
      //     ...item,
      //     url: signed.signedUrl
      //   });
      // }

      //new1st

      const media = await Promise.all(
  data.map(async (item) => {
    const { data: signed, error: signedError } =
      await supabase.storage
        .from(process.env.SUPABASE_BUCKET)
        .createSignedUrl(item.storage_path, 3600);

    if (signedError) {
      console.error("Skipping unavailable file:", signedError.message);
      return null;
    }

    return {
      ...item,
      url: signed.signedUrl
    };
  })
);

const validMedia = media.filter(Boolean);

      return res.status(200).json(validMedia);
    }

    // DELETE: Delete media
    if (req.method === "DELETE") {
      const id = req.query.id;

      if (!id) {
        return res.status(400).json({ error: "Media ID required" });
      }

      const { data: item, error: findError } = await supabase
        .from("media_files")
        .select("id, storage_path")
        .eq("id", id)
        .single();

      if (findError || !item) {
        return res.status(404).json({ error: "Media not found" });
      }

      const { error: storageError } = await supabase.storage
        .from(process.env.SUPABASE_BUCKET)
        .remove([item.storage_path]);

      if (storageError) throw storageError;

      const { error: deleteError } = await supabase
        .from("media_files")
        .delete()
        .eq("id", id);

      if (deleteError) throw deleteError;

      return res.status(200).json({
        success: true,
        message: "Media deleted successfully"
      });
    }

    return res.status(405).json({
      error: "Method not allowed"
    });

  } catch (error) {
    console.error("Media API error:", error);

    return res.status(500).json({
      error: "Media operation failed",
      details: error.message
    });
  }
};
