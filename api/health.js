
module.exports = (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Smart Helmet Backend is running!",
    timestamp: new Date().toISOString()
  });
};
