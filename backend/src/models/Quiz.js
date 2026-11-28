const mongoose = require("mongoose");
const questionSchema = new mongoose.Schema({
  questionText: { type: String, required: true },
  options: { type: [String], default: [] },
  correctAnswer: { type: String, required: true, select: false },
  explanation: { type: String, default: "" },
  topic: { type: String, default: "General" },
  marks: { type: Number, default: 1, min: 1 }
});
const quizSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  category: { type: String, required: true, index: true },
  difficulty: { type: String, enum: ["Easy", "Medium", "Hard"], default: "Easy" },
  durationMinutes: { type: Number, default: 10, min: 1 },
  isPublished: { type: Boolean, default: true },
  questions: { type: [questionSchema], validate: v => v.length > 0 }
}, { timestamps: true });
module.exports = mongoose.model("Quiz", quizSchema);
