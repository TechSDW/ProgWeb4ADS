from fastapi import APIRouter, Query

from app.db import db

router = APIRouter(prefix="/search", tags=["Search"])


@router.get("")
async def search_by_name(
    entity: str = Query(pattern="^(continente|pais|cidade)$"),
    name: str = Query(min_length=1),
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=10, ge=1, le=100),
):
    skip = (page - 1) * page_size
    where = {"nome": {"contains": name, "mode": "insensitive"}}

    if entity == "continente":
        total = await db.continente.count(where=where)
        items = await db.continente.find_many(where=where, skip=skip, take=page_size, order={"nome": "asc"})
    elif entity == "pais":
        total = await db.pais.count(where=where)
        items = await db.pais.find_many(
            where=where, skip=skip, take=page_size, order={"nome": "asc"}, include={"continente": True}
        )
    else:
        total = await db.cidade.count(where=where)
        items = await db.cidade.find_many(
            where=where,
            skip=skip,
            take=page_size,
            order={"nome": "asc"},
            include={"pais": {"include": {"continente": True}}},
        )

    return {"entity": entity, "page": page, "page_size": page_size, "total": total, "items": items}
