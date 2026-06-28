from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_db
from app.models.domain import Layer, Project
from app.schemas.common import LayerCreate
from app.services.layer_service import create_layer

router = APIRouter()


@router.post("", response_model=dict)
def create_layer_endpoint(payload: LayerCreate, db: Session = Depends(get_db)) -> dict:
    project = db.query(Project).filter(Project.id == payload.project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    layer = create_layer(db, payload.project_id, payload.name, payload.geometry_type, payload.layer_type, payload.editable)
    return {"id": layer.id, "name": layer.name, "geometry_type": layer.geometry_type, "editable": layer.editable}


@router.get("", response_model=list[dict])
def list_layers(db: Session = Depends(get_db)) -> list[dict]:
    layers = db.query(Layer).all()
    return [{"id": layer.id, "name": layer.name, "project_id": layer.project_id, "editable": layer.editable} for layer in layers]
