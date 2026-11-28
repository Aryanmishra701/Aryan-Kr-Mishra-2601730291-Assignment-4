# PromptQuizzer
**An Interactive Web-Based Quiz and Assessment Management System**

PromptQuizzer is a full-stack B.Tech capstone starter implementation. It extends the supplied JavaScript console quiz assignment into a browser-based platform with student accounts, quiz categories, timed attempts, automatic scoring, analytics, a leaderboard, admin quiz creation, and rule-based personalized learning recommendations.

## Technology
- Frontend: HTML, CSS, vanilla JavaScript
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Authentication: JWT and bcrypt password hashing
- Tests: Node.js built-in test runner

## Features
- Student registration and login
- Admin/student roles
- Published quiz catalogue
- Timed multiple-choice quizzes
- Server-side answer evaluation and score persistence
- Per-topic accuracy analysis
- Rule-based recommendations for weak topics
- Leaderboard based on average quiz percentage
- Admin overview, quiz creation, editing/deletion API, and user listing
- Responsive dark dashboard UI

## Prerequisites
- Node.js 18 or later
- npm
- MongoDB 6/7, local or hosted

## Run locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create an environment file:
   ```bash
   cp .env.example .env
   ```
   Set a long, random `JWT_SECRET`. Set `MONGODB_URI` to your MongoDB connection string.
3. Start MongoDB. For Docker:
   ```bash
   docker compose up -d mongodb
   ```
4. Seed sample quizzes and a demo administrator:
   ```bash
   npm run seed
   ```
5. Start the app:
   ```bash
   npm start
   ```
6. Open http://localhost:5000

Demo admin credentials (local development only):
- Email: `admin@promptquizzer.local`
- Password: `Admin@12345`

**Change or remove the demo admin credentials before deploying publicly.**

## Tests
Run:
```bash
npm test
```
The tests cover answer normalization, score calculation, topic-level results, and recommendation rules. API integration tests should be added against a disposable test MongoDB before production release.

## API overview
All protected endpoints require:
`Authorization: Bearer <JWT>`

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create student account |
| POST | `/api/auth/login` | Public | Authenticate |
| GET | `/api/auth/me` | Student/admin | Current profile |
| GET | `/api/quizzes` | Student/admin | List published quizzes |
| GET | `/api/quizzes/:id` | Student/admin | Get quiz questions (never answers) |
| POST | `/api/attempts` | Student/admin | Submit attempt |
| GET | `/api/attempts/mine` | Student/admin | Attempt history |
| GET | `/api/attempts/analytics` | Student/admin | Performance and recommendations |
| GET | `/api/attempts/leaderboard` | Student/admin | Leaderboard |
| GET | `/api/admin/overview` | Admin | Platform counts |
| POST | `/api/admin/quizzes` | Admin | Create quiz |
| PUT | `/api/admin/quizzes/:id` | Admin | Update quiz |
| DELETE | `/api/admin/quizzes/:id` | Admin | Delete quiz |
| GET | `/api/admin/users` | Admin | List users |

### Create quiz payload
```json
{
  "title": "Intro to Python",
  "description": "Python basics",
  "category": "Programming",
  "difficulty": "Easy",
  "durationMinutes": 10,
  "isPublished": true,
  "questions": [
    {
      "questionText": "Which keyword defines a function?",
      "options": ["func", "def", "function"],
      "correctAnswer": "def",
      "topic": "Functions",
      "marks": 1
    }
  ]
}
```

## Recommendation approach
The current recommendation component is **rule-based**, not a trained ML model. It aggregates attempts by topic, calculates accuracy, and recommends foundational revision when accuracy is below 40%, more practice below 70%, and harder practice when all recorded topics meet the threshold. This is explainable and works without a training dataset. A genuine predictive ML model would require a sufficiently large, representative, consented dataset and separate model evaluation.

## Security and production checklist
- Replace the demo admin password.
- Use a strong, private JWT secret and HTTPS.
- Restrict `CLIENT_ORIGIN` to the deployed frontend origin.
- Add email verification, password reset, account lockout, and audit logging before production.
- Add request validation and stricter per-route rate limits.
- Do not expose `correctAnswer` from quiz retrieval APIs. Evaluation occurs on the server.
- Consider pagination and indexes for large datasets.
- Configure backups and database access controls.
- Add automated API integration and end-to-end tests.

## Project structure
```text
PromptQuizzer/
├── backend/
│   ├── server.js
│   ├── seed.js
│   └── src/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── utils/
├── frontend/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── .env.example
├── docker-compose.yml
└── package.json
```

## Academic note
The initial assignment's core concepts—question/answer arrays, loops, conditionals, functions, input normalization, immediate feedback, and score tracking—are retained conceptually in the quiz engine. The capstone adds persistent storage, server-side evaluation, a user interface, and learning analytics.
