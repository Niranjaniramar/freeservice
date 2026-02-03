require("dotenv").config(); // ✅ MUST be at the top

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
const foodRoute = require("./routes/foodRoute");
const registerRoute = require("./routes/registerRoute");

app.use("/api/food", foodRoute);
app.use("/api/register", registerRoute);

// Test route
app.get("/", (req, res) => {
  res.send("SevaSphere Backend is Running 🚀");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
