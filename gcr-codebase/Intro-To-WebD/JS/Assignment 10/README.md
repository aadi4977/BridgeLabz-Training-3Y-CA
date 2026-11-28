# Assignment 10: APIs and Endpoints

This folder contains solutions for all 6 questions of **Assignment 10**, with a dedicated `db.json` file and separate JSON Server port for each question.

## Port & Database Mapping

| Question | Topic | Tech Stack | JSON File | Port |
| --- | --- | --- | --- | --- |
| **Q1** | Real-Time Live Search | jQuery AJAX (`GET ?q=`) | `q1-db.json` | `3001` |
| **Q2** | Employee Status Dashboard | XMLHttpRequest (`GET` + `PATCH`) | `q2-db.json` | `3002` |
| **Q3** | Task Manager With Filters | jQuery AJAX (`GET` params + `PATCH`) | `q3-db.json` | `3003` |
| **Q4** | Multi-API Dashboard | Fetch API + `Promise.all` | `q4-db.json` | `3004` |
| **Q5** | College Timetable Viewer | Fetch API (`GET ?day=`) | `q5-db.json` | `3005` |
| **Q6** | User Registration (Duplicate Check) | Axios (`GET` + `POST`) | `q6-db.json` | `3006` |

## How to Run

Open a terminal inside `Assignment 10` and start the JSON Server for the question you want to test:

```bash
npm run start:q1   # Runs q1-db.json on http://localhost:3001
npm run start:q2   # Runs q2-db.json on http://localhost:3002
npm run start:q3   # Runs q3-db.json on http://localhost:3003
npm run start:q4   # Runs q4-db.json on http://localhost:3004
npm run start:q5   # Runs q5-db.json on http://localhost:3005
npm run start:q6   # Runs q6-db.json on http://localhost:3006
```

Then open `index.html` (or any `question1.html` – `question6.html`) in your browser using VS Code Live Server.
