require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./db/connect");

const app = express();
app.use(cors());            // ✅ VERY IMPORTANT
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "Server is healthy ✅" });
});

connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
