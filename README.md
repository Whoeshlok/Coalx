<div align="center">

<!-- Animated Waving Header -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f172a,50:1e293b,100:d97706&height=220&section=header&text=CoalX&fontSize=64&fontColor=f8fafc&animation=fadeIn&fontAlignY=38&desc=Unified%20Coal%20Mining%20Governance%20%26%20Compliance%20Platform&descAlignY=60&descSize=18" width="100%" alt="CoalX Header Banner" />

<!-- Animated Typing Tagline -->
<a href="#-the-solution">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&duration=3000&pause=1000&color=F59E0B&center=true&vCenter=true&width=760&lines=Real-Time+Compliance+%26+Safety+Governance;Offline-First+Geo-Tagged+Field+Inspections;Automated+Workflows+%26+Digital+Audit+Trails;AI+Risk+Alerts+%2B+GIS+Mapping+%2B+OCR+Digitization" alt="CoalX Animated Tagline" />
</a>

<br/>

<!-- Status & Core Stack Badges -->
![Status](https://img.shields.io/badge/Phase-Step_1_Server_Live-16a34a?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-24.x-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?style=for-the-badge&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-Planned-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Planned-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![License](https://img.shields.io/badge/Governance-Paperless_%26_Transparent-d97706?style=for-the-badge)

<br/>

**Connecting Indian coal mine sites, field officers, contractors, corporate leadership, and regulatory bodies on one transparent, real-time platform.**

<p>
  <a href="#-the-problem-in-plain-terms">Problem</a> •
  <a href="#-the-solution">Solution</a> •
  <a href="#-system-architecture">Architecture</a> •
  <a href="#-build-roadmap">Roadmap</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-quick-start-server--step-1">Quick Start</a>
</p>

</div>

---

## 🎯 The Problem (In Plain Terms)

India's coal mining operations span **multiple subsidiaries, remote mine sites, third-party contractors, field offices, corporate headquarters, and government regulators**. Today, critical governance work is still scattered across paper registers, Excel spreadsheets, emails, and disconnected tools.

```text
Paper Logs + Scattered Spreadsheets + Delayed Reporting
   └──▶ Duplicate Records + Field Blind Spots + Missed Compliance Deadlines
```

<details>
<summary><b>🔍 Click to expand the 5 real-world pain points we are solving</b></summary>

<br/>

| Pain Point | What Happens Today | Impact on Operations |
| :--- | :--- | :--- |
| **1. Delayed Reporting** | Field inspections, safety observations, and production logs are recorded on paper and compiled days later. | Slow decisions and delayed hazard fixes. |
| **2. Duplicate & Mismatched Data** | Attendance, contractor logs, and statutory numbers are re-typed across multiple offices. | Conflicting spreadsheets and human errors. |
| **3. Field Blind Spots** | Hard to verify *where*, *when*, and *whether* an inspection actually took place on site. | Weak monitoring of high-risk mining zones. |
| **4. Compliance Gaps** | Statutory permits, safety audits, and environmental limits are tracked manually. | Missed deadlines and recurring violations. |
| **5. No Single Source of Truth** | Mine teams, corporate management, and regulators view different disconnected files. | Slow, stressful audits and low transparency. |

</details>

---

## 💡 The Solution

**CoalX** replaces fragmented paperwork with five integrated governance pillars:

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>📊 1. Centralized Role-Based Dashboard</h3>
      <ul>
        <li><b>Mine Officials:</b> Daily production, attendance, open safety hazards, and site inspections.</li>
        <li><b>Corporate Management:</b> Subsidiary-wide KPIs, SLA bottlenecks, and live compliance scores.</li>
        <li><b>Regulators:</b> Verified, read-only visibility into statutory filings and audit histories.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>📍 2. Offline-First Geo-Tagged Field App</h3>
      <ul>
        <li>Log inspections, safety observations, attendance, and incidents from low-network zones.</li>
        <li>Automatically attaches <b>GPS coordinates, timestamps, and photo evidence</b>.</li>
        <li>Saves locally in IndexedDB and syncs automatically when connectivity returns.</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>⚡ 3. Automated Workflows &amp; Statutory Reports</h3>
      <ul>
        <li>Automatic reminders before permits or safety filings expire.</li>
        <li>SLA-based escalations for unresolved high-severity hazards or grievances.</li>
        <li>Multi-level digital approvals with one-click PDF/Excel statutory exports.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🗺️ 4. GIS Mapping, OCR &amp; Audit Trails</h3>
      <ul>
        <li><b>GIS Map:</b> Interactive mine boundaries, zones, checkpoints, and hazard pins.</li>
        <li><b>OCR Digitization:</b> Scan paper registers and permits into structured digital records.</li>
        <li><b>Immutable Audit Trail:</b> Every create, edit, and approval logs who, what, and when.</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td colspan="2" valign="top">
      <h3>🧠 5. AI &amp; Predictive Analytics Engine</h3>
      Detects anomalies in production, environmental metrics, and attendance; clusters recurring violations by mine or contractor; and generates predictive early-warning risk alerts before compliance breaches occur.
    </td>
  </tr>
</table>

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    subgraph Users["Field & Governance Roles"]
        F["Field Officer (Offline PWA + GPS)"]
        M["Mine Manager"]
        C["Corporate Admin"]
        R["Regulatory Authority"]
    end

    subgraph Server["CoalX Server (server/)"]
        API["Express REST API + RBAC Auth"]
        WF["Workflow & Escalation Engine"]
        AU["Immutable Audit Logger"]
        AI["AI Risk Scoring & OCR Pipeline"]
        DB[("Data Store\n(JSON Step 1 -> PostgreSQL Step 2)")]
    end

    F -->|Geo-tagged Sync| API
    M --> API
    C --> API
    R -->|Read-only & Approvals| API

    API --> WF
    API --> AU
    API --> AI
    API --> DB
    WF --> DB
    AU --> DB
```

---

## 📁 Repository Structure

```text
coalx/
├── client/                        # Frontend web dashboard & offline-first mobile PWA (Upcoming)
├── server/                        # Backend REST API (Step 1 Built & Verified ✅)
│   ├── src/
│   │   ├── index.js               # Express entry point & route mounting
│   │   ├── data/store.js          # Local JSON data store + starter Indian coal mine seed data
│   │   ├── middleware/
│   │   │   ├── auth.js            # HMAC-signed Bearer token auth & RBAC role guard
│   │   │   └── audit.js           # Tamper-evident digital audit trail logger
│   │   └── routes/
│   │       ├── authRoutes.js      # Login & profile endpoints
│   │       ├── mineRoutes.js      # Mine & subsidiary registry
│   │       ├── inspectionRoutes.js# Geo-tagged inspections & resolution workflow
│   │       ├── complianceRoutes.js# Statutory tracking, overdue flags & digital approvals
│   │       └── dashboardRoutes.js # Real-time summary, risk level & audit log viewer
│   ├── package.json
│   └── README.md                  # Detailed backend study & endpoint guide
├── PROJECT_OVERVIEW.md            # Original plain-language project brief
└── README.md                      # You are here
```

---

## 🗺️ Build Roadmap

| Phase | Scope | Status |
| :--- | :--- | :--- |
| **Step 1 — Core API Foundation** | Express server, signed token auth, 4-role RBAC, mines, geo-tagged inspections, compliance approvals, live risk summary, and digital audit logs | ![Done](https://img.shields.io/badge/Done-16a34a?style=flat-square) |
| **Step 2 — Database & Governance Modules** | Migrate `store.js` to **PostgreSQL**, add production, environmental, attendance, contractor, and grievance modules | ![Next](https://img.shields.io/badge/Up_Next-f59e0b?style=flat-square) |
| **Step 3 — Workflows & Statutory Exports** | Scheduled deadline reminders, SLA auto-escalations, and PDF/Excel statutory report generation | ![Planned](https://img.shields.io/badge/Planned-64748b?style=flat-square) |
| **Step 4 — Frontend, Offline PWA & GIS** | React + Tailwind dashboards, IndexedDB offline inspection queue, and Leaflet GIS mine mapping | ![Planned](https://img.shields.io/badge/Planned-64748b?style=flat-square) |
| **Step 5 — OCR & AI Analytics** | Paper-to-digital OCR extraction, anomaly detection, recurring violation clustering, and predictive risk alerts | ![Planned](https://img.shields.io/badge/Planned-64748b?style=flat-square) |

---

## 🧰 Tech Stack

| Layer | Current (Step 1) | Target Production Stack |
| :--- | :--- | :--- |
| **Backend (`server/`)** | Node.js + Express + Plain JS | Node.js + Express (+ TypeScript/modular services) |
| **Database** | Local JSON file (`store.js`) | PostgreSQL (relational rows, foreign keys & audit integrity) |
| **Auth & Security** | Node `crypto` HMAC tokens + RBAC | JWT / HMAC + bcrypt + Zod validation + Helmet |
| **Frontend (`client/`)** | *Coming in Step 4* | React + Vite + Tailwind CSS + Recharts |
| **GIS & Offline** | Geo-tag fields (`latitude`, `longitude`, `offlineSynced`) | Leaflet (`react-leaflet`) + Vite PWA + IndexedDB |
| **AI, OCR & Exports** | Rule-based `riskLevel` engine | Tesseract.js / PaddleOCR + Python/Statistical Anomaly Engine + PDFKit/ExcelJS |

---

## 🚀 Quick Start (Server — Step 1)

```bash
# 1. Go to the server directory
cd server

# 2. Install dependencies
npm install

# 3. Start the API server
npm start
```

Server starts at **`http://localhost:5000`**.

<details>
<summary><b>🔐 Demo Accounts &amp; Available API Endpoints (Click to expand)</b></summary>

<br/>

### Demo Login Accounts

| Role | Email | Password |
| :--- | :--- | :--- |
| `field_officer` | `field@coalx.in` | `password123` |
| `mine_manager` | `manager@coalx.in` | `password123` |
| `corporate_admin` | `corporate@coalx.in` | `password123` |
| `regulator` | `regulator@coalx.in` | `password123` |

### Core Endpoints

- `GET /` — Server health check
- `POST /api/auth/login` — Authenticate and receive Bearer token
- `GET /api/auth/me` — Verify token and inspect current user
- `GET /api/mines` | `POST /api/mines` — List or register coal mines
- `GET /api/inspections` | `POST /api/inspections` | `PATCH /api/inspections/:id/resolve` — Geo-tagged field inspections & resolution
- `GET /api/compliance` | `POST /api/compliance` | `PATCH /api/compliance/:id/approve` — Statutory compliance & digital approvals
- `GET /api/dashboard/summary` | `GET /api/dashboard/audit-logs` — Live risk metrics & immutable audit trail

</details>

---

<div align="center">

<!-- Animated Waving Footer -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:d97706,50:1e293b,100:0f172a&height=110&section=footer" width="100%" alt="CoalX Footer Wave" />

</div>
