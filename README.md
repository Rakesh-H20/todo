# TaskFlow - Full Stack To-Do Application

## Tech Stack
- Frontend: React
- Backend: Flask
- Database: MongoDB Atlas
- Containerization: Docker & docker-compose
- Deployment: Azure App Service & Static Web Apps
- CI/CD: GitHub Actions

## Features
- Add, update, delete, and list tasks
- Mark tasks as complete/incomplete
- RESTful APIs for backend
- Scalable architecture with environment configs
- Local development via Docker Compose

## Local Setup
1. Copy `.env.example` → `.env` and set `MONGODB_URI`
2. Run `docker-compose up --build`
3. Open `http://localhost:3000`

## Deployment
- Frontend: Azure Static Web Apps
- Backend: Azure App Service (Python) or Docker container
