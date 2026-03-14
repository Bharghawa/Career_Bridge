# 🧭 CareerBridge — Automated Career Guidance & Placement Insight System

An intelligent, full-stack web platform that helps students assess their skills, discover best-fit career paths, identify skill gaps, and prepare for placements — powered by **client-side Machine Learning**.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)

---

## ✨ Features

### 📝 Skill Assessments
- **10 comprehensive tests** — Python, JavaScript, DSA, SQL, Data Science, Logical Reasoning, Quantitative Aptitude, Verbal Ability, Computer Networks, Soft Skills
- **175+ curated questions** with difficulty levels, explanations, and negative marking
- Real-time timer, progress tracking, and detailed score breakdowns

### 🎯 Career Matching
- **12 career paths** — Full Stack, Frontend, Backend, Data Analyst, ML Engineer, Data Scientist, DevOps, Cybersecurity, Product Manager, QA Engineer, Mobile Dev, Cloud Architect
- Weighted skill-match scoring with salary ranges and demand levels
- Company insights for each career (Google, Microsoft, Amazon, etc.)

### 📊 Skill Gap Analysis
- Visual gap identification with severity levels (Critical / Moderate / Minor)
- Required vs. current score comparison per career path
- Direct links to recommended courses (Coursera, Udemy, YouTube, Kaggle, etc.)

### 🗺️ Interactive Career Roadmap
- Step-by-step roadmaps for all 12 careers
- **180+ expandable sub-topics** with curated learning links
- Per-topic completion tracking with checkboxes and progress bars
- Progress saved locally and persists across sessions

### 🤖 ML Insights (Client-Side Machine Learning)
- **k-NN Career Prediction (k=7)** — Classifies best-fit careers using weighted distance voting on 165+ training samples
- **k-NN Score Prediction** — Predicts scores for untaken tests via weighted regression
- **K-Means Skill Clustering (k=3)** — Groups your skills into Strong / Average / Needs Improvement
- **Salary Prediction** — Estimates salary based on skill-match percentage for each career
- **Learning Priority Scoring** — Ranks skill gaps by impact (60% gap weight + 40% career importance)

### 💼 Placement Insights
- Profiles for **15+ top companies** (Google, Microsoft, Amazon, Flipkart, Goldman Sachs, etc.)
- Role details, expected packages, required skills, and hiring processes
- Filter by company type (Product / Service / MNC / Startup)

### 👥 Dummy User Profiles
- **5 pre-built student profiles** with different backgrounds, career goals, and test scores
- One-click login to explore the platform with realistic data
- Profiles: IIT Hyderabad, NIT Warangal, BITS Pilani, IIIT Bangalore, VIT Vellore

### 🎨 Design
- Glassmorphism UI with gradient accents
- Smooth animations via Framer Motion
- Fully responsive layout
- Dark theme with glowing orb effects

### 🔐 Authentication
- **Email/Password** sign up & login (bcrypt hashed, JWT tokens)
- **Google OAuth** sign-in (one-click via Google Identity Services)
- **Demo Mode** for instant access without an account
- **Dummy User Profiles** with pre-populated data
- Secure JWT-based session management (7-day expiry)

---

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React 18, Vite 5, Tailwind CSS 3, Framer Motion, Recharts, Lucide Icons |
| **Backend** | Node.js, Express.js, Mongoose, JWT, bcryptjs, Google Auth Library |
| **Database** | MongoDB Atlas (cloud) |
| **ML** | Custom client-side k-NN, K-Means, Regression (no external ML library) |

---

## 📁 Project Structure

```
project/
├── client/                     # React frontend
│   ├── src/
│   │   ├── components/common/  # Navbar, Sidebar, FloatingOrbs
│   │   ├── context/            # AuthContext (reactive state management)
│   │   ├── data/               # Static data (tests, careers, questions, dummy users, roadmap topics)
│   │   ├── pages/              # 13 page components
│   │   │   ├── LandingPage.jsx
│   │   │   ├── LoginPage.jsx / SignupPage.jsx
│   │   │   ├── DashboardOverview.jsx
│   │   │   ├── AssessmentsPage.jsx / AssessmentTestPage.jsx
│   │   │   ├── CareersPage.jsx
│   │   │   ├── SkillGapsPage.jsx
│   │   │   ├── PlacementsPage.jsx
│   │   │   ├── RoadmapPage.jsx
│   │   │   ├── MLInsightsPage.jsx
│   │   │   └── ProfilePage.jsx
│   │   ├── services/           # API service layer
│   │   └── utils/              # helpers.js, mlEngine.js
│   ├── index.html
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── server/                     # Express backend
    ├── config/                 # Database connection
    ├── middleware/              # JWT auth middleware
    ├── models/                 # Mongoose schemas (User, Test, Question, Result, Career, Course, Placement)
    ├── routes/                 # API routes (auth, assessments, careers, courses, placements, users)
    ├── seed/                   # Database seeder
    ├── .env                    # Environment variables
    └── server.js               # Entry point
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [MongoDB](https://www.mongodb.com/) (local or Atlas) — required only for backend auth/persistence
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Bharghawa/Career_Bridge.git
cd Career_Bridge
```

### 2. Install Dependencies

```bash
# Install frontend dependencies
cd client
npm install

# Install backend dependencies (optional — app works without backend via demo mode)
cd ../server
npm install
```

### 3. Configure Environment

#### MongoDB Atlas (free cloud database):
1. Go to [cloud.mongodb.com](https://cloud.mongodb.com/) and create a free account
2. Create a free cluster (M0 Sandbox)
3. Go to **Database Access** → Add a database user with username/password
4. Go to **Network Access** → Allow access from anywhere (`0.0.0.0/0`)
5. Go to **Database** → Click **Connect** → **Drivers** → Copy the connection string

Update `server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/careerbridge?retryWrites=true&w=majority
JWT_SECRET=careerbridge_jwt_secret_key_2024
GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID
NODE_ENV=development
```

#### Google OAuth (Sign in with Google):
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or select existing)
3. Go to **APIs & Services** → **Credentials** → **Create Credentials** → **OAuth Client ID**
4. Application type: **Web application**
5. Add **Authorized JavaScript origins**: `http://localhost:3000`
6. Add **Authorized redirect URIs**: `http://localhost:3000`
7. Copy the **Client ID**

Update the Client ID in two places:
- `server/.env` → `GOOGLE_CLIENT_ID=your_client_id`
- `client/.env` → `VITE_GOOGLE_CLIENT_ID=your_client_id`

### 4. Run the Application

**Frontend only (recommended for quick start):**
```bash
cd client
npm run dev
```
Open **http://localhost:3000** — use **Demo Mode** or **Dummy Users** to explore without a backend.

**Full stack (frontend + backend):**
```bash
# Terminal 1 — Backend
cd server
npm run dev

# Terminal 2 — Frontend
cd client
npm run dev
```

### 5. Seed the Database (optional)

```bash
cd server
npm run seed
```

---

## 🧪 How to Use

1. **Open the app** at `http://localhost:3000`
2. **Choose a login method:**
   - 🎭 **Demo Mode** — Quick access with empty profile
   - 👤 **Dummy Users** — Click any of the 5 pre-built student profiles to login with realistic data
   - 📝 **Sign Up** — Create your own account (requires backend)
3. **Take assessments** — Go to "Take Assessment" and complete skill tests
4. **View Dashboard** — See your scores, radar chart, and career matches
5. **Explore Career Paths** — Browse 12 careers with skill requirements and salary ranges
6. **Check Skill Gaps** — See what you need to improve for your target careers
7. **ML Insights** — View ML-powered predictions:
   - Which career fits you best (k-NN prediction)
   - Predicted scores for tests you haven't taken
   - Your skills clustered into strength tiers (K-Means)
   - Estimated salary and learning priorities
8. **Follow Roadmaps** — Expand each career step, check off sub-topics, and click "Learn" links
9. **Placement Prep** — Review company profiles, hiring processes, and package details

---

## 🤖 ML Algorithms Explained

| Algorithm | Purpose | Details |
|-----------|---------|---------|
| **k-Nearest Neighbors (k=7)** | Career prediction | Weighted distance voting on 165+ training points (5 user profiles × 9 variations + 12 archetypes × 10 variations) |
| **k-NN Regression** | Score prediction | Predicts untaken test scores based on similarity to users who took those tests |
| **K-Means (k=3)** | Skill clustering | Groups skills into Strong / Average / Needs Improvement with iterative centroid convergence |
| **Linear Interpolation** | Salary estimation | Maps skill-match percentage to career salary range |
| **Weighted Impact Scoring** | Learning priority | 60% gap weight + 40% career importance, optimized for top 3 predicted careers |

All ML runs **entirely in the browser** — no server calls, no external ML libraries.

---

## 📸 Pages

| Page | Route | Description |
|------|-------|-------------|
| Landing | `/` | Hero, features, stats, how-it-works |
| Login | `/login` | Email login + demo mode + dummy user cards |
| Sign Up | `/signup` | Registration form |
| Dashboard | `/dashboard` | Score overview, radar chart, career matches |
| Assessments | `/assessments` | Test catalog (10 tests) |
| Test Page | `/assessment/:testId` | Timer, questions, results |
| Career Paths | `/dashboard/careers` | 12 careers with requirements |
| ML Insights | `/dashboard/ml-insights` | ML predictions & clustering |
| Skill Gaps | `/dashboard/skill-gaps` | Gap analysis per career |
| Placements | `/dashboard/placements` | Company profiles |
| Roadmap | `/dashboard/roadmap` | Interactive learning roadmap |
| Profile | `/profile` | User profile & settings |

---

## 📄 License

This project is for educational purposes.

---

Built with ❤️ using React, Tailwind CSS, and client-side Machine Learning.
