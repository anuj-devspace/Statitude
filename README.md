# CivicFlow API — Municipal Bureaucracy Path Visualizer

A RESTful backend that models civic bureaucratic tasks as **dependency graphs**, 
letting citizens visualise, track, and navigate multi-step government processes 
(e.g. registering a business, getting a passport).

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js 20+ |
| Framework | Express 4 |
| Database | MongoDB 7 + Mongoose 8 |
| Auth | bcryptjs + JWT |
| Search | fuse.js (fuzzy matching) |
| Validation | express-validator |
| File upload | multer (local disk) |
| Security | helmet, cors |

---

## Project Structure

```
.
├── config/
│   └── db.js               # Mongoose connection
├── controllers/
│   ├── authController.js    # Register & login
│   ├── taskController.js    # CRUD + fuzzy search
│   ├── progressController.js# Track step completion
│   └── feedbackController.js# Submit & manage feedback
├── middleware/
│   ├── auth.js              # JWT verify + admin guard
│   ├── validate.js          # express-validator result handler
│   └── upload.js            # multer config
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
├── uploads/                 # Proof document uploads (gitignored)
├── .env.example
├── package.json
├── seed.js                  # Seed 3 realistic tasks + admin user
├── server.js                # Express entry point
└── README.md
```

---

## Quick Start

### 1. Clone & install

```bash
git clone <repo-url>
cd civicflow-api
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env` with your values:

| Variable | Description |
|----------|-------------|
| `MONGO_URI` | MongoDB connection string (local or Atlas) |
| `JWT_SECRET` | Random secret for signing tokens |
| `PORT` | Server port (default `5000`) |

### 3. Seed the database

```bash
npm run seed
```

This creates:
- **Admin user**: `admin@civicflow.in` / `Admin@1234`
- **Demo user**: `priya@example.com` / `User@1234`
- **3 civic tasks** (business registration, birth certificate, passport) 
  with 4–6 dependency-linked steps each, set in Pune, India.

### 4. Start the server

```bash
# Development (auto-reload)
npm run dev

# Production
npm start
```

The API runs at `http://localhost:5000`.

---

## API Reference

### Auth

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | — | Create account |
| POST | `/api/auth/login` | — | Get JWT token |

**Register body:**
```json
{ "name": "Alice", "email": "alice@example.com", "password": "Str0ng!Pass", "language": "en" }
```

**Login body:**
```json
{ "email": "alice@example.com", "password": "Str0ng!Pass" }
```

### Tasks

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/tasks/meta/municipalities` | — | List all supported Maharashtra corporations & task counts |
| GET | `/api/tasks/search?municipality=BMC&q=gumasta` | — | Search tasks with optional municipality filter (PMC, BMC, PCMC) |
| GET | `/api/tasks/:id` | — | Full task detail with steps & dependency graph |
| POST | `/api/tasks` | Admin | Create task (requires `municipality`) |
| PATCH | `/api/tasks/:id` | Admin | Update task |

### Progress

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/progress/:taskId` | User | Get progress for a task |
| POST | `/api/progress/:taskId` | User | Mark step complete |
| POST | `/api/progress/:taskId/steps/:stepId/upload` | User | Upload proof document |

**Mark step body:**
```json
{ "stepId": "biz-2" }
```

**Upload:** Send `multipart/form-data` with field name `proof` (JPEG, PNG, WebP, or PDF, max 10 MB).

### Feedback

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/feedback` | User | Submit feedback for a task/step |
| GET | `/api/admin/feedback` | Admin | List all feedback (paginated) |
| PATCH | `/api/admin/feedback/:id` | Admin | Update feedback status |

**Submit feedback body:**
```json
{ "taskId": "...", "stepId": "biz-3", "rating": 4, "comment": "Office was helpful!", "flaggedOutdated": false }
```

### Health

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |

---

## Authentication

All protected routes expect a **Bearer token** in the `Authorization` header:

```
Authorization: Bearer <jwt-token>
```

Admin-only routes additionally check that the user's `role` is `"admin"`.

---

## License

MIT
