# Task Management Platform

Full-stack task management app with React + Tailwind, Express, MongoDB, JWT auth, and Socket.IO real-time updates.

## Prerequisites
- Node.js 18+
- npm
- Docker (for containerized setup)
- MongoDB (for local non-Docker runs)

## Getting Started (local)
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Open the client at http://localhost:5173 (API runs at http://localhost:4000).

## Docker Compose
```bash
docker-compose up --build
```
This starts the API on port 4000, web on 5173, and MongoDB on 27017.

## Folder Structure
- `backend/` Express API, models, controllers, Socket.IO events
- `frontend/` React + Tailwind app
- `docker-compose.yml` Compose for API, web, MongoDB

## Deployment Notes
- Set `JWT_SECRET` and `CLIENT_ORIGIN` in production
- For HTTPS terminate TLS at a proxy (e.g., Nginx) in front of the API and web images
