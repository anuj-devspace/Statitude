# CivicFlow — Frontend Handoff Document

> **Project:** Municipal Bureaucracy Path Visualizer (CivicFlow)
> **Hackathon Team:** 404
> **Backend Status:** ✅ Fully built, tested (14/14 automated E2E tests pass), and deployed on MongoDB Atlas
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

#### GET `/api/tasks/search` — Smart Search & Recommendations (Fuzzy + Layman Intent)
**Auth Required:** ❌ No

Citizens often search using everyday words instead of official government jargon (e.g. typing `"baby"` instead of `"Birth Certificate"`, `"dukan"` / `"store"` instead of `"Shop Act"`, or `"flight"` / `"abroad"` instead of `"Passport"`). The search engine uses a **Citizen Thesaurus & Intent Mapping** to automatically recommend the right civic tasks!

**Query Parameters:**
| Param | Type | Description |
|-------|------|-------------|
| `q` | string | Keyword, colloquial phrase, or informal word (e.g. `baby`, `dukan`, `store`, `flight`, `born`, `passport`, `gumasta`) |
| `municipality` | string | *(Optional)* Filter by municipality code (e.g. `PMC`, `BMC`, `PCMC`, `STATEWIDE`) |
| `split` | string | *(Optional)* Set to `true` to get a structured JSON object with separate `directMatches` and `recommendations` arrays |

**Examples:**
```http
GET /api/tasks/search?q=baby                 → Returns Birth Certificate tasks (PMC & BMC)
GET /api/tasks/search?q=dukan                → Returns Shop Act & Gumasta licenses
GET /api/tasks/search?q=flight               → Returns Passport services
GET /api/tasks/search?municipality=PMC&q=shop → Shop act tasks for Pune
GET /api/tasks/search?q=baby&split=true       → Split response with directMatches & recommendations
```

**Standard Response (200 - Array):**
Each item includes relevance metadata:
```json
[
  {
    "_id": "6ab90071b67adfab2c441b9d",
    "title": "Apply for a Birth Certificate (Pune Municipal Corporation)",
    "municipality": "PMC",
    "category": "Civil Registration",
    "matchType": "recommended", // "direct" | "recommended"
    "matchReason": "Recommended: relates to \"baby\" (birth certificate)",
    "_score": 0.12,
    "steps": [...]
  }
]
```
> 💡 **Frontend UI Tip:** If `matchType === "recommended"`, show a badge like `💡 Recommended for "${q}"` or `"Related: ${matchReason}"`.

---

#### GET `/api/tasks/recommendations` — Dedicated Recommendations Endpoint
**Auth Required:** ❌ No

Provides an AI-like suggestion payload designed for search dropdowns and "Did you mean?" suggestions.

**Query Parameters:** `q` (string), `municipality` (optional)

**Response (200):**
```json
{
  "query": "dukan",
  "totalCount": 3,
  "relatedConcepts": ["shop act", "gumasta", "trade license", "business"],
  "directMatches": [],
  "recommendations": [
    {
      "_id": "6ab90071b67adfab2c441b9c",
      "title": "Register a Small Business (Shop Act & Udyam - Pune)",
      "matchType": "recommended",
      "matchReason": "Recommended: relates to \"dukan\" (shop act)"
    },
    {
      "_id": "6ab90071b67adfab2c441b9e",
      "title": "Register a Commercial Establishment / Gumasta License (Mumbai BMC)",
      "matchType": "recommended",
      "matchReason": "Recommended: relates to \"dukan\" (shop act)"
    }
  ]
}
```

---

#### GET `/api/tasks/:id` — Get full task details by ID
**Auth Required:** ❌ No

**Response (200):** Single CivicTask object with all steps, documents, geo coordinates, and **Google Maps path directions**.

Key Map Properties Included:
- `task.googleMapsDirectionsUrl`: Direct link that opens Google Maps with the **entire sequential journey across all municipal offices** preloaded in order!
- `step.googleMapsUrl`: Direct link to pinpoint that specific office location in Google Maps.

---

#### GET `/api/tasks/:id/map` — Full Route & Mapping Bundle (Google Maps + GeoJSON)
**Auth Required:** ❌ No

Use this endpoint to render an interactive map (Leaflet, Mapbox, or Google Maps) and to give the citizen a 1-click **"🗺️ Open Path in Google Maps"** navigation button.

**Response (200):**
```json
{
  "taskId": "6ab90071b67adfab2c441b9c",
  "taskTitle": "Register a Small Business (Shop Act & Udyam - Pune)",
  "municipality": "PMC",
  "city": "Pune",
  "totalStops": 4,
  "googleMapsDirectionsUrl": "https://www.google.com/maps/dir/18.5679,73.9143/18.5308,73.8812/18.5314,73.8446/18.5167,73.8413",
  "stops": [
    {
      "stepNumber": 1,
      "stepId": "pmc-biz-1",
      "title": "Obtain Aadhaar-linked Digital Signature Certificate (DSC)",
      "officeType": "Certifying Authority (e.g. eMudhra / Sify)",
      "address": "eMudhra Office, 3rd Floor, Lunkad Sky Vista, Viman Nagar, Pune 411014",
      "lat": 18.5679,
      "lng": 73.9143,
      "officeTimings": "10:00 AM – 6:00 PM, Mon–Sat",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=18.5679,73.9143"
    }
  ],
  "bounds": {
    "minLat": 18.5167,
    "maxLat": 18.5679,
    "minLng": 73.8413,
    "maxLng": 73.9143
  },
  "geoJsonPath": {
    "type": "Feature",
    "geometry": {
      "type": "LineString",
      "coordinates": [
        [73.9143, 18.5679],
        [73.8812, 18.5308],
        [73.8446, 18.5314],
        [73.8413, 18.5167]
      ]
    }
  }
}
```

> 💡 **Frontend Quick Implementation:**
> Add a button:
> ```html
> <a href={task.googleMapsDirectionsUrl} target="_blank" rel="noopener noreferrer">
>   🗺️ Open Full Route in Google Maps
> </a>
> ```
> On mobile and desktop, this directly opens Google Maps with turn-by-turn navigation between all the required municipal offices!

---

#### GET `/api/tasks/meta/route` — Multi-Task Route Builder (Connect Multiple Tasks across Mumbai BMC, Pune PMC, etc.)
**Auth Required:** ❌ No

What if a citizen has to complete **multiple tasks on the same day in Mumbai BMC**? This endpoint automatically calculates an optimal multi-stop Google Maps itinerary that connects the offices from **Task A ➔ Task B ➔ Task C**!

**Query Parameters:**
| Param | Type | Description |
|---|---|---|
| `municipality` | string | e.g. `BMC`, `PMC`, `PCMC` (combines all tasks in that municipality) |
| `taskIds` | string | Comma-separated task IDs (e.g. `?taskIds=id1,id2`) to connect specific tasks |

**Example:**
```http
GET /api/tasks/meta/route?municipality=BMC
```

**Response (200):**
```json
{
  "municipality": "BMC",
  "tasksCount": 2,
  "tasks": [
    { "id": "6ab90071b67adfab2c441b9e", "title": "Register a Commercial Establishment / Gumasta License (Mumbai BMC)" },
    { "id": "6ab90071b67adfab2c441b9f", "title": "Apply for a Birth Certificate (Brihanmumbai Municipal Corporation - BMC)" }
  ],
  "totalStops": 5,
  "googleMapsDirectionsUrl": "https://www.google.com/maps/dir/18.9322,72.8264/18.9416,72.8337/19.1197,72.8468/19.0028,72.8427/18.9972,72.8411",
  "stops": [
    { "stopNumber": 1, "officeType": "Online Portal", "lat": 18.9322, "lng": 72.8264 },
    { "stopNumber": 2, "officeType": "BMC HQ Mahapalika Marg", "lat": 18.9416, "lng": 72.8337 },
    { "stopNumber": 3, "officeType": "BMC K/West Ward Office (Andheri)", "lat": 19.1197, "lng": 72.8468 },
    { "stopNumber": 4, "officeType": "KEM Hospital (Parel)", "lat": 19.0028, "lng": 72.8427 },
    { "stopNumber": 5, "officeType": "BMC F/South Ward Office (Parel)", "lat": 18.9972, "lng": 72.8411 }
  ]
}
```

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

### 5. CivicBot AI Assistant (Google Gemini)

Citizens can ask any doubt about government procedures, office visits, fees, or documents in English, Hindi, or Marathi. CivicBot is **grounded with real database tasks** so it never hallucinates incorrect office addresses or documents!

#### POST `/api/chat` — Ask CivicBot a Doubt
**Auth Required:** ❌ No (Public)

**Body (JSON):**
```json
{
  "message": "What documents do I need for a birth certificate in Pune?",
  "municipality": "PMC",
  "taskId": "6ab90071b67adfab2c441b9d", // optional: grounds specifically to this task
  "history": [ // optional: previous conversation turns
    { "role": "user", "content": "Hi" },
    { "role": "assistant", "content": "Hello! How can I help you navigate municipal procedures?" }
  ]
}
```

**Response (200):**
```json
{
  "reply": "👋 **CivicBot Guidance:** Here is what you need for a Birth Certificate in Pune (PMC):\n\n• **Office:** Citizen Facilitation Centre (CFC), Shivajinagar\n• **Timings:** 10:00 AM – 3:30 PM, Mon–Fri\n• **Fee:** ₹50\n• **Documents to Carry:**\n  - Hospital Discharge Summary (original)\n  - Aadhaar Cards of parents\n  - Marriage certificate (optional)\n  - Application Form No. 1",
  "source": "gemini", // "gemini" (online LLM) or "grounded-fallback" (offline DB rules)
  "model": "gemini-2.5-flash",
  "relevantTasks": [
    {
      "id": "6ab90071b67adfab2c441b9d",
      "title": "Apply for a Birth Certificate (Pune Municipal Corporation)",
      "municipality": "PMC"
    }
  ]
}
```

#### GET `/api/chat/status` — Check AI Engine Health
**Auth Required:** ❌ No

Returns whether `GEMINI_API_KEY` is configured and active.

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
_id                     string
title                   string (e.g. "Register a Small Business (Shop Act & Udyam - Pune)")
municipality            string (e.g. "PMC", "BMC", "PCMC", "STATEWIDE")
city                    string (e.g. "Pune", "Mumbai")
state                   string ("Maharashtra")
keywords                string[]
category                string (e.g. "Business & Commerce", "Civil Records")
verified                boolean
lastVerifiedAt          ISO date
verifiedBy              User reference
steps                   Step[] (ordered dependency graph — see below)
googleMapsDirectionsUrl string (official multi-stop Google Maps URL connecting all physical offices)
totalMapStops           number (count of mapped physical stops)
createdAt               ISO date
updatedAt               ISO date
```

### Step (inside CivicTask.steps[])
```
stepId                string (unique within the task, e.g. "pmc-biz-1")
title                 string
officeType            string (e.g. "PMC Citizen Facilitation Centre")
address               string (full address with pincode)
geo.lat               number (latitude — for map markers)
geo.lng               number (longitude — for map markers)
googleMapsUrl         string (direct Google Maps pin link for this specific office)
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
4. **Task Search & Browse** — Search bar with fuzzy + layman intent recommendations (e.g. `baby` -> birth certificate)
5. **Task Detail / Dependency Graph** — The CORE feature:
   - Visual flowchart showing steps as nodes connected by arrows (use React Flow / Mermaid)
   - Each node shows: title, office, required docs, cost, time
   - Completed steps shown in green, pending in gray
   - GPS map showing all office locations
6. **CivicBot AI Chatbot** — Interactive assistant widget for answering citizen doubts in English/Hindi/Marathi (`POST /api/chat`)
7. **Google Maps Path View** — 1-click button or embed connecting all municipal offices sequentially (`task.googleMapsDirectionsUrl`)
8. **Progress Tracker** — User's dashboard showing started tasks and completion %
9. **Feedback Form** — Rate a step/task, flag outdated info

### Nice-to-Have Pages
10. **Admin Dashboard** — Review feedback, verify tasks
11. **Multi-Task Route Planner** — Combines offices across multiple tasks in Mumbai BMC or Pune PMC (`GET /api/tasks/meta/route`)

### Tech Suggestions (up to you)
- **Framework:** React (Vite) or Next.js
- **Graph Visualization:** React Flow (@xyflow/react), D3.js, or Mermaid for the dependency graph
- **Maps:** Leaflet.js or Google Maps (all GPS coordinates and directions URLs are provided by the API)
- **HTTP Client:** Axios or fetch
- **Styling:** Tailwind CSS, Chakra UI, or plain CSS

---

## 🔧 Important Notes for Frontend Devs

1. **CORS is enabled** — The backend accepts requests from any origin (localhost, Vercel, etc.)
2. **Store JWT token** after login/register and send it in `Authorization: Bearer <token>` header
3. **The `dependsOn` array in each step** is the key to building the dependency graph. Each step lists which other `stepId`s must be completed before it.
4. **Google Maps URLs are already precalculated:**
   - Single step office pin: `step.googleMapsUrl`
   - Sequential multi-office route: `task.googleMapsDirectionsUrl`
   - Multi-task route for Mumbai/Pune: `GET /api/tasks/meta/route?municipality=BMC`
5. **File uploads** (proof documents) go to `POST /api/progress/:taskId/steps/:stepId/upload` as `multipart/form-data` with field name `proof`
6. **Smart search uses Fuse.js + Citizen Intent Mapping:**
   - Colloquial words like `baby`, `dukan`, `store`, `flight`, `born` automatically map to the right tasks!
   - Each item includes `matchType` (`direct` / `recommended`) and `matchReason` for UI badges.
7. **CivicBot AI:** Call `POST /api/chat` with `{ message: "..." }` for live Google Gemini AI answers grounded in verified municipal data.

---

## 📂 Backend Folder Structure (for reference)
```
404/
├── config/
│   └── db.js              # MongoDB Atlas connection
├── controllers/
│   ├── authController.js   # register, login
│   ├── taskController.js   # smart search, CRUD, Google Maps routes, municipalities
│   ├── progressController.js # track steps, upload proof
│   ├── feedbackController.js # submit & review feedback
│   └── chatController.js   # CivicBot AI (Google Gemini RAG)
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
│   ├── tasks.js            # includes /search, /recommendations, /:id/map, /meta/route
│   ├── progress.js
│   ├── feedback.js
│   └── chat.js             # POST /api/chat, GET /api/chat/status
├── seed.js                 # Populates DB with demo data
├── server.js               # Express app entry point
├── .env                    # DB credentials & GEMINI_API_KEY
└── package.json
```

---

> **Questions?** Ask Anuj — he built the entire backend and has tested every endpoint ✅
