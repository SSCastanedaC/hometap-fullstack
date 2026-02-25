# Hometap Project
This project consists of a Django backend and a React + Vite frontend.
## Prerequisites
- Docker
- Docker Compose
## Running the Project with Docker
To get the entire project up and running with a single command, use Docker Compose:
```bash
docker compose up --build
```
This will:
1. Build and start the **backend** service at `http://localhost:8000`.
2. Build and start the **frontend** service at `http://localhost:5173`.
## Environment Variables
The project uses `.env` files in both `backend/` and `frontend/` directories.
- Ensure `backend/.env` is configured (you can use `backend/.env.example` as template).
- Ensure `frontend/.env` is configured (you can use `frontend/.env.example` as template).
The Docker Compose setup is configured to use these files.
## Individual Services
### Backend
The backend is a Django application.
- **Port:** 8000
- **Dockerfile:** `backend/Dockerfile`
### Frontend
The frontend is a React + Vite application.
- **Port:** 5173
- **Dockerfile:** `frontend/Dockerfile`
## Additional Comments
Both backend and frontend have their own README.md files with detailed information about each service.