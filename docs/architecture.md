# Architecture Overview

This platform follows a clean architecture pattern with layered responsibilities:

- Backend API: FastAPI routes, dependency injection, request validation, and domain services
- Domain layer: models, repositories, business services, RBAC, and spatial workflow logic
- Persistence layer: SQLAlchemy 2 models and Alembic migrations for PostgreSQL + PostGIS
- Frontend: Next.js App Router with modular components for GIS dashboards and workspace state
- Infrastructure: Docker Compose with PostgreSQL/PostGIS, Redis, MinIO, and the backend/frontend services

## Modules

- Organizations, projects, members, roles
- Layers, fields, features, history, attachments
- AI analysis hooks and mapping engine adapters
- Workspace state persistence and notifications

## Deployment

Use `docker compose up --build` to start all services.
