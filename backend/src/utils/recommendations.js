/**
 * Transparent, rule-based recommendation engine.
 * It uses recent topic-level accuracy; it is not a trained machine-learning model.
 */
function buildRecommendations(attempts) {
  const totals = new Map();
  for (const attempt of attempts) {
    for (const item of (attempt.topicResults || [])) {
      const row = totals.get(item.topic) || { topic: item.topic, correct: 0, total: 0 };
      row.correct += item.correct;
      row.total += item.total;
      totals.set(item.topic, row);
    }
  }
  const topicStats = [...totals.values()].map(x => ({
    topic: x.topic,
    accuracy: x.total ? Math.round((x.correct / x.total) * 100) : 0,
    questionsAttempted: x.total
  })).sort((a, b) => a.accuracy - b.accuracy);

  const weak = topicStats.filter(x => x.accuracy < 70);
  const recommendations = weak.slice(0, 3).map(x => ({
    topic: x.topic,
    accuracy: x.accuracy,
    advice: x.accuracy < 40
      ? `Revisit the fundamentals of ${x.topic}, then try an Easy quiz.`
      : `Practice more ${x.topic} questions and review explanations for incorrect answers.`,
    suggestedDifficulty: x.accuracy < 40 ? "Easy" : "Medium"
  }));
  if (!recommendations.length && topicStats.length) {
    recommendations.push({
      topic: topicStats[0].topic,
      accuracy: topicStats[0].accuracy,
      advice: "Good progress. Try a harder quiz to strengthen mastery.",
      suggestedDifficulty: "Hard"
    });
  }
  if (!topicStats.length) recommendations.push({
    topic: "Getting started",
    accuracy: 0,
    advice: "Complete your first quiz to receive topic-specific learning recommendations.",
    suggestedDifficulty: "Easy"
  });
  return { topicStats, recommendations, method: "rule-based topic accuracy analysis" };
}
module.exports = { buildRecommendations };
