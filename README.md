# Hometap Project
This project consists of a Django backend and a React + Vite frontend.
## Prerequisites
- Docker
- Docker Compose
## Environment Variables
The project uses `.env` files in both `backend/` and `frontend/` directories.
- Ensure `backend/.env` is configured (you can use `backend/.env.example` as template).
- Ensure `frontend/.env` is configured (you can use `frontend/.env.example` as template).
The Docker Compose setup is configured to use these files.
## Running the Project with Docker
To get the entire project up and running with a single command, use Docker Compose:
```bash
docker compose up --build
```
This will:
1. Build and start the **backend** service at `http://localhost:8000`.
2. Build and start the **frontend** service at `http://localhost:5173`.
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
## Screenshots
<p>
<img width="1920" height="962" alt="image" src="https://github.com/user-attachments/assets/9e59b221-06f3-4462-a13c-2b45e4c47b72" />
</p>
<p>
<img width="1920" height="962" alt="image" src="https://github.com/user-attachments/assets/14086793-0c9a-48a2-b9b5-962155a68ac9" />
</p>
