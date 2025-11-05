# Smart Utility Management System

This package contains a minimal full-stack example showcasing:
- Spring Boot backend with JWT-based auth and SSE analytics stream.
- React (Vite) frontend with register/login and a dashboard that subscribes to live analytics.
- MySQL database, Docker and docker-compose for local development.

## Run locally (VS Code / terminal)

1. Ensure Docker is running.
2. From project root:
   ```bash
   docker-compose up --build
   ```
3. Frontend: http://localhost:3000  
   Backend status: http://localhost:8080/api/public/status

## Notes
- Default DB credentials: root / root
- Change `jwt.secret` in `backend/src/main/resources/application.properties` for production.
- This project is simplified for demo and learning purposes.

## Demo Link
https://your-demo-link-here.com

Enjoy! 🚀
