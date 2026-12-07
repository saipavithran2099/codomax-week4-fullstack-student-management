# Week 4 — Full Stack Student Management System

Complete full-stack **Student Management System** built with **React.js** (Vite frontend), **Node.js + Express.js** (REST API backend), and **MySQL** (relational database) for the **Codomax Digital Solutions — Full Stack Web Development Internship**.

---

## Architecture Overview

- **Frontend (`client/`):** Modular React.js SPA (`Navbar`, `StatsGrid`, `StudentForm`, `SearchFilterBar`, `StudentList`, `StudentDetailModal`, `ConfirmModal`) communicating with the REST API via `src/services/studentApi.js`.
- **Backend (`server/`):** Express.js server with CORS, JSON parsing, structured validation (`validateStudent.js`), MySQL2 connection pooling (`studentRepository.js`), and standardized HTTP error responses (`400`, `404`, `409`, `500`, `503`).
- **Database (`server/sql/schema.sql`):** MySQL database `student_management_db` with `students` table, `UNIQUE` constraints on `roll_number` and `email`, and sample seed records.

---

## Features Implemented

1. **Frontend–Backend–MySQL Integration:** Live `/api/health` badge + real-time CRUD persistence.
2. **Student Registration:** Controlled React form with client-side + server-side validation and duplicate Roll Number / Email conflict handling (`409`).
3. **Display & Inspect Records:** Responsive desktop data table, mobile card layout, live stats cards, and detail modal.
4. **Update & Delete:** Inline edit workflow and confirmation modal for safe record deletion.
5. **Search, Filter & Sort:** Server-backed search (`?search=`), department filter (`?department=`), and sorting (`newest`, `name`, `cgpa`, `roll`).
6. **CSV Export:** One-click CSV export of the current directory view.

---

## Local Setup & Execution

### 1. Install Dependencies
```bash
npm run install:all
```

### 2. Configure MySQL & Environment Variables
Copy `server/.env.example` to `server/.env` and update your MySQL credentials:
```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=student_management_db
CORS_ORIGIN=http://localhost:5173
STORAGE_MODE=mysql
SERVE_CLIENT=false
```

Initialize the MySQL database and `students` table:
```bash
npm run db:init
```
*(Or execute `server/sql/schema.sql` directly in MySQL Workbench / CLI.)*

### 3. Run in Development Mode
Start the backend (port `5000`) and frontend (port `5173`) in separate terminals:
```bash
# Terminal 1 — Express + MySQL API
npm run dev:server

# Terminal 2 — React Vite Dev Server (proxies /api -> localhost:5000)
npm run dev:client
```

### 4. Run Automated Tests & Production Build
```bash
npm test
npm run build:client
```

### 5. Single-Server Production Preview
Build the React client, set `SERVE_CLIENT=true` in `server/.env`, and start the Express server:
```bash
npm run build:client
npm start
```
Then open `http://localhost:5000`.

---

## Deployment Guide

### Option A: Single-Service Deployment (Render / Railway)
1. Provision a managed MySQL instance (Railway MySQL, Aiven, or PlanetScale) and run `server/sql/schema.sql`.
2. Deploy the repository as a Node.js web service:
   - **Build Command:** `npm run install:all && npm run build:client`
   - **Start Command:** `npm start`
   - **Environment Variables:** `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `STORAGE_MODE=mysql`, `SERVE_CLIENT=true`.

### Option B: Split Deployment (Vercel Frontend + Render Backend)
1. Deploy `server/` on Render/Railway with `CORS_ORIGIN=https://your-frontend.vercel.app`.
2. Deploy `client/` on Vercel (`Root Directory: client`, `Build Command: npm run build`, `Output Directory: dist`) with `VITE_API_BASE_URL=https://your-api.onrender.com/api`.
