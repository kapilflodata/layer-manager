from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_db
from app.models.domain import Organization, User
from app.schemas.common import OrganizationCreate

router = APIRouter()


@router.post("", response_model=dict)
def create_organization(payload: OrganizationCreate, db: Session = Depends(get_db)) -> dict:
    owner = db.query(User).first()
    if not owner:
        raise HTTPException(status_code=404, detail="No users found")

    organization = Organization(name=payload.name, slug=payload.slug, owner_id=owner.id)
    db.add(organization)
    db.commit()
    db.refresh(organization)
    return {"id": organization.id, "name": organization.name, "slug": organization.slug}


@router.get("", response_model=list[dict])
def list_organizations(db: Session = Depends(get_db)) -> list[dict]:
    organizations = db.query(Organization).all()
    return [{"id": org.id, "name": org.name, "slug": org.slug} for org in organizations]
