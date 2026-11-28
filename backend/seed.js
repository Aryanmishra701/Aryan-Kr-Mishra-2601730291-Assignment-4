require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./src/models/User");
const Quiz = require("./src/models/Quiz");

const quizzes = [
  {
    title: "JavaScript Fundamentals", description: "Core concepts of JavaScript programming.",
    category: "Web Development", difficulty: "Easy", durationMinutes: 8, isPublished: true,
    questions: [
      { questionText: "Which keyword declares a block-scoped variable?", options: ["var", "let", "define", "dim"], correctAnswer: "let", topic: "JavaScript Basics", explanation: "let declares a block-scoped variable.", marks: 1 },
      { questionText: "Which method converts a string to lowercase?", options: ["lower()", "toLowerCase()", "caseDown()", "trim()"], correctAnswer: "toLowerCase()", topic: "String Methods", explanation: "toLowerCase returns a lowercase string.", marks: 1 },
      { questionText: "Which array method adds an item to the end?", options: ["pop()", "shift()", "push()", "slice()"], correctAnswer: "push()", topic: "Arrays", explanation: "push appends one or more elements.", marks: 1 },
      { questionText: "What does === compare?", options: ["Values only", "Types only", "Value and type", "Object keys"], correctAnswer: "Value and type", topic: "Operators", explanation: "Strict equality does not coerce types.", marks: 1 },
      { questionText: "Which structure repeats while a condition is true?", options: ["if", "while", "switch", "try"], correctAnswer: "while", topic: "Control Flow", explanation: "A while loop repeats while its condition is true.", marks: 1 }
    ]
  },
  {
    title: "HTML & CSS Essentials", description: "Foundational markup and styling concepts.",
    category: "Web Development", difficulty: "Easy", durationMinutes: 8, isPublished: true,
    questions: [
      { questionText: "What does HTML stand for?", options: ["HyperText Markup Language", "HighText Machine Language", "Hyperlink Text Management Language", "Home Tool Markup Language"], correctAnswer: "HyperText Markup Language", topic: "HTML", marks: 1 },
      { questionText: "Which element creates a hyperlink?", options: ["<p>", "<a>", "<linkto>", "<href>"], correctAnswer: "<a>", topic: "HTML Elements", marks: 1 },
      { questionText: "Which CSS property changes text color?", options: ["font-style", "background", "color", "text-decoration"], correctAnswer: "color", topic: "CSS", marks: 1 },
      { questionText: "Which layout system is one-dimensional?", options: ["Grid", "Flexbox", "Table", "Float"], correctAnswer: "Flexbox", topic: "CSS Layout", marks: 1 },
      { questionText: "Where is the page title normally placed?", options: ["body", "footer", "head", "main"], correctAnswer: "head", topic: "HTML Structure", marks: 1 }
    ]
  },
  {
    title: "AIML Foundations", description: "Introductory artificial intelligence and machine learning.",
    category: "Artificial Intelligence", difficulty: "Medium", durationMinutes: 10, isPublished: true,
    questions: [
      { questionText: "Which is a supervised learning task?", options: ["Clustering", "Classification", "Dimensionality reduction", "Association discovery"], correctAnswer: "Classification", topic: "Supervised Learning", marks: 1 },
      { questionText: "Which algorithm is commonly used for clustering?", options: ["K-Means", "Linear Regression", "Naive Bayes", "Decision Tree"], correctAnswer: "K-Means", topic: "Unsupervised Learning", marks: 1 },
      { questionText: "What is the purpose of a training set?", options: ["Final deployment", "Fit model parameters", "Store passwords", "Render charts"], correctAnswer: "Fit model parameters", topic: "Model Training", marks: 1 },
      { questionText: "What does overfitting mean?", options: ["Model is too simple", "Model memorizes training patterns and generalizes poorly", "Dataset has no labels", "Model has no parameters"], correctAnswer: "Model memorizes training patterns and generalizes poorly", topic: "Model Evaluation", marks: 1 },
      { questionText: "Which metric is the fraction of correct predictions?", options: ["Recall", "Precision", "Accuracy", "F1 only"], correctAnswer: "Accuracy", topic: "Model Evaluation", marks: 1 }
    ]
  }
];

async function run() {
  await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/promptquizzer");
  const adminEmail = "admin@promptquizzer.local";
  const existing = await User.findOne({ email: adminEmail });
  if (!existing) await User.create({
    name: "PromptQuizzer Admin", email: adminEmail,
    passwordHash: await bcrypt.hash("Admin@12345", 12), role: "admin"
  });
  for (const data of quizzes) {
    if (!await Quiz.findOne({ title: data.title })) await Quiz.create(data);
  }
  console.log("Seed complete. Demo admin: admin@promptquizzer.local / Admin@12345");
  console.log("Change the demo password before any public deployment.");
  await mongoose.disconnect();
}
run().catch(e => { console.error(e); process.exit(1); });
