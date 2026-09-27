# CivicFlow — Frontend Handoff Document

> **Project:** Municipal Bureaucracy Path Visualizer (CivicFlow)
> **Hackathon Team:** 404
> **Backend Status:** ✅ Fully built, tested (11/11 API tests pass), and deployed on MongoDB Atlas
> **Your Job:** Build the frontend that connects to this API

---

## 📌 What is CivicFlow?

CivicFlow helps citizens of Maharashtra navigate **municipal bureaucracy** by showing them the exact step-by-step dependency path for any civic task (e.g., getting a birth certificate, registering a business, applying for a passport).

Each task is broken into ordered **steps**, and each step tells the user:
- Which **office** to visit (with the address + GPS coordinates on a map)
- What **documents** to carry
- **Estimated cost** and **time** at each office
- **Office timings** and holiday notes
- Which steps **depend on** which (a dependency graph)

Users can **track their progress** (mark steps as done), **upload proof documents**, and **submit feedback** if any information is outdated.

---

## 🚀 How to Run the Backend

### Prerequisites
- Node.js v18+ installed
- The `.env` file is already configured (ask Anuj if you need it)

### Commands
```bash
# Install dependencies (if not already done)
npm install

# Seed the database with demo data (run once)
npm run seed

# Start the dev server
npm run dev
```

The server will start at: **`http://localhost:5000`**

### Quick Health Check
Open in browser: [http://localhost:5000/api/health](http://localhost:5000/api/health)
```json
{ "status": "ok", "uptime": 42.5 }
```

---

## 🔑 Authentication System (JWT)

The backend uses **JSON Web Tokens (JWT)**. After login/register, the server returns a `token`. You must send this token in the `Authorization` header for all protected routes.

### Header Format
```
Authorization: Bearer <token>
```

### Token Lifespan
- Tokens expire after **7 days**
- Store the token in `localStorage` or a cookie on the frontend

---

## 📡 Complete API Reference

**Base URL:** `http://localhost:5000/api`

### 1. Authentication

#### POST `/api/auth/register` — Create a new account
**Body (JSON):**
```json
{
  "name": "Priya Sharma",
  "email": "priya@example.com",
  "password": "Password@123",
  "language": "en",
  "municipality": "PMC"
}
```
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `name` | string | ✅ | Max 120 chars |
| `email` | string | ✅ | Must be unique |
| `password` | string | ✅ | Min 8 chars |
| `language` | string | ❌ | One of: `en`, `hi`, `mr`, `ta`, `te`, `kn`, `bn`, `gu`. Default: `en` |
| `municipality` | string | ❌ | e.g. `PMC`, `BMC`, `PCMC`. Default: `PMC` |

**Success Response (201):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "667abc...",
    "name": "Priya Sharma",
    "email": "priya@example.com",
    "role": "user",
    "language": "en",
    "municipality": "PMC",
    "createdAt": "2026-09-27T12:00:00Z",
    "updatedAt": "2026-09-27T12:00:00Z"
  }
}
```

**Error Responses:**
- `409` — Email already registered
- `400` — Validation errors (missing name, invalid email, short password)

---

#### POST `/api/auth/login` — Sign in
**Body (JSON):**
```json
{
  "email": "priya@example.com",
  "password": "Password@123"
}
```

**Success Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "_id": "...", "name": "...", "email": "...", "role": "user", ... }
}
```

**Error Responses:**
- `401` — Invalid credentials (wrong email or password)

---

### 2. Municipalities & Civic Tasks

#### GET `/api/tasks/meta/municipalities` — List all municipalities
**Auth Required:** ❌ No

**Response (200):**
```json
[
  { "code": "BMC", "city": "Mumbai", "state": "Maharashtra", "taskCount": 2 },
  { "code": "PCMC", "city": "Pimpri-Chinchwad", "state": "Maharashtra", "taskCount": 1 },
  { "code": "PMC", "city": "Pune", "state": "Maharashtra", "taskCount": 2 },
  { "code": "STATEWIDE", "city": "Maharashtra (All Cities)", "state": "Maharashtra", "taskCount": 1 }
]
```

---

#### GET `/api/tasks/search` — Search / list civic tasks
**Auth Required:** ❌ No

**Query Parameters:**
| Param | Type | Description |
|-------|------|-------------|
| `q` | string | Fuzzy search keyword (e.g. `passport`, `birth certificate`, `gumasta`) |
| `municipality` | string | Filter by municipality code (e.g. `PMC`, `BMC`, `PCMC`) |

**Examples:**
```
GET /api/tasks/search?q=                        → All tasks
GET /api/tasks/search?q=passport                → Passport-related tasks
GET /api/tasks/search?municipality=PMC           → Only Pune tasks
GET /api/tasks/search?municipality=BMC&q=gumasta → Mumbai gumasta license
```

**Response (200):** Array of CivicTask objects (see data model below)

---

#### GET `/api/tasks/:id` — Get full task details by ID
**Auth Required:** ❌ No

**Response (200):** Single CivicTask object with all steps, documents, geo coordinates, etc.

---

#### POST `/api/tasks` — Create a new task *(Admin only)*
**Auth Required:** ✅ Yes (Admin role)

---

#### PATCH `/api/tasks/:id` — Update an existing task *(Admin only)*
**Auth Required:** ✅ Yes (Admin role)

---

### 3. User Progress (Track Step Completion)

> All progress routes require authentication (send the JWT token)

#### GET `/api/progress/:taskId` — Get user's progress on a task
**Auth Required:** ✅ Yes

**Response (200):**
```json
{
  "_id": "...",
  "userId": "...",
  "taskId": "...",
  "completedSteps": [
    { "stepId": "pmc-biz-1", "completedAt": "2026-09-27T12:00:00Z", "proofDocUrl": "" }
  ],
  "startedAt": "2026-09-27T11:30:00Z"
}
```

---

#### POST `/api/progress/:taskId` — Mark a step as complete
**Auth Required:** ✅ Yes

**Body (JSON):**
```json
{ "stepId": "pmc-biz-1" }
```

**Error Responses:**
- `404` — Task or step not found
- `409` — Step already marked as complete

---

#### POST `/api/progress/:taskId/steps/:stepId/upload` — Upload proof document
**Auth Required:** ✅ Yes
**Content-Type:** `multipart/form-data`
**Field Name:** `proof`
**Accepted Formats:** JPEG, PNG, PDF (max 5MB)

**Response (200):**
```json
{
  "message": "Proof uploaded successfully",
  "proofDocUrl": "/uploads/1695820800000-receipt.jpg",
  "progress": { ... }
}
```

---

### 4. Feedback System

#### POST `/api/feedback` — Submit feedback for a task/step
**Auth Required:** ✅ Yes

**Body (JSON):**
```json
{
  "taskId": "667abc123...",
  "stepId": "pmc-biz-2",
  "rating": 4,
  "comment": "Officer was helpful, took only 15 minutes",
  "flaggedOutdated": false
}
```

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `taskId` | string | ✅ | MongoDB ObjectId |
| `stepId` | string | ❌ | Optional: feedback for specific step |
| `rating` | number | ✅ | 1 to 5 |
| `comment` | string | ❌ | Max 2000 chars |
| `flaggedOutdated` | boolean | ❌ | If true, marks info as possibly outdated |

---

#### GET `/api/admin/feedback?status=pending` — List all feedback *(Admin only)*
**Auth Required:** ✅ Yes (Admin role)

**Query Params:** `status` (pending/reviewed), `taskId`, `page`, `limit`

---

#### PATCH `/api/admin/feedback/:id` — Update feedback status *(Admin only)*
**Auth Required:** ✅ Yes (Admin role)

**Body:** `{ "status": "reviewed" }`

---

## 📦 Data Models

### User
```
_id            string (MongoDB ObjectId)
name           string
email          string (unique, lowercase)
role           "user" | "admin"
language       "en" | "hi" | "mr" | "ta" | "te" | "kn" | "bn" | "gu"
municipality   string (e.g. "PMC", "BMC")
createdAt      ISO date
updatedAt      ISO date
```
> ⚠️ `passwordHash` is never returned in API responses (auto-stripped)

### CivicTask
```
_id            string
title          string (e.g. "Register a Small Business (Shop Act & Udyam - Pune)")
municipality   string (e.g. "PMC", "BMC", "PCMC", "STATEWIDE")
city           string (e.g. "Pune", "Mumbai")
state          string ("Maharashtra")
keywords       string[]
category       string (e.g. "Business & Commerce", "Civil Records")
verified       boolean
lastVerifiedAt ISO date
verifiedBy     User reference
steps          Step[] (ordered dependency graph — see below)
createdAt      ISO date
updatedAt      ISO date
```

### Step (inside CivicTask.steps[])
```
stepId                string (unique within the task, e.g. "pmc-biz-1")
title                 string
officeType            string (e.g. "PMC Citizen Facilitation Centre")
address               string (full address with pincode)
geo.lat               number (latitude — for map markers)
geo.lng               number (longitude — for map markers)
requiredDocuments     { name: string, official: boolean }[]
estimatedCost         number (in ₹)
estimatedDurationMins number
officeTimings         string
holidayNotes          string
dependsOn             string[] (array of stepIds this step depends on)
```

### UserProgress
```
_id            string
userId         User reference
taskId         CivicTask reference
completedSteps { stepId: string, completedAt: date, proofDocUrl: string }[]
startedAt      ISO date
```

### Feedback
```
_id            string
userId         User reference
taskId         CivicTask reference
stepId         string (optional)
rating         number (1-5)
comment        string
flaggedOutdated boolean
status         "pending" | "reviewed"
createdAt      ISO date
```

---

## 🏛️ Seeded Demo Data (Already in Database)

### Demo Users (for testing)
| Name | Email | Password | Role | Municipality |
|------|-------|----------|------|-------------|
| Priya Sharma | priya@example.com | User@1234 | user | PMC |
| Rahul Deshmukh | rahul@example.com | User@1234 | user | BMC |
| CivicFlow Admin | admin@civicflow.in | Admin@1234 | admin | — |

### Demo Civic Tasks (6 total)
| # | Municipality | City | Task Title | Steps |
|---|-------------|------|------------|-------|
| 1 | PMC | Pune | Register a Small Business (Shop Act & Udyam) | 4 steps |
| 2 | PMC | Pune | Apply for a Birth Certificate | 4 steps |
| 3 | BMC | Mumbai | Register a Commercial Establishment / Gumasta License | 4 steps |
| 4 | BMC | Mumbai | Apply for a Birth Certificate | 3 steps |
| 5 | PCMC | Pimpri-Chinchwad | Apply for Trade & Business License | 4 steps |
| 6 | STATEWIDE | Maharashtra (All) | Get a New Passport (Fresh Issue) | 5 steps |

Every step has **real addresses, real GPS coordinates, real office timings**, and realistic required documents for Maharashtra offices.

---

## 🎨 Frontend Pages to Build

### Must-Have Pages
1. **Landing Page** — Hero section explaining the app
2. **Login / Register Page** — Form with municipality dropdown
3. **Municipality Selector** — Grid of Maharashtra municipalities (PMC, BMC, PCMC, etc.)
4. **Task Search & Browse** — Search bar with fuzzy search, filtered by municipality
5. **Task Detail / Dependency Graph** — The CORE feature:
   - Visual flowchart showing steps as nodes connected by arrows
   - Each node shows: title, office, required docs, cost, time
   - Completed steps shown in green, pending in gray
   - GPS map showing all office locations
6. **Progress Tracker** — User's dashboard showing started tasks and completion %
7. **Feedback Form** — Rate a step/task, flag outdated info

### Nice-to-Have Pages
8. **Admin Dashboard** — Review feedback, verify tasks
9. **Map View** — All offices on a single map (use `geo.lat` / `geo.lng` from steps)

### Tech Suggestions (up to you)
- **Framework:** React (Vite) or Next.js
- **Graph Visualization:** React Flow, D3.js, or Mermaid for the dependency graph
- **Maps:** Leaflet.js or Google Maps (all GPS coordinates are already in the API)
- **HTTP Client:** Axios or fetch
- **Styling:** Tailwind CSS, Chakra UI, or plain CSS

---

## 🔧 Important Notes for Frontend Devs

1. **CORS is enabled** — The backend accepts requests from any origin (localhost, Vercel, etc.)
2. **Store JWT token** after login/register and send it in `Authorization: Bearer <token>` header
3. **The `dependsOn` array in each step** is the key to building the dependency graph. Each step lists which other `stepId`s must be completed before it.
4. **GPS coordinates** (`geo.lat`, `geo.lng`) are available for every step — use them for map markers
5. **File uploads** (proof documents) go to `POST /api/progress/:taskId/steps/:stepId/upload` as `multipart/form-data` with field name `proof`
6. **The search uses Fuse.js** (fuzzy matching) — even partial/misspelled queries will return results

---

## 📂 Backend Folder Structure (for reference)
```
404/
├── config/
│   └── db.js              # MongoDB Atlas connection
├── controllers/
│   ├── authController.js   # register, login
│   ├── taskController.js   # search, CRUD, municipalities
│   ├── progressController.js # track steps, upload proof
│   └── feedbackController.js # submit & review feedback
├── middleware/
│   ├── auth.js             # JWT verify + admin check
│   ├── validate.js         # express-validator handler
│   └── upload.js           # multer file upload config
├── models/
│   ├── User.js
│   ├── CivicTask.js
│   ├── UserProgress.js
│   └── Feedback.js
├── routes/
│   ├── auth.js
│   ├── tasks.js
│   ├── progress.js
│   └── feedback.js
├── seed.js                 # Populates DB with demo data
├── server.js               # Express app entry point
├── .env                    # DB credentials (don't share publicly)
└── package.json
```

---

> **Questions?** Ask Anuj — he built the entire backend and has tested every endpoint ✅
