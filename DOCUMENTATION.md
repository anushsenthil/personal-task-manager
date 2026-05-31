# Project Documentation

## Overview
This personal task management app helps users manage tasks, track progress, and receive AI-powered smart suggestions.

## Main Features
- User login and registration
- Dashboard with welcome message and task summary cards
- Task list with status and details
- Add/Edit task workflow
- Profile and settings pages
- Dark/light theme toggle
- AI Smart Suggestions using Google Gemini API

## Pages
- `/login` — Sign in page for existing users
- `/register` — Account creation page
- `/dashboard` — Main dashboard with summary and recent tasks
- `/tasks` — Task management page showing all tasks
- `/profile` — User profile page
- `/settings` — App settings page with theme toggle

## API Endpoints
- `GET /api/tasks` — List all tasks
- `GET /api/tasks/:id` — Get details for one task
- `POST /api/tasks` — Create a new task
- `PUT /api/tasks/:id` — Update a task
- `DELETE /api/tasks/:id` — Delete a task
- `GET /api/tasks/stats` — Get task summary metrics
- `GET /api/tasks/suggestions` — Get AI smart suggestion for task management

## Technology Stack
- Frontend: React.js, Vite
- Backend: Node.js, Express
- AI integration: Google Gemini Generative Language API
- Data storage: local in-memory data for demo / browser localStorage for auth

## Key Files
- `frontend/src/App.jsx` — Main app and routing
- `frontend/src/pages/Dashboard.jsx` — Dashboard view
- `frontend/src/pages/AllTasks.jsx` — Task management page
- `frontend/src/pages/Profile.jsx` — Profile page
- `frontend/src/pages/Settings.jsx` — Settings and theme toggle
- `backend/server.js` — Backend server entry point
- `backend/controllers/taskController.js` — Task API logic
- `backend/routes/tasks.js` — Backend task route definitions

## Deployment Notes
- Use `frontend/vite.config.js` proxy only in development.
- Deploy backend separately and configure the frontend to point at the production backend URL.
- Add `GOOGLE_API_KEY` to backend environment variables before enabling AI suggestions.

## Documentation Files
- `PROJECT_REQUIREMENTS.md` — Project requirement checklist and planning
- `DEPLOYMENT.md` — Deployment setup guide
- `DOCUMENTATION.md` — Project documentation summary
