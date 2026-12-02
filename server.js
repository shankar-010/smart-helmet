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

app.listen(3000, () => {
  console.log("SOS server running at http://localhost:3000");
});