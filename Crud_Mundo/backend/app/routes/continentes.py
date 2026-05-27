from fastapi import APIRouter, HTTPException, Query

from app.db import db
from app.schemas import ContinenteInput

router = APIRouter(prefix="/continentes", tags=["Continentes"])


@router.post("")
async def create_continente(payload: ContinenteInput):
    continente = await db.continente.create(
        data={"nome": payload.nome, "descricao": payload.descricao}
    )
    return continente


@router.get("")
async def list_continentes(page: int = Query(default=1, ge=1), page_size: int = Query(default=10, ge=1, le=100)):
    skip = (page - 1) * page_size
    total = await db.continente.count()
    data = await db.continente.find_many(skip=skip, take=page_size, order={"nome": "asc"})
    return {"page": page, "page_size": page_size, "total": total, "items": data}


@router.get("/search")
async def search_continentes(name: str, page: int = Query(default=1, ge=1), page_size: int = Query(default=10, ge=1, le=100)):
    skip = (page - 1) * page_size
    where = {"nome": {"contains": name, "mode": "insensitive"}}
    total = await db.continente.count(where=where)
    data = await db.continente.find_many(where=where, skip=skip, take=page_size, order={"nome": "asc"})
    return {"page": page, "page_size": page_size, "total": total, "items": data}


@router.put("/{continente_id}")
async def update_continente(continente_id: str, payload: ContinenteInput):
    existing = await db.continente.find_unique(where={"id": continente_id})
    if not existing:
        raise HTTPException(status_code=404, detail="Continente não encontrado")
    return await db.continente.update(
        where={"id": continente_id},
        data={"nome": payload.nome, "descricao": payload.descricao},
    )


@router.delete("/{continente_id}")
async def delete_continente(continente_id: str):
    existing = await db.continente.find_unique(where={"id": continente_id})
    if not existing:
        raise HTTPException(status_code=404, detail="Continente não encontrado")
    await db.continente.delete(where={"id": continente_id})
    return {"success": True}
