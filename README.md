# Todo List Test

A full-stack Todo List application developed as part of a backend internship coding assessment.

The project demonstrates RESTful API development with Spring Boot, React frontend integration, Dockerized local development, and deployment to cloud services.

---

## Live Demo

**Frontend**

https://todo-list-test-beige.vercel.app/

**Backend API**

https://todo-list-test-0zmg.onrender.com/api/todos

---

## Architecture

```text
React (Vercel)
        │
        ▼
Spring Boot (Render)
        │
        ▼
MySQL (Railway)
```

---

## Features

- Create, update, delete todos
- Toggle completed status
- Search by keyword
- Filter by completion status
- Priority (low / medium / high): filter and sort, high first
- Due date (date only): overdue badge, "overdue" filter, sort by nearest due date
- Bulk actions on the current filter: complete all, delete completed
- Pagination
- Responsive UI
- Backend validation
- Global exception handling

---

## Tech Stack

### Backend

- Java 21
- Spring Boot 3
- Spring Data JPA
- Maven
- MySQL
- Lombok

### Frontend

- React
- Vite
- Axios
- Tailwind CSS

### DevOps

- Docker
- Docker Compose
- Render
- Vercel
- Railway

---

## Project Structure

```text
Todo-List-Test
├── backend
│   ├── src
│   ├── Dockerfile
│   └── pom.xml
├── frontend
│   ├── src
│   ├── public
│   └── package.json
├── docker-compose.yml
└── README.md
```

---

## Screenshots




### Home Page

<img width="1920" height="985" alt="image" src="https://github.com/user-attachments/assets/cabd5d7e-d784-482e-bdff-74e6a6915409" />

### Search & Filter

<img width="1919" height="964" alt="image" src="https://github.com/user-attachments/assets/7db87ccc-3276-4475-9b01-efb7bad300e3" />


### Create / Edit Todo

<img width="1919" height="964" alt="image" src="https://github.com/user-attachments/assets/5f81da51-1460-447c-b0c4-d07ef444d53d" />


---

## Run Locally

### Clone repository

```bash
git clone <repository-url>
cd Todo-List-Test
```

---

### Option 1 - Docker

Run Docker Compose:

```bash
docker compose up -d
```

This starts:

- MySQL
- Spring Boot Backend

Backend:

```
http://localhost:8080
```

API Base URL

```
http://localhost:8080/api
```

---

### Option 2 - Manual Setup

Create database:

```sql
CREATE DATABASE todo_db;

CREATE USER 'todo_user'@'%' IDENTIFIED BY 'todo_password';

GRANT ALL PRIVILEGES ON todo_db.* TO 'todo_user'@'%';

FLUSH PRIVILEGES;
```

Start backend:

```bash
cd backend
mvn spring-boot:run
```

Create frontend environment file:

```env
VITE_API_URL=http://localhost:8080/api
```

Run frontend:

```bash
cd frontend
npm install
npm run dev
```

Frontend:

```
http://localhost:5173
```

---

## Environment Variables

### Backend

```env
SPRING_DATASOURCE_URL=
SPRING_DATASOURCE_USERNAME=
SPRING_DATASOURCE_PASSWORD=
```

### Frontend

```env
VITE_API_URL=http://localhost:8080/api
```

---

## REST API

Base URL

```
/api/todos
```

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/todos` | Get paginated todos |
| GET | `/api/todos?status=true` | Get completed todos |
| GET | `/api/todos?status=false` | Get active todos |
| GET | `/api/todos?keyword=test` | Search todos |
| GET | `/api/todos?page=0&size=5` | Pagination |
| GET | `/api/todos?priority=HIGH` | Filter by priority (`LOW`, `MEDIUM`, `HIGH`) |
| GET | `/api/todos?overdue=true` | Incomplete todos whose due date is before today (Asia/Ho_Chi_Minh) |
| GET | `/api/todos?sort=priority` | Sort: `newest` (default), `oldest`, `title`, `priority`, `duedate` |
| PATCH | `/api/todos/complete-all` | Complete every incomplete todo matching the filter params (`keyword`, `status`, `priority`, `overdue`); returns `{"affected": n}` |
| DELETE | `/api/todos/completed` | Delete every completed todo matching the filter params; returns `{"affected": n}` |
| POST | `/api/todos` | Create todo |
| PUT | `/api/todos/{id}` | Update todo |
| DELETE | `/api/todos/{id}` | Delete todo |
| PATCH | `/api/todos/{id}/toggle` | Toggle completion |

### Sample Request

```json
{
  "title": "Write README",
  "description": "Update local run instructions",
  "priority": "HIGH",
  "dueDate": "2026-07-10"
}
```

### Sample Response

```json
{
  "id": 1,
  "title": "Write README",
  "description": "Update local run instructions",
  "completed": false,
  "priority": "HIGH",
  "dueDate": "2026-07-10",
  "overdue": false,
  "createdAt": "2026-07-06T10:00:00+07:00",
  "updatedAt": "2026-07-06T10:00:00+07:00"
}
```

---

## Validation

The backend validates:

- Required title
- Title length
- Description length
- Page must be greater than or equal to 0
- Page size must be between 1 and 50

Error responses:

- **400 Bad Request** – Validation failed
- **404 Not Found** – Todo not found

---

## Testing

Backend:

```bash
cd backend
mvn test
```

Frontend production build:

```bash
cd frontend
npm run build
```

---

## Deployment

| Service | Platform |
|----------|----------|
| Frontend | Vercel |
| Backend | Render (Docker) |
| Database | Railway MySQL |
