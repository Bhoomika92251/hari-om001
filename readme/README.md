# 📚 DreamSpace Documentation Folder

Welcome to the **`readme/`** documentation folder for the **DreamSpace Atelier** full-stack application.

---

## 🔗 Quick Navigation

| Document | Description |
|---|---|
| [Root README](../README.md) | Project overview, folder structure & quick start |
| [Run Guide](../RUN_GUIDE.md) | Windows one-click (`start.bat`), unified runner & troubleshooting |
| [Frontend README](../frontend/README.md) | React 18, Vite, Tailwind CSS & Stitch design tokens |
| [Backend README](../backend/README.md) | Express REST API architecture & complete endpoint reference |

---

## 🗄️ MongoDB Atlas & Deployment Checklist

### 1. Environment Variables (Local & Render)
`.env` files are excluded from Git via `.gitignore` for security. When deploying the backend (for example on **Render**), add these in **Dashboard → Environment**:

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string pointing to the `dreamspace` database |
| `NODE_ENV` | `production` |
| `CLIENT_URL` | Deployed frontend URL (e.g., `https://your-frontend-url.com`) |

### 2. MongoDB Atlas Network Access
If connecting from a cloud host (like Render) or a dynamic home IP:
1. Open **MongoDB Atlas → Security → Network Access**.
2. Add `0.0.0.0/0` (Allow Access From Anywhere) for development/cloud testing, or add your specific static outbound IPs.
3. Ensure the cluster is **Active** (not paused).

### 3. Seeding Initial Data
To populate the `designs`, `interiors`, `exteriors`, and `galleries` collections in MongoDB Atlas:
```bash
cd backend
npm run seed
```

> **Fallback behavior:** If `MONGODB_URI` is missing or unreachable, `backend/server.js` logs a warning and continues running using the local JSON datastore (`backend/data/database.json`).

---

## 🔄 Pushing Updates to GitHub

```bash
git add .
git commit -m "docs: update README"
git push origin main
```
