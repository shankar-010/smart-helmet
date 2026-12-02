
const { createClient } = require("@supabase/supabase-js");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY
);

module.exports = async (req, res) => {
  if (req.method === "POST") {
    if (
      req.headers["x-device-token"] !==
      process.env.SOS_DEVICE_TOKEN
    ) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    try {
      const { worker_id, message } = req.body;

      const { data, error } = await supabase
        .from("sos_alerts")
        .insert([{ worker_id, message }])
        .select();

      if (error) throw error;

      return res.status(201).json({
        success: true,
        message: "SOS alert saved",
        data
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: error.message });
    }
  }

  if (req.method === "GET") {
    try {
      const { data, error } = await supabase
        .from("sos_alerts")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      return res.status(200).json(data);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
};
