from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.deps import get_db
from app.models.domain import Organization, Project, User
from app.schemas.common import TokenResponse, UserLogin, UserRegister
from app.services.auth_service import hash_password, verify_password

router = APIRouter()


@router.post("/register", response_model=TokenResponse)
def register(payload: UserRegister, db: Session = Depends(get_db)) -> TokenResponse:
    existing = db.query(User).filter(User.email == payload.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="User already exists")

    user = User(email=str(payload.email), full_name=payload.full_name, password_hash=hash_password(payload.password))
    db.add(user)
    db.commit()
    db.refresh(user)

    organization = Organization(name=f"{payload.full_name}'s Organization", slug=f"org-{user.id}", owner_id=user.id)
    db.add(organization)
    db.commit()
    db.refresh(organization)

    project = Project(name="Initial Project", organization_id=organization.id)
    db.add(project)
    db.commit()

    return TokenResponse(access_token="demo-token", token_type="bearer")


@router.post("/login", response_model=TokenResponse)
def login(payload: UserLogin, db: Session = Depends(get_db)) -> TokenResponse:
    user = db.query(User).filter(User.email == str(payload.email)).first()
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
    return TokenResponse(access_token="demo-token", token_type="bearer")
