# 🏛️ DreamSpace Atelier — Full-Stack Architectural Platform

A full-stack luxury residential architecture, interior design, and exterior atelier web application built with **React 18 + Vite + Tailwind CSS** on the frontend and **Node.js + Express + MongoDB Atlas** (with automatic local JSON fallback) on the backend.

---

## 📁 Project Structure

```text
hari-om001/
├── README.md                 # Main repository documentation
├── RUN_GUIDE.md              # Detailed guide to run frontend & backend together
├── package.json              # Root scripts (start, dev, backend, frontend, test:backend)
├── run-all.js                # Concurrent launcher for backend & frontend
├── start.bat                 # Windows one-click launcher
│
├── readme/                   # Additional documentation & deployment checklists
│   └── README.md             # Setup, MongoDB Atlas & Render deployment guide
│
├── frontend/                 # React 18 + Vite + Tailwind CSS application
│   ├── README.md             # Frontend architecture & design system docs
│   ├── .env.example          # Frontend environment template (VITE_* variables)
│   ├── .env.production       # Production frontend environment configuration
│   ├── index.html            # Entry HTML with Playfair Display & Plus Jakarta Sans
│   ├── vite.config.js        # Vite config with /api dev proxy to port 5000
│   └── src/
│       ├── components/       # Navbar, MobileDrawer, SubNav, BlueprintModal, Footer
│       ├── pages/            # Home, About, HomeDesigns, Interior, Exterior, Gallery, Contact
│       ├── context/          # ModalContext for architectural blueprint modals
│       ├── data/             # Fallback architectural data modules
│       └── services/api.js   # Unified API client with offline cache fallback
│
└── backend/                  # Node.js (ESM) + Express REST API
    ├── README.md             # Backend API & endpoints documentation
    ├── .env.example          # Backend environment template (PORT, MONGODB_URI, etc.)
    ├── server.js             # Entry point with graceful shutdown & resilient DB connect
    ├── seed.js               # MongoDB Atlas database seeder
    ├── test-api.js           # Automated API verification script
    ├── data/database.json    # Local JSON fallback datastore
    └── src/
        ├── app.js            # Express app with Helmet, CORS & Morgan
        ├── config/index.js   # Environment configuration loader
        ├── models/           # Mongoose schemas & connection.js
        ├── controllers/      # Route business logic
        ├── middleware/       # Error handler & request validation
        └── routes/           # REST API route definitions
```

---

## ✨ Key Features

- **7 Dedicated Pages:** Home, About Studio, Home Designs, Interior Design, Exterior Design, Gallery, and Contact/Consultations.
- **Interactive Blueprint Modals & Galleries:** Filterable architectural typologies, interactive interior space tabs & material palettes, and lightbox gallery views.
- **REST API & Persistence:** Consultation inquiry submissions and newsletter subscriptions backed by Express routes and Mongoose models.
- **Resilient Database Connection:** Connects to **MongoDB Atlas** (`dreamspace` database) and automatically falls back to `backend/data/database.json` if `MONGODB_URI` is unset or unreachable.

---

## 🚀 Quick Start (Run Locally)

### 1. Install Dependencies
From the project root:
```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure Environment Variables
Copy the example files and fill in your values:
- `backend/.env.example` → `backend/.env` (`PORT=5000`, `CLIENT_URL=http://localhost:3000`, `MONGODB_URI=...`)
- `frontend/.env.example` → `frontend/.env` (`VITE_API_BASE_URL=http://localhost:5000/api`)

### 3. Seed MongoDB Atlas (Optional)
```bash
cd backend
npm run seed
```

### 4. Run Backend & Frontend Together
- **Windows (one click):** Double-click `start.bat`
- **Root command:**
  ```bash
  node run-all.js
  ```
- **Separate terminals:**
  ```bash
  # Terminal 1 — Backend (http://localhost:5000)
  cd backend && npm start

  # Terminal 2 — Frontend (http://localhost:3000)
  cd frontend && npm run dev
  ```

---

## 📡 API Endpoints Overview

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api` | API directory & endpoint manifest |
| `GET` | `/api/health` | Service status & health check |
| `GET` | `/api/designs` | All home designs (supports `?category=` & `?search=`) |
| `GET` | `/api/interiors` | Interior living spaces, specs & material palettes |
| `GET` | `/api/exteriors` | Exterior facades, landscapes, terraces & portals |
| `GET` | `/api/gallery` | Curated project monographs (`?category=` & `?tag=`) |
| `GET` | `/api/studio` | Studio profile, stats, philosophy pillars & milestones |
| `POST` | `/api/consultations` | Submit a consultation inquiry |
| `POST` | `/api/newsletter/subscribe` | Subscribe to architectural monographs |

---

## 📚 Additional Documentation

- [Documentation Hub (`readme/README.md`)](./readme/README.md)
- [Full-Stack Run Guide (`RUN_GUIDE.md`)](./RUN_GUIDE.md)
- [Frontend Documentation (`frontend/README.md`)](./frontend/README.md)
- [Backend API Documentation (`backend/README.md`)](./backend/README.md)
