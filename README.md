# personal-task-manager
Personal Task Management Web App with AI Suggestions

## Overview
A clean, beginner-friendly full-stack task manager with authentication, task CRUD, dashboard statistics, and AI-powered suggestions.

## Quick Links
- [Project Requirements](./PROJECT_REQUIREMENTS.md)
- [Deployment Guide](./DEPLOYMENT.md)
- [Project Documentation](./DOCUMENTATION.md)

## Features
- Login and registration
- Dashboard with task summary cards
- Add, edit, delete, and complete tasks
- Profile and settings pages
- Dark/light theme toggle
- AI smart suggestions via Google Gemini API

## Local Setup
### Backend
```bash
cd backend
npm install
npm start
```
### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Environment Variables
Create a `backend/.env` file with:
```bash
GOOGLE_API_KEY=your_google_api_key_here
```

## Deployment
See [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment instructions for backend and frontend hosting.

### One-service Deployment
This project can be deployed as a single app with the backend serving the frontend build. The backend will serve static files from `frontend/dist` and respond to API requests at `/api`.

- Build frontend: `cd frontend && npm run build`
- Start backend: `cd backend && npm start`

The backend includes a `postinstall` hook to build the frontend during deployment.

## Notes
- The frontend uses `frontend/vite.config.js` to proxy `/api` requests to `http://localhost:5000` during development.
- In production, configure the frontend to use the deployed backend URL directly.
