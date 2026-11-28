# PromptQuizzer Test Plan

## Automated unit tests
Run `npm test`.

| Test case | Expected result |
|---|---|
| Normalize uppercase and spaces | Equivalent lowercase normalized string |
| Weighted answer scoring | Correct mark total and percentage |
| Topic aggregation | Correct and total counts per topic |
| Weak-topic rule | Recommendation identifies topic below threshold |
| No attempt history | First-quiz guidance is returned |

## Manual integration checklist
1. Start MongoDB and run `npm run seed`.
2. Register a new student.
3. Log in with the new student.
4. Confirm quiz catalogue is visible.
5. Open a quiz and select answers.
6. Submit before the timer expires.
7. Confirm score and topic breakdown display.
8. Refresh analytics and verify attempt persistence.
9. Check leaderboard aggregation.
10. Log in as demo administrator and create a quiz.
11. Verify student cannot access `/api/admin/overview`.
12. Verify correct answers are not included in `GET /api/quizzes/:id`.

## Known scope limits
- The timer is client-side UX; robust server-enforced attempt deadlines would require a server-issued attempt session and expiry validation.
- The current recommendation engine is rule-based, not trained ML.
- Integration tests require a disposable MongoDB test database.
