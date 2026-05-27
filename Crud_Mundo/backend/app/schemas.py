from pydantic import BaseModel, EmailStr, Field


class PaginationQuery(BaseModel):
    page: int = Field(default=1, ge=1)
    page_size: int = Field(default=10, ge=1, le=100)


class RegisterInput(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6)


class LoginInput(BaseModel):
    email: EmailStr
    password: str


class ContinenteInput(BaseModel):
    nome: str
    descricao: str | None = None


class PaisInput(BaseModel):
    nome: str
    populacao: str | None = None
    idioma: str | None = None
    moeda: str | None = None
    codigo_iso2: str | None = None
    continente_id: str


class CidadeInput(BaseModel):
    nome: str
    populacao: str | None = None
    latitude: float | None = None
    longitude: float | None = None
    pais_id: str
