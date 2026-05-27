from fastapi import APIRouter, HTTPException, status

from app.core.security import create_access_token, hash_password, verify_password
from app.db import db
from app.schemas import LoginInput, RegisterInput

router = APIRouter(prefix="/auth", tags=["Auth"])


@router.post("/register")
async def register(payload: RegisterInput):
    existing = await db.user.find_unique(where={"email": payload.email})
    if existing:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Email já cadastrado")

    user = await db.user.create(
        data={"email": payload.email, "passwordHash": hash_password(payload.password)}
    )
    token = create_access_token(user.id, user.email)
    return {"token": token, "user": {"id": user.id, "email": user.email}}


@router.post("/login")
async def login(payload: LoginInput):
    user = await db.user.find_unique(where={"email": payload.email})
    if not user or not verify_password(payload.password, user.passwordHash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Credenciais inválidas")

    token = create_access_token(user.id, user.email)
    return {"token": token, "user": {"id": user.id, "email": user.email}}
