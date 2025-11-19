const mongoose = require('mongoose');

const BulletinSchema = new mongoose.Schema({
  electionId: { type: Number, required: true },
  questionId: { type: Number, required: true },
  ballotId: { type: Number, required: true },
  status: { type: String, required: true },
  confirmationCode: { type: String, required: true },
  candidate: { type: String, default: null }, // solo si es auditado/cancelado
  revealedSecrets: { type: Object, default: null }
}, { timestamps: true });

module.exports = mongoose.model('Bulletin', BulletinSchema);
