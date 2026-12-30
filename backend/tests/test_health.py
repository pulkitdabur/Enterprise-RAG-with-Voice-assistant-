from unittest.mock import MagicMock

from fastapi.testclient import TestClient
from sqlalchemy.exc import SQLAlchemyError

from app import main


client = TestClient(main.app)


def fake_engine(*, extension_version: str | None = "0.8.0") -> MagicMock:
    engine = MagicMock()
    connection = engine.connect.return_value.__enter__.return_value
    extension_result = MagicMock()
    extension_result.scalar_one_or_none.return_value = extension_version
    connection.execute.side_effect = [MagicMock(), extension_result]
    return engine


def test_api_health_reports_service_ready() -> None:
    response = client.get("/api/v1/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok", "service": "api"}


def test_database_health_reports_postgres_and_pgvector(monkeypatch) -> None:
    monkeypatch.setattr(main, "engine", fake_engine())

    response = client.get("/api/v1/health/db")

    assert response.status_code == 200
    assert response.json() == {
        "status": "ok",
        "database": "postgresql",
        "pgvector": "0.8.0",
    }


def test_database_health_fails_when_pgvector_is_not_enabled(monkeypatch) -> None:
    monkeypatch.setattr(main, "engine", fake_engine(extension_version=None))

    response = client.get("/api/v1/health/db")

    assert response.status_code == 503
    assert response.json()["detail"] == "pgvector extension is not enabled"


def test_database_health_fails_when_database_is_unavailable(monkeypatch) -> None:
    engine = MagicMock()
    connection = engine.connect.return_value.__enter__.return_value
    connection.execute.side_effect = SQLAlchemyError("connection refused")
    monkeypatch.setattr(main, "engine", engine)

    response = client.get("/api/v1/health/db")

    assert response.status_code == 503
    assert response.json()["detail"] == "Database is unavailable"
