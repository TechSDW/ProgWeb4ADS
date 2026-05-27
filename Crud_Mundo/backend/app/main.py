from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.db import db
from app.routes.auth import router as auth_router
from app.routes.cidades import router as cidades_router
from app.routes.continentes import router as continentes_router
from app.routes.paises import router as paises_router
from app.routes.search import router as search_router

@asynccontextmanager
async def lifespan(_: FastAPI):
    await db.connect()
    try:
        yield
    finally:
        await db.disconnect()


app = FastAPI(title="CRUD Mundo API", version="1.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(continentes_router)
app.include_router(paises_router)
app.include_router(cidades_router)
app.include_router(search_router)


@app.get("/health")
async def health():
    return {"status": "ok"}
