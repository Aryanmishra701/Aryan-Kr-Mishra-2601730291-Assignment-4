function normalize(value) {
  return String(value ?? "").trim().toLowerCase().replace(/\s+/g, " ");
}
function evaluateQuiz(questions, submittedAnswers) {
  const submitted = new Map(Object.entries(submittedAnswers || {}));
  let score = 0;
  let totalMarks = 0;
  const answers = [];
  const topicMap = new Map();

  for (const q of questions) {
    const marks = Number(q.marks || 1);
    const answer = submitted.get(String(q._id)) ?? "";
    const isCorrect = normalize(answer) === normalize(q.correctAnswer);
    totalMarks += marks;
    if (isCorrect) score += marks;
    answers.push({ questionId: String(q._id), answer, isCorrect });
    const topic = q.topic || "General";
    const current = topicMap.get(topic) || { topic, correct: 0, total: 0 };
    current.total += 1;
    if (isCorrect) current.correct += 1;
    topicMap.set(topic, current);
  }
  return {
    score, totalMarks,
    percentage: totalMarks ? Math.round((score / totalMarks) * 100) : 0,
    answers, topicResults: [...topicMap.values()]
  };
}
module.exports = { normalize, evaluateQuiz };
