from pydantic import BaseModel, EmailStr


class OrganizationCreate(BaseModel):
    name: str
    slug: str


class ProjectCreate(BaseModel):
    name: str
    organization_id: int


class LayerCreate(BaseModel):
    project_id: int
    name: str
    geometry_type: str = "Polygon"
    layer_type: str = "Custom Layers"
    editable: bool = True


class UserRegister(BaseModel):
    email: EmailStr
    full_name: str
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
