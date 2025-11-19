const express = require("express");
const router = express.Router();
const Bulletin = require("../models/Bulletin");

router.get("/", async (req, res) => {
  try {
    const data = await Bulletin.find().sort({ ballotId: 1 });
    res.json({ bulletin: data });
  } catch (err) {
    res.status(500).json({ error: "Error obteniendo tablero público." });
  }
});

module.exports = router;
