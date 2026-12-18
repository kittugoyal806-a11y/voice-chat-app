require("dotenv").config();

const express = require("express");
const walletRoutes = require("./wallet");

const app = express();

app.use(express.json({ limit: "20kb" }));

app.get("/", (req, res) => {
  res.json({
    name: "Voice Chat API",
    status: "running"
  });
});

app.use("/api", walletRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
