# Todo List Test

A full-stack Todo List application built for an intern developer test.

The project includes:

- Backend: Spring Boot REST API with JPA and MySQL
- Frontend: React + Vite

## Features

- View the todo list
- Add a new todo
- Edit an existing todo
- Delete a todo
- Mark a todo as completed or incomplete
- Search and filter todos by keyword or status
- Paginate the todo list

## Tech Stack

- Java 21
- Spring Boot 3.3.5
- MySQL 8
- React 18
- Vite 5
- Axios

## Project Structure

- `backend/` - Spring Boot REST API
- `frontend/` - React UI
- `Dockerfile` - backend image build
- `docker-compose.yml` - MySQL + backend runtime

## Requirement Coverage

This implementation covers the core items from the test brief:

- Display todo items: yes
- Add todos: yes
- Edit todos: yes
- Delete todos: yes
- Toggle completion: yes
- Search/filter by status: yes
- Validation for invalid input: yes
- README with run instructions: yes
- Pagination: yes, included as an extra
- Responsive UI: yes, basic responsive layout is implemented
- Docker: yes, backend image and compose setup are included
- Unit tests: yes for backend; frontend does not currently include a test script
- Online deployment: not included

## Prerequisites

- JDK 21
- Maven 3.9+ or compatible
- Node.js 18+ and npm
- MySQL 8, or Docker if you want to run the provided compose setup

## Backend Configuration

The backend reads the following environment variables:

- `SPRING_DATASOURCE_URL` - default: `jdbc:mysql://localhost:3306/todo_db`
- `SPRING_DATASOURCE_USERNAME` - default: `todo_user`
- `SPRING_DATASOURCE_PASSWORD` - default: `todo_password`
- `SERVER_PORT` - default: `8080`

If you do not set these variables, create a MySQL database that matches the defaults above.

## Run Locally Without Docker

### 1. Start the backend

```bash
cd backend
mvn spring-boot:run
```

Run backend tests:

```bash
cd backend
mvn test
```

### 2. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

By default, the frontend calls the backend at `http://localhost:8080/api`.

If your backend runs at a different address, set `VITE_API_BASE_URL` before starting the frontend.

PowerShell example:

```powershell
$env:VITE_API_BASE_URL="http://localhost:8080/api"
npm run dev
```

## Run With Docker

The root `Dockerfile` builds the Spring Boot backend image. The provided `docker-compose.yml` starts MySQL and the backend together.

```bash
docker compose up --build
```

After the stack is up:

- Backend: `http://localhost:8080`
- Backend API: `http://localhost:8080/api/todos`
- MySQL: `localhost:3306`

Note: the frontend is not containerized in this setup and should still be started locally with Vite.

## API Endpoints

All todo endpoints are exposed under `/api/todos`:

- `GET /api/todos` - list todos with optional `keyword`, `status`, `page`, and `size`
- `POST /api/todos` - create a todo
- `PUT /api/todos/{id}` - update a todo
- `DELETE /api/todos/{id}` - delete a todo
- `PATCH /api/todos/{id}/toggle` - toggle completion state

## Notes

- The backend uses MySQL in normal runtime and H2 only for tests.
- The UI is split into small components for the form, filters, list, item, and pagination.
- The frontend build command is `npm run build`.