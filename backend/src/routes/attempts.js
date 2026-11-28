const router = require("express").Router();
const mongoose = require("mongoose");
const Quiz = require("../models/Quiz");
const Attempt = require("../models/Attempt");
const { protect } = require("../middleware/auth");
const { evaluateQuiz } = require("../utils/scoring");
const { buildRecommendations } = require("../utils/recommendations");

router.post("/", protect, async (req, res, next) => {
  try {
    const { quizId, answers, timeTakenSeconds = 0 } = req.body;
    if (!mongoose.isValidObjectId(quizId)) return res.status(400).json({ message: "Valid quizId is required" });
    const quiz = await Quiz.findOne({ _id: quizId, isPublished: true }).select("+questions.correctAnswer");
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });
    const result = evaluateQuiz(quiz.questions, answers);
    const attempt = await Attempt.create({
      user: req.user._id, quiz: quiz._id, ...result,
      timeTakenSeconds: Math.max(0, Math.min(Number(timeTakenSeconds) || 0, quiz.durationMinutes * 60))
    });
    res.status(201).json({
      result: { attemptId: attempt._id, quizTitle: quiz.title, score: result.score, totalMarks: result.totalMarks,
        percentage: result.percentage, answers: result.answers, topicResults: result.topicResults }
    });
  } catch (e) { next(e); }
});
router.get("/mine", protect, async (req, res, next) => {
  try {
    const attempts = await Attempt.find({ user: req.user._id }).populate("quiz", "title category").sort({ completedAt: -1 }).limit(50);
    res.json({ attempts });
  } catch (e) { next(e); }
});
router.get("/analytics", protect, async (req, res, next) => {
  try {
    const attempts = await Attempt.find({ user: req.user._id }).sort({ completedAt: -1 }).limit(100);
    const count = attempts.length;
    const average = count ? Math.round(attempts.reduce((s, a) => s + a.percentage, 0) / count) : 0;
    const recommendations = buildRecommendations(attempts);
    res.json({ summary: { attempts: count, averagePercentage: average, bestPercentage: count ? Math.max(...attempts.map(a => a.percentage)) : 0 },
      trend: attempts.slice(0, 10).reverse().map(a => ({ date: a.completedAt, percentage: a.percentage })),
      ...recommendations });
  } catch (e) { next(e); }
});
router.get("/leaderboard", protect, async (_req, res, next) => {
  try {
    const rows = await Attempt.aggregate([
      { $group: { _id: "$user", average: { $avg: "$percentage" }, attempts: { $sum: 1 }, best: { $max: "$percentage" } } },
      { $sort: { average: -1, best: -1, attempts: -1 } }, { $limit: 20 },
      { $lookup: { from: "users", localField: "_id", foreignField: "_id", as: "profile" } },
      { $unwind: "$profile" },
      { $project: { name: "$profile.name", average: { $round: ["$average", 1] }, attempts: 1, best: 1 } }
    ]);
    res.json({ leaderboard: rows });
  } catch (e) { next(e); }
});
module.exports = router;
