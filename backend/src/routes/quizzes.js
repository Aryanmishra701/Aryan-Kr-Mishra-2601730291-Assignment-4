const router = require("express").Router();
const Quiz = require("../models/Quiz");
const { protect } = require("../middleware/auth");

router.get("/", protect, async (req, res, next) => {
  try {
    const { category, difficulty } = req.query;
    const filter = { isPublished: true };
    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;
    const quizzes = await Quiz.find(filter).select("title description category difficulty durationMinutes questions").sort({ createdAt: -1 });
    res.json({ quizzes: quizzes.map(q => ({
      id: q._id, title: q.title, description: q.description, category: q.category,
      difficulty: q.difficulty, durationMinutes: q.durationMinutes, questionCount: q.questions.length,
      totalMarks: q.questions.reduce((s, x) => s + x.marks, 0)
    })) });
  } catch (e) { next(e); }
});
router.get("/:id", protect, async (req, res, next) => {
  try {
    const quiz = await Quiz.findOne({ _id: req.params.id, isPublished: true });
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });
    res.json({ quiz: {
      id: quiz._id, title: quiz.title, description: quiz.description, category: quiz.category,
      difficulty: quiz.difficulty, durationMinutes: quiz.durationMinutes,
      questions: quiz.questions.map(q => ({ id: q._id, questionText: q.questionText, options: q.options, topic: q.topic, marks: q.marks }))
    }});
  } catch (e) { next(e); }
});
module.exports = router;
