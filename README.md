# TaskFlow

## 1. Project Overview

TaskFlow is a production-style task management application built for the assignment scope. It uses FastAPI, SQLAlchemy, Supabase PostgreSQL, JWT authentication, Pydantic validation, and a React + Vite frontend.

Users can register, log in, and manage their own tasks. All task APIs are protected by JWT, and each user only sees records linked to their own account.

The app reads `DATABASE_URL` from the root `.env` file, connects to Supabase PostgreSQL through SQLAlchemy, and automatically creates the required tables on backend startup. No manual SQL and no Supabase Auth are required.

## 2. Features

- Register user
- Login user
- JWT authentication
- Protected task routes
- Create task
- List current user's tasks
- Edit task
- Mark task complete or incomplete
- Delete task
- Unique email validation
- Friendly frontend validation messages
- Supabase PostgreSQL support
- SQLAlchemy ORM models
- Pydantic request and response schemas
- Auto-create database tables on startup
- Pytest tests with FastAPI TestClient

## 3. Tech Stack

Backend:

- Python 3.14
- FastAPI
- SQLAlchemy
- PostgreSQL via Supabase
- Pydantic
- JWT with `python-jose`
- Password hashing with `passlib`
- uv package manager

Frontend:

- React
- Vite
- Axios
- React Router
- Basic CSS

Testing:

- Pytest
- FastAPI TestClient
- In-memory SQLite override for tests

## 4. Project Structure

```text
backend/
  main.py
  database.py
  models.py
  schemas.py
  auth.py
  config.py
  dependencies.py
  routers/
    auth.py
    tasks.py
  services/
    users.py
    tasks.py
  tests/
    conftest.py
    test_auth.py
    test_tasks.py
  requirements.txt

frontend/
  index.html
  package.json
  src/
    App.jsx
    main.jsx
    styles.css
    components/
      ProtectedRoute.jsx
    pages/
      Login.jsx
      Register.jsx
      Dashboard.jsx
    services/
      api.js

.env.example
.gitignore
pyproject.toml
README.md
```

## 5. Setup

Install Python 3.14 and `uv`.

Install backend dependencies:

```bash
uv sync --dev
```

Install frontend dependencies:

```bash
cd frontend
npm install
```

Copy the example environment file:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

## 6. Environment Variables

Only `DATABASE_URL` is required in `.env`.

```env
DATABASE_URL=postgresql+psycopg://postgres.project-ref:your_database_password@aws-0-region.pooler.supabase.com:5432/postgres?sslmode=require
```

The application generates default development values for these optional settings when they are not present:

```env
JWT_SECRET=change-this-secret-in-production
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
BACKEND_CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

Do not commit `.env`. Keep your Supabase password only in `.env`.

If your Supabase password contains special characters such as `@`, `#`, `/`, or `?`, URL-encode the password before adding it to `DATABASE_URL`.

## 7. Supabase Database Setup

1. Create a Supabase project.
2. Open the Supabase project dashboard.
3. Click **Connect**.
4. Use the Session pooler connection string if your network is IPv4-only.
5. Use the SQLAlchemy/psycopg format:

```env
DATABASE_URL=postgresql+psycopg://postgres.project-ref:your_database_password@aws-0-region.pooler.supabase.com:5432/postgres?sslmode=require
```

The app also accepts URLs that start with `postgres://` or `postgresql://` and normalizes them to `postgresql+psycopg://`.

Tables are created automatically when the backend starts:

- `users`
- `tasks`

## 8. Run Backend

From the project root:

```bash
uv run uvicorn backend.main:app --reload
```

On Windows PowerShell, you can also run:

```powershell
.\scripts\run-backend.ps1
```

Backend URL:

```text
http://127.0.0.1:8000
```

Swagger UI:

```text
http://127.0.0.1:8000/docs
```

Health check:

```text
http://127.0.0.1:8000/health
```

## 9. Run Frontend

From a second terminal:

```bash
cd frontend
npm run dev
```

On Windows PowerShell, you can also run:

```powershell
.\scripts\run-frontend.ps1
```

Frontend URL:

```text
http://localhost:5173
```

To start both backend and frontend from the project root:

```powershell
.\scripts\run-dev.ps1
```

This opens two PowerShell windows, one for FastAPI and one for Vite.

## 10. API Endpoints

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| GET | `/health` | No | Health check |
| POST | `/auth/register` | No | Register a user |
| POST | `/auth/login` | No | Login and receive JWT |
| GET | `/tasks` | Yes | List logged-in user's tasks |
| POST | `/tasks` | Yes | Create a task |
| PUT | `/tasks/{task_id}` | Yes | Update a task |
| DELETE | `/tasks/{task_id}` | Yes | Delete a task |

## 11. Sample Test Data

Register:

```json
{
  "full_name": "Asha Mehta",
  "email": "asha@example.com",
  "password": "password123"
}
```

Login:

```json
{
  "email": "asha@example.com",
  "password": "password123"
}
```

Create task:

```json
{
  "title": "Complete TaskFlow assignment",
  "description": "Build backend, frontend, tests, and documentation",
  "completed": false
}
```

Update task:

```json
{
  "title": "Complete TaskFlow assignment",
  "description": "Capture API and frontend screenshots",
  "completed": true
}
```

## 12. Testing

Run tests:

```bash
uv run pytest
```

Tests cover:

- Register user
- Duplicate email validation
- Login user
- Create task
- Update task
- Delete task

Tests use an in-memory SQLite database and do not require Supabase.

## 13. API Screenshots

For assignment submission, capture screenshots from Swagger UI:

- `GET /health`
- `POST /auth/register`
- Duplicate email error from `POST /auth/register`
- `POST /auth/login`
- Swagger **Authorize** modal with `Bearer <token>`
- `POST /tasks`
- `GET /tasks`
- `PUT /tasks/{task_id}`
- `DELETE /tasks/{task_id}`
- Empty task title validation response

Frontend screenshots:

- Register page
- Login page
- Dashboard with task list
- Add task
- Edit task
- Delete task
- Friendly error message

## 14. Demo Checklist

1. Add Supabase `DATABASE_URL` to `.env`.
2. Start backend with `uv run uvicorn backend.main:app --reload`.
3. Show `GET /health`.
4. Open Swagger UI.
5. Register a user.
6. Try registering the same email again and show the duplicate email message.
7. Login and copy the JWT token.
8. Authorize Swagger with `Bearer <token>`.
9. Create a task.
10. List tasks.
11. Update the task.
12. Delete the task.
13. Start the frontend with `npm run dev`.
14. Repeat register, login, add, edit, complete, and delete from the browser.

## 15. Notes

- This project uses FastAPI JWT authentication only.
- It does not use Supabase Auth.
- Database tables are created automatically on startup.
- Each email address must be unique.
- Each user can access only their own tasks.
- JWT is stored in `localStorage` for assignment simplicity.
- For production, replace the default JWT secret, use HTTPS, add migrations, and restrict CORS to deployed frontend origins.
