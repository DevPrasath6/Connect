# Connect — Social Chat & Posts

> Full-stack social app with posts, comments, real-time messaging (Socket.IO), and Cloudinary image uploads.

## Tech stack
- Backend: Node.js, Express, MongoDB, Mongoose, Socket.IO
- Frontend: React (Vite), Tailwind CSS
- File uploads: Cloudinary

## Features
- User sign up / login (JWT + cookies)
- Create, edit, delete posts with images
- Comments and likes
- Real-time messaging with Socket.IO
- Profile editing and suggestions

## Repository structure

- backend/: Express API, socket server and models
- frontend/: React (Vite) single-page app

## Prerequisites
- Node.js (v16+ recommended)
- npm
- MongoDB (Atlas or local)

## Environment variables
Create a `.env` file in the project root (or provide env vars in your hosting platform). The backend reads these values via `dotenv`.

- `PORT` — port the backend server listens on (default: `3000`)
- `URL` — frontend origin (used for CORS), e.g. `http://localhost:5173`
- `MONGO_URI` — MongoDB connection string
- `JWT_SECRET` — secret for signing JWTs (if used)
- `CLOUD_NAME` — Cloudinary cloud name
- `API_KEY` — Cloudinary API key
- `API_SECRET` — Cloudinary API secret

Note: The backend uses `process.env.URL` in its CORS config and serves the frontend build from `frontend/dist` in production.

## Install & Run (development)

1. Install root dependencies (backend):

```bash
npm install
```

2. Install frontend dependencies and run the dev server (separate terminal):

```bash
cd frontend
npm install
npm run dev
```

3. Start backend (from repo root):

```bash
npm run dev
```

The frontend dev server typically runs on `http://localhost:5173`. The backend runs on `http://localhost:3000` by default.

## Build & Run (production-like)

1. From repo root, build the frontend and prepare the backend:

```bash
npm run build
```

This command runs `npm install` and then installs and builds the frontend, producing static assets in `frontend/dist`.

2. Start the backend (which serves the built frontend):

```bash
npm start
```

## API
The backend mounts routes under `/api/v1`:

- `/api/v1/user` — authentication and user profile
- `/api/v1/post` — create/read/update/delete posts
- `/api/v1/message` — message endpoints

Check the route files in `backend/routes` for details.

## Socket / Real-time
Socket server is integrated (see `backend/socket/socket.js`). The frontend connects using `socket.io-client` to enable real-time messaging and presence.

## Useful files

- [backend/index.js](backend/index.js) — server entry, CORS config and static serving
- [backend/utils/db.js](backend/utils/db.js) — MongoDB connection
- [backend/utils/cloudinary.js](backend/utils/cloudinary.js) — Cloudinary config
- [frontend/package.json](frontend/package.json) — frontend scripts and deps

