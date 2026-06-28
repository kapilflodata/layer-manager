from sqlalchemy.orm import Session

from app.models.domain import Layer


def create_layer(db: Session, project_id: int, name: str, geometry_type: str, layer_type: str, editable: bool) -> Layer:
    layer = Layer(project_id=project_id, name=name, geometry_type=geometry_type, layer_type=layer_type, editable=editable)
    db.add(layer)
    db.commit()
    db.refresh(layer)
    return layer
