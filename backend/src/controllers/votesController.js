const Ballot = require('../models/Ballot');
const Bulletin = require('../models/Bulletin');

let ballotCounter = 1;

function genCode() {
  return Math.random().toString(36).substring(2, 14)
    .toUpperCase().match(/.{1,4}/g).join('-');
}

exports.createBallot = async (req, res) => {
  try {
    console.log("📥 datos recibidos:", req.body);

    const { group, candidate, confirm } = req.body;

    const id = ballotCounter++;
    const code = genCode();

    const ballot = new Ballot({
      index: id,
      group,
      candidate,
      status: confirm ? "confirmed" : "cancelled",
      confirmationCode: code
    });

    await ballot.save();

    await new Bulletin({
      electionId: 39,
      questionId: 1,
      ballotId: id,
      status: confirm ? "confirmed" : "cancelled",
      confirmationCode: code,
      candidate: confirm ? undefined : candidate
    }).save();

    res.json({
      receiptId: id,
      code: code
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al registrar el voto." });
  }
};

exports.getReceipt = async (req, res) => {
  const id = req.params.id;
  const item = await Ballot.findOne({ index: id });
  res.json(item);
};

exports.getResults = async (req, res) => {
  const results = await Ballot.aggregate([
    { $match: { status: "confirmed" }},
    { $group: { _id: "$candidate", total: { $sum: 1 }}}
  ]);
  res.json(results);
};
