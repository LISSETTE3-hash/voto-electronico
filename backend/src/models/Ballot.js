const mongoose = require("mongoose");

const BallotSchema = new mongoose.Schema({
  index: { type: Number, required: true },  // ← SIN "unique"

  group: { type: String, required: true },

  candidate: { type: String, required: true },

  status: {
    type: String,
    enum: ["confirmed", "cancelled", "audited"],
    required: true
  },

  confirmationCode: { type: String, required: true }
});

module.exports = mongoose.model("Ballot", BallotSchema);
