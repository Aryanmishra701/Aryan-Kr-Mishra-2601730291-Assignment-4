const router = require("express").Router();
const Quiz = require("../models/Quiz");
const User = require("../models/User");
const Attempt = require("../models/Attempt");
const { protect, adminOnly } = require("../middleware/auth");
router.use(protect, adminOnly);

router.get("/overview", async (_req, res, next) => {
  try {
    const [users, quizzes, attempts] = await Promise.all([
      User.countDocuments(), Quiz.countDocuments(), Attempt.countDocuments()
    ]);
    res.json({ users, quizzes, attempts });
  } catch (e) { next(e); }
});
router.post("/quizzes", async (req, res, next) => {
  try {
    const { title, category, questions } = req.body;
    if (!title || !category || !Array.isArray(questions) || !questions.length) return res.status(400).json({ message: "Title, category and at least one question are required" });
    const quiz = await Quiz.create(req.body);
    res.status(201).json({ quiz });
  } catch (e) { next(e); }
});
router.put("/quizzes/:id", async (req, res, next) => {
  try {
    const quiz = await Quiz.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });
    res.json({ quiz });
  } catch (e) { next(e); }
});
router.delete("/quizzes/:id", async (req, res, next) => {
  try {
    const quiz = await Quiz.findByIdAndDelete(req.params.id);
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });
    res.json({ message: "Quiz deleted" });
  } catch (e) { next(e); }
});
router.get("/users", async (_req, res, next) => {
  try {
    const users = await User.find().select("name email role createdAt").sort({ createdAt: -1 }).limit(100);
    res.json({ users });
  } catch (e) { next(e); }
});
module.exports = router;
