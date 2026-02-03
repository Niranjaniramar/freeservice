const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    {
      id: 1,
      name: "Annadhanam Centre",
      address: "Kodungaiyur, Chennai – 600118",
      notes: "Free lunch daily",
      verification: "Verified"
    }
  ]);
});

module.exports = router;
