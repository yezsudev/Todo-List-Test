# Todo List Test

Full-stack Todo List app built with Spring Boot, MySQL, and React + Vite.

## Link Deploy

Deployed app:

https://todo-list-test-beige.vercel.app/

## Features

- Create, update, delete, and toggle todos
- Search todos by keyword
- Filter todos by completed or active status
- Paginated todo list
- Todo detail panel
- Backend validation and global error handling

## Tech Stack

Backend:

- Java 21
- Spring Boot 3
- Spring Data JPA
- Maven
- MySQL
- Lombok

Frontend:

- React 18
- Vite
- Axios
- Tailwind CSS

## Project Structure

```text
Todo-List-Test/
  backend/
    Dockerfile
    pom.xml
    src/main/java/com/example/todolist/
    src/main/resources/application.properties
    src/test/
  frontend/
    package.json
    .env.example
    src/components/
    src/services/todoApi.js
    src/styles/
  docker-compose.yml
  README.md
```

## Run Locally

### 1. Start Database And Backend

Run Docker Compose from the project root:

```powershell
docker compose up -d
```

This starts both MySQL and the Spring Boot backend.

```text
Backend: http://localhost:8080
Database: localhost:3306
API base URL:
http://localhost:8080/api
```

### 2. Start Frontend

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:8080/api
```

Install dependencies and start the frontend:

```powershell
cd frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## API Endpoints

Base URL:

```text
/api/todos
```

| Method | Endpoint                   | Description            |
| ------ | -------------------------- | ---------------------- |
| GET    | `/api/todos`               | Get paginated todos    |
| GET    | `/api/todos?status=true`   | Get completed todos    |
| GET    | `/api/todos?status=false`  | Get active todos       |
| GET    | `/api/todos?keyword=test`  | Search todos           |
| GET    | `/api/todos?page=0&size=5` | Paginate todos         |
| POST   | `/api/todos`               | Create a todo          |
| PUT    | `/api/todos/{id}`          | Update a todo          |
| DELETE | `/api/todos/{id}`          | Delete a todo          |
| PATCH  | `/api/todos/{id}/toggle`   | Toggle completed state |

Create or update request body:

```json
{
  "title": "Write README",
  "description": "Update local run instructions"
}
```

Example response:

```json
{
  "id": 1,
  "title": "Write README",
  "description": "Update local run instructions",
  "completed": false,
  "createdAt": "2026-07-06T10:00:00+07:00",
  "updatedAt": "2026-07-06T10:00:00+07:00"
}
```

## Validation

The backend validates:

- title is required
- title length is limited
- description length is limited
- page must be `0` or greater
- size must be between `1` and `50`

Validation errors return `400 Bad Request`.

Missing todos return `404 Not Found`.

## Tests And Build

Backend tests:

```powershell
cd backend
mvn test
```

Frontend production build:

```powershell
cd frontend
npm run build
```
