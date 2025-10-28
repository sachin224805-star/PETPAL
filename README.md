# PetPal — Virtual Pet Tracker

PetPal is a full-stack MERN application for tracking pets and their activities. It includes user authentication, pet profiles (with optional image uploads), and activity logs (feeding, walking, medication, etc.). This repository contains a backend (Express + MongoDB) and a frontend (React + Vite + Tailwind).

## Project summary
- Backend: Node.js, Express, Mongoose, JWT authentication
- Frontend: React (Vite), Tailwind CSS, Axios
- Optional: Cloudinary for image uploads
- Deployment: supports serving frontend build from the backend, Docker-ready, instructions for Render & Vercel

## Features
- User registration and login (JWT)
- Create/read/update/delete pets with optional photos
- Log activities per pet (date, type, notes)
- Dashboard showing pets and recent activities
- Production-ready server that serves the built frontend

## Quick install (local dev)

1. Clone the repo

```powershell
git clone <your-repo-url> c:\Users\perfect\Desktop\PETPAL
cd c:\Users\perfect\Desktop\PETPAL\backend
```

2. Create `.env` from the example and fill values

```powershell
cp .env.example .env
# Edit .env and set MONGO_URI, JWT_SECRET, CLOUDINARY_* (optional)
```

3. Install and run the backend

```powershell
cd c:\Users\perfect\Desktop\PETPAL\backend
npm install
npm run dev   # or npm start
```

4. Install and run the frontend

```powershell
cd ..\frontend
npm install
npm run dev
```

5. Open your browser to the frontend dev server (Vite will report the URL) and use the API at `http://localhost:5000/api`.

## Seeding sample data
There's a seeding script at `backend/scripts/seed.js` that will insert sample users, pets and activities. See that file for configuration and defaults.

Run it with:

```powershell
cd c:\Users\perfect\Desktop\PETPAL\backend
# Make sure .env has MONGO_URI
node scripts/seed.js
```

## Deployment
- See `deploy/RENDER_VERCEL.md` for example deployment setups for Render and Vercel.
- The backend can serve a built frontend automatically if a build folder is present (e.g. `frontend/dist`).

## Screenshots
Add screenshots in `docs/screenshots/` and reference them here. Example placeholders:

![Dashboard](docs/screenshots/dashboard.png)
![Pet Details](docs/screenshots/pet-details.png)

## Contributing
- Create issues and PRs. Keep secrets out of the repo — use environment variables for credentials.

## License
MIT
