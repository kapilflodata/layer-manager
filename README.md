# Enterprise AI GIS Platform

This repository contains a production-style scaffold for a multi-tenant enterprise GIS platform built with Next.js, FastAPI, PostgreSQL/PostGIS, Redis, MinIO, and Docker Compose.

## Quick start

1. Copy `.env.example` to `.env`.
2. Run `docker compose up --build`.
3. Open http://localhost:3000 for the frontend and http://localhost:8000/docs for the API docs.

## Included modules

- Multi-tenant organizations, projects, layers and features
- RBAC with organization/project roles
- Dynamic layer schemas and forms
- Spatial data model with PostGIS
- AI analysis hooks and map engine abstraction
- Dockerized deployment stack

## Architecture notes

See the documentation in [docs/architecture.md](docs/architecture.md).
