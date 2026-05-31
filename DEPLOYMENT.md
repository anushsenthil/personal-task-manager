# Deployment Guide

This guide explains how to deploy the project as a full-stack application with a React frontend and Node/Express backend.

## 1. Backend Deployment

### Recommended Platforms
- Render
- Railway
- Heroku

### Backend Setup
1. Create a new service with your provider.
2. Connect the repository and select the `backend/` directory.
3. Set the build command to:
   ```bash
   npm install
   ```
4. Set the start command to:
   ```bash
   npm start
   ```
5. Add environment variables:
   - `GOOGLE_API_KEY` — your Google Gemini API key

### Example Render Setup
- Environment: `Node 18+`
- Build command: `npm install`
- Start command: `npm start`
- Root directory: `backend`
- Environment variables:
  - `GOOGLE_API_KEY=your_google_api_key_here`

### Important Notes
- The backend currently serves API routes under `/api/tasks`.
- The AI suggestion endpoint is available at `GET /api/tasks/suggestions`.

## 2. Frontend Deployment

### Recommended Platforms
- Vercel
- Netlify
- GitHub Pages (static only)

### Frontend Setup
1. Create a new site and connect the repository.
2. Use the `frontend/` directory as the project root.
3. Set the install command to:
   ```bash
   npm install
   ```
4. Set the build command to:
   ```bash
   npm run build
   ```
5. Set the publish directory to:
   ```bash
   dist
   ```

### Example Vercel Setup
- Root directory: `frontend`
- Framework preset: `Vite` or `Other`
- Build command: `npm run build`
- Output directory: `dist`

## 3. Full Stack Deployment Strategy

### Option 1: Separate Deployments
- Deploy backend to Render/Railway.
- Deploy frontend to Vercel/Netlify.
- Update frontend API base URL when calling the backend in production.

### Option 2: Single Server Deployment
- Deploy backend to one provider.
- Serve frontend as static assets from the backend server if you add a production build route.

## 4. Local Deployment Check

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

## 5. Environment Variables
- `GOOGLE_API_KEY` — required for AI smart suggestions
- Add this to `backend/.env` in development

## 6. Notes on Vite Proxy
The frontend uses a Vite proxy in `frontend/vite.config.js` to forward `/api` requests to `http://localhost:5000` during development.

In production, configure the frontend to request the deployed backend URL directly.
