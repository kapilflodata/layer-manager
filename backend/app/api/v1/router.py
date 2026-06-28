from fastapi import APIRouter

from app.api.v1.endpoints import auth, organizations, projects, layers

api_router = APIRouter()
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(organizations.router, prefix="/organizations", tags=["organizations"])
api_router.include_router(projects.router, prefix="/projects", tags=["projects"])
api_router.include_router(layers.router, prefix="/layers", tags=["layers"])
