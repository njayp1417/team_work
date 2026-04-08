# OOU BusTracker

A real-time bus tracking web app for Olabisi Onabanjo University students.
Students open a link in their browser to see live bus locations on a map.
Drivers open the same link to share their location.

---

## Tech Stack

| Layer | Tool |
|---|---|
| Frontend | React |
| Backend | Node.js + Express |
| Database | Supabase |
| Maps | Google Maps JavaScript API |

---

## Getting Started

### What You Need to Install
- Node.js — https://nodejs.org (download the LTS version)
- VS Code — https://code.visualstudio.com
- Git — https://git-scm.com

### Clone the Project
```
git clone https://github.com/YOUR_USERNAME/oou-bustracker.git
cd oou-bustracker
```

### Run the Frontend
```
cd frontend
npm install
npm start
```
Opens at http://localhost:3000

### Run the Backend
```
cd backend
npm install
node server.js
```
Runs at http://localhost:5000

---

## Environment Variables

### Frontend (`frontend/.env`)
```
REACT_APP_GOOGLE_MAPS_KEY=your_google_maps_api_key
```

### Backend (`backend/.env`)
```
PORT=5000
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_anon_key
```

Ask Nelson for the actual values. Never commit `.env` files to GitHub.

---

## Project Structure

```
oou-bustracker/
  frontend/
    src/
      pages/        → full page components (Samuel)
      components/   → reusable UI pieces (Samuel + Damilare)
      services/     → API calls and location logic (Damilare)
      styles/       → CSS files (Samuel)
  backend/
    routes/         → API endpoint files (Joshua)
    server.js       → main server entry point
```

---

## Team

| Name | Role |
|---|---|
| Nelson | Project Lead / Setup |
| Samuel | Frontend — Pages & UI |
| Damilare | Frontend — Google Maps |
| Joshua | Backend — Server & Supabase |

---

## Branching

- `main` — stable, do not push here directly
- `dev` — active development, merge your branch here
- `dev-nelson`, `dev-samuel`, `dev-damilare`, `dev-joshua` — individual branches
