# MERN Todo App (minimal scaffold)

This workspace contains a minimal MERN-style Todo application scaffold.

Folders:

- `server/` — Express + Mongoose API
- `client/` — Vite + React frontend

Prerequisites:

- Node.js 18+ (recommended)
- npm or yarn
- MongoDB running locally, or provide a connection string via `.env`

Quick start (PowerShell):

# Install server dependencies

cd "c:/Cohort/Code base/Todo-app/server"
npm install

# In a separate terminal, start MongoDB if not running (e.g., using Docker):

# docker run --name mongo -p 27017:27017 -d mongo:6

# Start server (dev)

npm run dev

# Install and run client

cd "c:/Cohort/Code base/Todo-app/client"
npm install
npm run dev

By default the client expects the API at http://localhost:5000/api. You can change the API base by setting VITE_API_BASE in `client/.env`.

Files created:

- `server/index.js`, `server/routes/todos.js`, `server/models/Todo.js`, `server/package.json`
- `client/index.html`, `client/src/*`, `client/package.json`

Notes & next steps:

- This scaffold is intentionally minimal so you can iterate.
- Consider adding validation, auth, CORS origin limits, and tests as next steps.
