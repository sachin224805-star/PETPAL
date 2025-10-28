Render and Vercel deployment examples for PetPal

This file contains example manifests and short instructions for deploying the full-stack PetPal app.

1) Render (recommended for full-stack / Docker or native Node services)

Option A — Deploy backend as a Node service and frontend as a separate static site

- Backend: create a Web Service on Render
  - Build command: npm install && npm run build (if you have build steps), otherwise leave blank
  - Start command: npm start
  - Root: point to the `backend` folder
  - Set environment variables in the Render dashboard: MONGO_URI, JWT_SECRET, CLIENT_URL, CLOUDINARY_* etc.

- Frontend: create a Static Site on Render
  - Build command: (in frontend folder) npm install && npm run build
  - Publish directory: frontend/dist (or frontend/build depending on your bundler)
  - Set environment variables like VITE_API_URL to your backend URL

Option B — Deploy the app container (multi-stage Docker) using Render's Docker support

- Add a `render.yaml` in your repo root (example below) or create a "Web Service" and choose Docker.

Example render.yaml (minimal):

  services:
    - type: web
      name: petpal-backend
      env: docker
      plan: starter
      dockerfilePath: ./Dockerfile
      buildCommand: ''
      startCommand: ''
      envVars:
        - key: MONGO_URI
          value: <your-mongo-uri>
        - key: JWT_SECRET
          value: <your-jwt-secret>

2) Vercel (good for frontend; limited Node long-running support)

Vercel is primarily for static frontend apps and Serverless Functions. If you want to deploy the frontend there and the backend elsewhere, do this:

- Frontend: Deploy the `frontend` app to Vercel (it will detect Vite/React automatically). Set `VITE_API_URL` in Vercel's Environment variables to point to your backend.
- Backend: Deploy the backend to a Node host (Render, Heroku, Fly, DigitalOcean App Platform) or convert API endpoints to Vercel Serverless Functions (more work).

Vercel example `vercel.json` to rewrite API calls to a separate backend host (add to the frontend project root):

  {
    "rewrites": [
      { "source": "/api/:match*", "destination": "https://your-backend.example.com/api/:match*" }
    ]
  }

Notes:
- Keep secrets out of the repo. Use the provider's environment variables.
- For a single-container deploy, a multi-stage Dockerfile (to build frontend and run backend) is convenient.
