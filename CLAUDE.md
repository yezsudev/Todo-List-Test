# Claude Code Instructions

## Project overview

This repository contains a full-stack todo application:

- `backend/`: Java 21 and Spring Boot 3 REST API, using Maven, Spring Data JPA, and MySQL.
- `frontend/`: React 18 application built with Vite; API requests are centralized in `src/services/todoApi.js`.
- `docker-compose.yml`: local MySQL and backend services.

The API is rooted at `/api/todos`. Keep backend behavior and frontend API usage in sync when changing endpoints or response shapes. The frontend interface is in Vietnamese.

## Development and validation

- Backend tests: `cd backend && mvn test`
- Frontend production build: `cd frontend && npm run build`
- Local Docker services: `docker compose up -d`
- Frontend development server: `cd frontend && npm run dev`

Run the narrowest relevant checks after a change. If a change affects both backend and frontend, validate both where practical.

## Implementation guidance

- Follow the existing Spring layering: controller, service, repository, DTO, mapper, and entity.
- Keep request validation and API error handling consistent with the existing validation and exception-handler classes.
- Reuse the frontend API service rather than making HTTP requests directly from components.
- Keep configuration environment-driven; do not add real credentials or commit local environment files.
- Add or update focused tests when changing behavior, and update `README.md` when setup or documented API behavior changes.
