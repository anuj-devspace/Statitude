# Statitude — Frontend

> **Municipal Bureaucracy Path Visualizer**
> Built for Team 404 Hackathon

---

## 🏛️ Overview

Statitude helps citizens of Maharashtra navigate complex municipal bureaucracy by presenting structured, statutory dependency roadmaps, official office GPS routes, document checklists, and progress trackers.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for Production
```bash
npm run build
```

---

## 📡 Backend API Integration

The frontend uses a centralized API client layer located at `src/api/client.js` and `src/services/`.

- **Default API Base URL:** `http://localhost:5000/api`
- **Environment Variable:** `VITE_API_BASE_URL` in `.env`
- **Mock Fallback:** When the backend server is offline or still in development, the frontend seamlessly operates using high-fidelity mock data matching all 6 demo tasks from the handoff document.

---

## 📦 Features Implemented

1. **Landing & Discovery:** Search bar with natural-language synonyms (`baby` → Birth Certificate, `dukan` → Shop Act, `flight` → Passport), municipality badges, and quick stats.
2. **Interactive Dependency Graph:** Powered by `@xyflow/react`, mapping prerequisite steps based strictly on `step.dependsOn`.
3. **GPS Route & Leaflet Maps:** Multi-stop office route visualization with OpenStreetMap tiles and one-click Google Maps driving navigation.
4. **Progress & Proof Tracker:** Step checklist, progress percentage bar, and document upload UI (JPEG, PNG, WebP, PDF <= 5MB).
5. **CivicBot Assistant:** Multilingual civic chatbot supporting English, Hindi, and Marathi.
6. **Community Feedback:** Rating and outdated-information reporting system.
7. **Municipal Portal Directory:** Dedicated views for PMC (Pune), BMC (Mumbai), PCMC, and Statewide services.
8. **Multi-Task Route Planner:** Combine multiple civic tasks into a single optimized trip.
9. **Admin Dashboard:** Audit and moderate feedback submissions.
