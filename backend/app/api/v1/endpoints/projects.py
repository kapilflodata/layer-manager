from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_db
from app.models.domain import Organization, Project
from app.schemas.common import ProjectCreate

router = APIRouter()


@router.post("", response_model=dict)
def create_project(payload: ProjectCreate, db: Session = Depends(get_db)) -> dict:
    organization = db.query(Organization).filter(Organization.id == payload.organization_id).first()
    if not organization:
        raise HTTPException(status_code=404, detail="Organization not found")

    project = Project(name=payload.name, organization_id=organization.id)
    db.add(project)
    db.commit()
    db.refresh(project)
    return {"id": project.id, "name": project.name, "organization_id": organization.id}


@router.get("", response_model=list[dict])
def list_projects(db: Session = Depends(get_db)) -> list[dict]:
    projects = db.query(Project).all()
    return [{"id": project.id, "name": project.name, "organization_id": project.organization_id} for project in projects]
