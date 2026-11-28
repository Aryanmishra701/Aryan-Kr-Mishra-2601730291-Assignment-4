const mongoose = require("mongoose");
const attemptSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  quiz: { type: mongoose.Schema.Types.ObjectId, ref: "Quiz", required: true },
  answers: [{ questionId: String, answer: String, isCorrect: Boolean }],
  score: { type: Number, required: true },
  totalMarks: { type: Number, required: true },
  percentage: { type: Number, required: true },
  timeTakenSeconds: { type: Number, default: 0 },
  topicResults: [{ topic: String, correct: Number, total: Number }],
  completedAt: { type: Date, default: Date.now }
}, { timestamps: true });
module.exports = mongoose.model("Attempt", attemptSchema);
