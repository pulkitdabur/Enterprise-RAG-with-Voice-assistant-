# Enterprise RAG with Voice Assistant

Foundation for an internal knowledge assistant for HR, Finance, IT, and Engineering. This repository currently implements **Phase 1 only**: the React frontend scaffold, FastAPI service, PostgreSQL with pgvector, SQLAlchemy database connection, Alembic migration setup, and health checks.

## Stack in this phase

- `frontend/` — React, TypeScript, Vite, Tailwind CSS, React Router, and TanStack Query.
- `backend/` — FastAPI, SQLAlchemy 2, Psycopg 3, and Alembic.
- `db` — PostgreSQL 16 with the pgvector extension available.
- Docker Compose runs the database and API. The frontend runs with Vite during development.

Authentication, document ingestion, embeddings, Groq, RAG, conversation persistence, and voice interaction are later phases; they are not implemented yet.

## Requirements

- Python 3.11 or newer
- Node.js 20 or newer and npm
- Docker Desktop with Compose

## Start with Docker Compose

From the repository root:

```sh
cp .env.example .env
```

For shared or exposed environments, replace `POSTGRES_PASSWORD` with a strong value. Keep the password consistent with any `DATABASE_URL` you use for local backend development. Then start PostgreSQL and the API:

```sh
docker compose up --build -d
docker compose exec api alembic upgrade head
```

The API is available at [http://localhost:8000](http://localhost:8000). The regular health check is [http://localhost:8000/api/v1/health](http://localhost:8000/api/v1/health); the database and pgvector check is [http://localhost:8000/api/v1/health/db](http://localhost:8000/api/v1/health/db). The latter returns HTTP 503 if PostgreSQL is unavailable or the migration has not enabled pgvector. Interactive API docs are at [http://localhost:8000/docs](http://localhost:8000/docs).

The database is exposed on `localhost:5432` by default and persisted in the `postgres_data` Docker volume. Configure `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_PORT`, and `API_PORT` in `.env` as needed.

## Run the backend locally

To run FastAPI outside Docker, install the development dependencies and use the root `.env` (whose database URL points at `localhost`):

```sh
cd backend
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
pip install -e '.[dev]'
alembic upgrade head
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

If running the database through Compose, start it first with `docker compose up -d db` from the repository root.

## Run the frontend

In another terminal:

```sh
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Set `VITE_API_URL` in `frontend/.env` if the API uses another origin. Set `CORS_ORIGINS` in the root `.env` to include the frontend origin.

## Database migrations

Alembic configuration and revisions are in `backend/`. Apply migrations from that directory with `alembic upgrade head`, or use `docker compose exec api alembic upgrade head` when the API is running in Compose. The initial migration enables pgvector. Generate future revisions after adding SQLAlchemy models and importing them into the metadata setup:

```sh
alembic revision --autogenerate -m "description"
```

## Tests

The initial backend tests cover the API health check and database health behavior, including missing pgvector and database connection failures:

```sh
cd backend
pip install -e '.[dev]'
pytest
```

## Configuration and secrets

The root `.env.example` configures Compose and local development. `backend/.env.example` shows the backend database and CORS settings. These files contain placeholders only. Never commit `.env` files, real credentials, or production secrets. The Groq API key will be configured in a later phase and must remain backend-only.
