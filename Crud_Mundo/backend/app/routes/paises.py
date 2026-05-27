from fastapi import APIRouter, HTTPException, Query

from app.db import db
from app.schemas import PaisInput
from app.services.external_apis import build_flag_url

router = APIRouter(prefix="/paises", tags=["Paises"])


@router.post("")
async def create_pais(payload: PaisInput):
    continente = await db.continente.find_unique(where={"id": payload.continente_id})
    if not continente:
        raise HTTPException(status_code=404, detail="Continente não encontrado")

    pais = await db.pais.create(
        data={
            "nome": payload.nome,
            "populacao": payload.populacao,
            "idioma": payload.idioma,
            "moeda": payload.moeda,
            "codigoIso2": payload.codigo_iso2,
            "flagUrl": build_flag_url(payload.codigo_iso2),
            "continenteId": payload.continente_id,
        }
    )
    return pais


@router.get("")
async def list_paises(page: int = Query(default=1, ge=1), page_size: int = Query(default=10, ge=1, le=100)):
    skip = (page - 1) * page_size
    total = await db.pais.count()
    data = await db.pais.find_many(
        skip=skip,
        take=page_size,
        order={"nome": "asc"},
        include={"continente": True},
    )
    return {"page": page, "page_size": page_size, "total": total, "items": data}


@router.get("/search")
async def search_paises(name: str, page: int = Query(default=1, ge=1), page_size: int = Query(default=10, ge=1, le=100)):
    skip = (page - 1) * page_size
    where = {"nome": {"contains": name, "mode": "insensitive"}}
    total = await db.pais.count(where=where)
    data = await db.pais.find_many(
        where=where,
        skip=skip,
        take=page_size,
        order={"nome": "asc"},
        include={"continente": True},
    )
    return {"page": page, "page_size": page_size, "total": total, "items": data}


@router.put("/{pais_id}")
async def update_pais(pais_id: str, payload: PaisInput):
    existing = await db.pais.find_unique(where={"id": pais_id})
    if not existing:
        raise HTTPException(status_code=404, detail="País não encontrado")

    continente = await db.continente.find_unique(where={"id": payload.continente_id})
    if not continente:
        raise HTTPException(status_code=404, detail="Continente não encontrado")

    return await db.pais.update(
        where={"id": pais_id},
        data={
            "nome": payload.nome,
            "populacao": payload.populacao,
            "idioma": payload.idioma,
            "moeda": payload.moeda,
            "codigoIso2": payload.codigo_iso2,
            "flagUrl": build_flag_url(payload.codigo_iso2),
            "continenteId": payload.continente_id,
        },
    )


@router.delete("/{pais_id}")
async def delete_pais(pais_id: str):
    existing = await db.pais.find_unique(where={"id": pais_id})
    if not existing:
        raise HTTPException(status_code=404, detail="País não encontrado")
    await db.pais.delete(where={"id": pais_id})
    return {"success": True}
