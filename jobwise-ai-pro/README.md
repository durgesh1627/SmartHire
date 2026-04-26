# AI-Powered Smart Job Notification and Prioritization Platform

A full-stack hackathon-ready SaaS-style platform that helps students and freshers discover relevant jobs by parsing resumes, matching skills with fresh job listings, ranking opportunities, and sending job alerts.

## 1. Folder Structure

```bash
jobwise-ai-pro/
├── frontend/
│   ├── src/
│   │   ├── components/        # Reusable UI, cards, layout, sidebar
│   │   ├── data/              # Demo job data for UI fallback
│   │   ├── lib/               # Axios API client
│   │   ├── pages/             # Landing, Auth, Dashboard, Job Details, Profile, Admin
│   │   ├── index.css          # Tailwind + premium UI utilities
│   │   └── main.jsx           # React routes
│   ├── package.json
│   └── tailwind.config.js
├── backend/
│   ├── config/                # MongoDB connection
│   ├── controllers/           # API business logic
│   ├── middleware/            # JWT auth + admin guard
│   ├── models/                # MongoDB schemas
│   ├── routes/                # Express API routes
│   ├── utils/                 # Resume parser + ranking algorithm
│   ├── .env.example
│   ├── seed.js                # Demo users and jobs
│   └── server.js
├── package.json
└── README.md
```

## 2. How Users Access the Platform

1. User opens the website in a browser.
2. User registers or logs in with email and password.
3. User uploads a resume in PDF/DOC/DOCX format.
4. The platform extracts skills and preferences.
5. User sees a personalized dashboard with job categories:
   - High Priority Jobs
   - Best Chance Jobs
   - MNC Jobs
   - Recently Added Jobs
6. User opens job details, checks match reasons, and applies.
7. User receives email alerts for top job opportunities.

## 3. How the System Works Step by Step

1. Resume Upload: User uploads resume from dashboard.
2. Resume Parsing: Backend extracts skills, education, experience, and preferred roles.
3. Job Collection: Backend stores jobs collected from APIs or admin uploads.
4. Data Cleaning: Duplicate, expired, and outdated jobs are removed or filtered.
5. AI Matching: User skills are compared with job-required skills.
6. Match Score: System calculates resume-job match percentage.
7. Priority Ranking: Jobs are ranked using match %, recency, openings, applicants, and MNC bonus.
8. Dashboard Display: Jobs are grouped into meaningful dashboard sections.
9. Notifications: Top jobs are sent through email alerts.

## 4. Admin Management

Admin can:

- Login as admin.
- View platform analytics.
- View user count and jobs count.
- Add jobs to the database.
- Delete jobs.
- Trigger notifications for high-priority opportunities.

Admin demo login after seed:

```txt
email: admin@demo.com
password: password
```

User demo login after seed:

```txt
email: student@demo.com
password: password
```

## 5. Notification Trigger Logic

Notifications are triggered when:

- A user has uploaded a resume.
- Fresh jobs exist in the database.
- Ranking algorithm identifies top jobs.
- Admin or backend calls `/api/notifications/top-jobs`.

If email credentials are missing, the API returns a demo notification response instead of failing.

## 6. AI Matching Process

This hackathon version uses an explainable scoring algorithm:

```txt
Priority Score =
45% Resume-Job Skill Match
20% Job Recency
15% Number of Openings
10% Low Competition
10% MNC / Company Bonus
```

Example:

- Resume skills: SQL, Excel, Power BI, Python
- Job skills: SQL, Excel, Power BI, Python
- Match Score: 100%
- If job is recent and has many openings, it becomes High Priority.

For a production version, replace keyword matching with embeddings using OpenAI, Gemini, Sentence Transformers, or similar NLP models.

## 7. Run Instructions

### Prerequisites

- Node.js 18+
- MongoDB running locally or MongoDB Atlas URI

### Step 1: Install Dependencies

```bash
cd jobwise-ai-pro
npm install
npm run install:all
```

### Step 2: Configure Backend Environment

```bash
cd backend
cp .env.example .env
```

Update `.env` if needed:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/jobwise_ai
JWT_SECRET=replace_with_long_secret
CLIENT_URL=http://localhost:5173
```

### Step 3: Seed Demo Data

```bash
npm run seed
```

### Step 4: Run Full Project

From root folder:

```bash
npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:5000

## 8. Integration Flow

Frontend calls backend using Axios from `frontend/src/lib/api.js`.

Main APIs:

```txt
POST /api/auth/signup
POST /api/auth/login
POST /api/resumes/upload
GET  /api/resumes/me
GET  /api/jobs
GET  /api/jobs/recommended
POST /api/jobs              admin only
DELETE /api/jobs/:id        admin only
GET  /api/admin/stats       admin only
GET  /api/admin/users       admin only
POST /api/notifications/top-jobs
```

## 9. Hackathon Demo Flow

1. Show landing page and problem statement.
2. Login as demo user.
3. Upload resume.
4. Show dashboard with match score and charts.
5. Open a job details page and explain match reasons.
6. Login as admin.
7. Show analytics and job management.
8. Trigger notification demo.
9. Explain AI ranking formula.

## 10. Suggested Future Improvements

- Real job APIs integration.
- Real PDF/DOC parsing with stronger NLP.
- Embedding-based semantic matching.
- WhatsApp/push notifications.
- Application tracker.
- Recruiter-side portal.
