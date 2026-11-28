# CAPSTONE PROJECT REPORT
## PROMPTQUIZZER: AN INTERACTIVE WEB-BASED QUIZ AND ASSESSMENT MANAGEMENT SYSTEM

**Degree:** Bachelor of Technology (B.Tech)  
**Department:** Artificial Intelligence and Machine Learning  
**Project domain:** Web Development and Educational Technology

## Abstract
PromptQuizzer is an interactive web-based quiz and assessment management system. It enables students to attempt categorized quizzes, complete timed assessments, receive automated scoring, and review topic-level performance. The platform includes account authentication, an administrator quiz-management interface, a leaderboard, and a transparent rule-based recommendation component.

The application uses HTML, CSS, and JavaScript on the frontend, Node.js and Express on the backend, and MongoDB for persistent data storage. Passwords are hashed using bcrypt and protected API endpoints use JSON Web Tokens. The recommendation component aggregates a learner's topic-level results and suggests revision or further practice.

## Chapter 1: Introduction
### 1.1 Background
Basic quiz applications demonstrate arrays, loops, conditionals, functions, input handling, and score tracking. PromptQuizzer extends those programming concepts into a multi-user web application with a database-backed assessment workflow.

### 1.2 Problem statement
A console-only quiz has limited accessibility, no user profiles, no persistent attempt history, and no central quiz administration. Students need a platform that supports structured assessments and makes performance information available after each attempt.

### 1.3 Objectives
- Build a responsive web quiz interface.
- Implement student registration and authentication.
- Organize quizzes by category and difficulty.
- Support timed assessments.
- Evaluate answers and persist results.
- Present topic-level analytics and a leaderboard.
- Provide personalized practice suggestions based on recorded performance.
- Provide an administrator interface for quiz creation and management.

### 1.4 Scope
The current implementation covers student and administrator roles, multiple-choice quizzes, server-side scoring, quiz history, topic analytics, leaderboard aggregation, and rule-based recommendations. Adaptive testing, natural-language evaluation, and trained predictive models are future enhancements.

## Chapter 2: Existing and Proposed System
### 2.1 Existing system
The source lab assignment describes a JavaScript quiz executed in the browser console. It stores question-answer pairs in an array, iterates with a for loop, collects responses with prompt(), normalizes text using toLowerCase() and trim(), provides alert() feedback, and displays a final score.

### 2.2 Limitations
- Console-based interface.
- No persistent user accounts.
- No database-backed quiz management.
- No historical performance dashboard.
- No multi-user leaderboard.
- No topic-based learning guidance.

### 2.3 Proposed system
PromptQuizzer introduces a graphical frontend, backend API, MongoDB persistence, authentication, timed quiz attempts, server-side scoring, analytics, administration, and rule-based recommendations.

## Chapter 3: Requirements
### 3.1 Hardware
- Intel Core i3 equivalent or better.
- 4 GB RAM minimum; 8 GB recommended.
- 5 GB free storage.
- Network connection for hosted deployment.

### 3.2 Software
- Node.js 18+
- npm
- MongoDB 6/7
- Visual Studio Code or equivalent
- Modern browser
- Git

## Chapter 4: Architecture
The system uses a three-tier architecture:
1. **Presentation tier:** responsive HTML/CSS/JavaScript interface.
2. **Application tier:** Express routes, authentication middleware, quiz evaluation, analytics, and recommendations.
3. **Data tier:** MongoDB collections for users, quizzes, and attempts.

### Workflow
1. Student registers or signs in.
2. Student selects a published quiz.
3. The client displays questions and a countdown timer.
4. Student submits responses.
5. The server retrieves the authoritative answer key and evaluates the attempt.
6. The attempt and topic results are saved.
7. Analytics and recommendation endpoints aggregate historical results.

## Chapter 5: Modules
### 5.1 Authentication
Registration and login use bcrypt password hashing. JWTs authorize protected endpoints. Roles distinguish students and administrators.

### 5.2 Quiz catalogue
Students can view published quizzes with category, difficulty, duration, and question count.

### 5.3 Quiz execution
Questions are displayed one at a time. The browser timer submits the attempt when it expires. The server remains authoritative for answer evaluation.

### 5.4 Scoring
Answers are normalized for case and whitespace before comparison. Each question contributes its configured mark value. The server returns score, percentage, and topic breakdown.

### 5.5 Analytics
The analytics endpoint computes number of attempts, average percentage, best percentage, topic accuracy, and recent score trend.

### 5.6 Leaderboard
The leaderboard aggregates attempts by student and ranks users by average percentage, then best score and attempt count.

### 5.7 Administration
Administrators can view platform counts and users, create quizzes, and use protected update/delete API endpoints.

### 5.8 Recommendation component
The recommendation engine aggregates correctness by topic:
- Below 40%: revisit fundamentals and try an easy quiz.
- 40–69%: complete additional practice and review explanations.
- 70% or above across recorded topics: suggest a harder practice challenge.

This component is a transparent rule-based system. It is not represented as a trained machine-learning model.

## Chapter 6: Database Design
### Users
`name`, `email`, `passwordHash`, `role`, timestamps.

### Quizzes
`title`, `description`, `category`, `difficulty`, `durationMinutes`, `isPublished`, and embedded question documents.

### Questions
`questionText`, `options`, `correctAnswer`, `explanation`, `topic`, and `marks`.

### Attempts
`user`, `quiz`, submitted answers, score, total marks, percentage, time taken, topic results, and completion timestamp.

## Chapter 7: Implementation
The project is implemented using a REST API. The frontend uses Fetch API to communicate with backend routes. Mongoose schemas define persisted data. Authentication middleware verifies JWTs and administrator middleware enforces role access.

## Chapter 8: Testing
The included automated unit tests cover:
- Case and whitespace normalization.
- Weighted score calculation.
- Topic-level correctness aggregation.
- Weak-topic recommendation logic.
- First-quiz recommendation behavior.

Manual functional testing should additionally verify registration, login, quiz retrieval, answer submission, timer expiry, persistence, leaderboard access, and admin-only operations using a local MongoDB instance.

## Chapter 9: Expected Outcomes
- Working multi-user quiz application.
- Automated evaluation and score persistence.
- Topic-level learning analytics.
- Leaderboard and administrator quiz management.
- Explainable practice recommendations.

## Chapter 10: Future Enhancements
- Adaptive question difficulty.
- ML-based learner performance prediction.
- NLP evaluation for descriptive answers.
- AI-assisted question generation.
- Email verification and password recovery.
- Mobile application and LMS integration.

## Conclusion
PromptQuizzer extends a basic JavaScript quiz exercise into a database-backed web assessment system. It demonstrates frontend development, REST API design, authentication, database modeling, automated scoring, analytics, and explainable recommendation logic. The modular architecture provides a foundation for later integration of validated machine-learning models.

## References
1. MDN Web Docs, JavaScript Guide.
2. Node.js Documentation.
3. Express.js Documentation.
4. MongoDB Manual.
5. Mongoose Documentation.
6. JSON Web Token (JWT) Introduction.
7. OWASP Cheat Sheet Series.
