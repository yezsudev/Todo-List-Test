# Todo List Test

A full-stack Todo List application built for an internship coding assignment.

The project uses a simple layered Spring Boot backend and a React + Vite frontend. The code is intentionally kept straightforward: no unnecessary abstractions, no UI framework, and business logic stays out of controllers.

## Features

- Display todos
- Create, update, and delete todos
- Toggle completed/uncompleted
- Search by keyword
- Filter by status
- Paginate todos
- View todo details
- Basic validation and error handling

## Tech Stack

Backend:

- Java 21
- Spring Boot 3
- Spring Data JPA
- Maven
- MySQL
- Jakarta Validation
- Lombok

Frontend:

- React 18
- Vite
- Axios
- Tailwind CSS

Deployment:

- Docker
- Docker Compose

## Folder Structure

```text
Todo-List-Test/
  backend/
    src/main/java/com/example/todolist/
      config/
      controller/
      dto/
      entity/
      exception/
      mapper/
      repository/
      service/
      validation/
    src/main/resources/
    src/test/
    pom.xml
  frontend/
    src/components/
    src/services/
    src/styles/
    package.json
  Dockerfile
  docker-compose.yml
  README.md
```

## Quick Start

Recommended development setup:

1. Start MySQL and backend with Docker.
2. Start the frontend locally with Vite.
3. Open the app in the browser.

```powershell
docker compose up --build
```

In a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

Backend API:

```text
http://localhost:8080/api/todos
```

## How To Use The App

1. Click the add todo button to create a todo.
2. Fill in title and optional description.
3. Use the checkbox to mark a todo completed or active.
4. Click a todo in the list to view its detail panel.
5. Use edit/delete actions from the list or detail panel.
6. Use the search box to filter by keyword.
7. Use the status filter to show all, active, or completed todos.
8. Use pagination controls at the bottom of the list.

## Run Locally Without Docker

### 1. Prepare MySQL

Create a MySQL database and user:

```sql
CREATE DATABASE todo_db;
CREATE USER 'todo_user'@'%' IDENTIFIED BY 'todo_password';
GRANT ALL PRIVILEGES ON todo_db.* TO 'todo_user'@'%';
FLUSH PRIVILEGES;
```

Default backend database config:

```text
URL: jdbc:mysql://localhost:3306/todo_db
Username: todo_user
Password: todo_password
```

### 2. Start Backend

```powershell
cd backend
mvn spring-boot:run
```

Backend runs on:

```text
http://localhost:8080
```

### 3. Start Frontend

```powershell
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

By default, the frontend calls:

```text
http://localhost:8080/api
```

To change the API URL, create or edit `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

Restart `npm run dev` after changing `.env`.

## Run With Docker Compose

The current Docker Compose setup starts:

- MySQL
- Spring Boot backend

```powershell
docker compose up --build
```

Then run the frontend separately:

```powershell
cd frontend
npm install
npm run dev
```

Useful Docker commands:

```powershell
docker compose down
docker compose up --build
docker compose logs -f backend
docker compose logs -f db
```

If you changed backend Docker or timezone config, rebuild containers:

```powershell
docker compose down
docker compose up --build
```

## Timezone Note

The app is configured for Vietnam time:

```text
Asia/Ho_Chi_Minh
```

This is set in:

- JPA auditing provider
- backend JVM timezone
- Docker Compose backend environment
- MySQL container timezone
- frontend date formatting

If older todos were created before the timezone fix, their saved timestamps may still look wrong. Create a new todo after rebuilding the backend container to verify the current behavior.

## API Endpoints

Base URL:

```text
http://localhost:8080/api/todos
```

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/todos` | Get paginated todos |
| GET | `/api/todos?status=true` | Get completed todos |
| GET | `/api/todos?status=false` | Get active todos |
| GET | `/api/todos?keyword=test` | Search todos |
| GET | `/api/todos?page=0&size=5` | Paginate todos |
| POST | `/api/todos` | Create a todo |
| PUT | `/api/todos/{id}` | Update a todo |
| DELETE | `/api/todos/{id}` | Delete a todo |
| PATCH | `/api/todos/{id}/toggle` | Toggle completed state |

Create/update request body:

```json
{
  "title": "Write README",
  "description": "Update usage instructions"
}
```

Example response:

```json
{
  "id": 1,
  "title": "Write README",
  "description": "Update usage instructions",
  "completed": false,
  "createdAt": "2026-07-05T18:50:00+07:00",
  "updatedAt": "2026-07-05T18:50:00+07:00"
}
```

## Validation

The backend validates:

- title is required
- title length is limited
- description length is limited
- title and description allow normal text and common punctuation
- page must be `0` or greater
- size must be between `1` and `50`

Validation errors return `400 Bad Request`.

Missing todos return `404 Not Found`.

## Run Tests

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

## Screenshots

Add screenshots here when available:

```text
docs/screenshots/todo-list.png
docs/screenshots/todo-detail.png
```

## Notes For Reviewers

- Backend follows controller/service/repository layering.
- DTOs are used instead of exposing entities.
- Mapping is kept in `mapper/`.
- Exceptions are handled in a global exception handler.
- Controllers do not contain business logic.
- Frontend is a single-page todo workflow; React Router is not used because it is not needed.
