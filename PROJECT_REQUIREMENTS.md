# Project Requirements Document

## Project Title
Personal Task Management App with AI Smart Suggestions

## Duration
7 Days (Solo Project)

## Level
First Project for B.Tech IT Student

## 1. Project Objective
Build a clean, modern Task Management Web App where users can manage their daily tasks. It should include login, task operations, a dashboard, and a simple AI feature that gives smart suggestions.

## 2. Key Screens / Pages (Very Important for First Project)

### 1. Login / Register Page
- Simple form with Email, Password, and Name (for register)
- Toggle between Login and Register
- Clean centered card design

### 2. Dashboard (Home Page)
- Welcome message with user name
- Summary cards: Total Tasks, Pending, Completed, Overdue
- Quick “Add New Task” button
- List of recent tasks

### 3. All Tasks Page
- List of all tasks with cards or table
- Each task shows: Title, Description (short), Due Date, Priority (color-coded), Category, Status (Pending/Completed)
- Buttons: Edit, Delete, Mark Complete

### 4. Add / Edit Task Page
Form with fields:
- Task Title
- Description
- Due Date (calendar)
- Priority (High/Medium/Low)
- Category (Work, Personal, Study, Health, Others)

When adding a task, show AI Suggestion button that suggests priority or due date.

### 5. Profile / Settings
- Logout button
- Dark/Light mode toggle

## 3. UI Design Style (Recommended)
- Modern and clean look
- Use Tailwind CSS colors (blue/purple accent)
- Support Dark Mode
- Mobile-friendly (Responsive)
- Use cards for tasks with shadow and rounded corners

### Example Visual References
- Look for “Task Management Dashboard UI” on Dribbble or Pinterest
- Simple apps like Todoist, Notion, or Microsoft To Do style

### Color Suggestion
Primary color: `#6366F1` (Indigo)

## 4. Functional Requirements (Same as before)
- User Registration + Login (JWT)
- Full Task CRUD (Create, Read, Update, Delete)
- Mark as Complete
- Search + Filter (by status, priority, category)
- Dashboard statistics
- AI Smart Suggestions (using Google Gemini API – free)

## 5. Technology Stack (Recommended for Beginners)
- Frontend: React.js + Tailwind CSS
- Backend: Node.js + Express.js
- Database: MongoDB Atlas (Free)
- AI: Google Gemini API (free tier)

## 6. GitHub Repository Setup Instructions
1. Create GitHub Account (if you don’t have one) → Go to github.com
2. Create New Repository:
   - Click on “+” → New repository
   - Repository name: `task-management-app` (or `personal-task-manager`)
   - Description: “Personal Task Management Web App with AI Suggestions”
   - Visibility: Public (recommended)
   - Check “Add a README file”
   - Click Create repository
3. Clone the Repository to your computer:
   ```bash
git clone https://github.com/yourusername/task-management-app.git
```
4. Project Folder Structure (Create this inside your repo):

```text
task-management-app/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── config/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.js
│   │   └── index.css
│   └── package.json
├── README.md
├── .gitignore
```
5. Commit & Push Regularly:
   ```bash
git add .
git commit -m "Added authentication feature"
git push origin main
```

Important: Keep your GitHub repo clean with good commit messages.

## 7. Deliverables
- Live working app (deployed)
- GitHub Repository link
- README.md with screenshots + instructions
- Short demo video (2–3 minutes)
- Simple documentation (features + tech stack)
