const test = require("node:test");
const assert = require("node:assert/strict");
const { normalize, evaluateQuiz } = require("./scoring");
const { buildRecommendations } = require("./recommendations");

test("normalize ignores case and surrounding/repeated whitespace", () => {
  assert.equal(normalize("  JaVaScript   "), "javascript");
});
test("evaluateQuiz calculates score and topic totals", () => {
  const questions = [
    { _id: "1", correctAnswer: "Paris", topic: "Geography", marks: 2 },
    { _id: "2", correctAnswer: "4", topic: "Math", marks: 1 }
  ];
  const result = evaluateQuiz(questions, { "1": " paris ", "2": "5" });
  assert.equal(result.score, 2);
  assert.equal(result.totalMarks, 3);
  assert.equal(result.percentage, 67);
  assert.equal(result.topicResults.length, 2);
});
test("recommendations flag topics below 70 percent", () => {
  const result = buildRecommendations([{ topicResults: [{ topic: "Arrays", correct: 1, total: 5 }] }]);
  assert.equal(result.recommendations[0].topic, "Arrays");
  assert.equal(result.recommendations[0].suggestedDifficulty, "Easy");
});
test("new learners receive a first-quiz recommendation", () => {
  const result = buildRecommendations([]);
  assert.equal(result.recommendations[0].topic, "Getting started");
});
