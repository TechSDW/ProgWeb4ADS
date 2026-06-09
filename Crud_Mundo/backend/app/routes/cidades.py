from fastapi import APIRouter, HTTPException, Query

from app.db import db
from app.schemas import CidadeInput
import json

from app.services.external_apis import build_static_map_image_url, get_weather_by_city_name

router = APIRouter(prefix="/cidades", tags=["Cidades"])


@router.post("")
async def create_cidade(payload: CidadeInput):
    pais = await db.pais.find_unique(where={"id": payload.pais_id})
    if not pais:
        raise HTTPException(status_code=404, detail="País não encontrado")

    # obter código ISO2 do país para maior precisão na busca pelo clima
    country_iso2 = None
    if pais:
        country_iso2 = pais.get("codigoIso2") if isinstance(pais, dict) else getattr(pais, "codigoIso2", None)

    weather_data = await get_weather_by_city_name(payload.nome, country_iso2)
    map_image_url = build_static_map_image_url(payload.latitude, payload.longitude)

    cidade = await db.cidade.create(
        data={
            "nome": payload.nome,
            "populacao": payload.populacao,
            "latitude": payload.latitude,
            "longitude": payload.longitude,
            "weather": json.dumps(weather_data) if weather_data else None,
            "weatherTemp": weather_data.get("temp") if weather_data else None,
            "mapImageUrl": map_image_url,
            "paisId": payload.pais_id,
        }
    )
    return cidade


@router.get("")
async def list_cidades(page: int = Query(default=1, ge=1), page_size: int = Query(default=10, ge=1, le=100)):
    skip = (page - 1) * page_size
    total = await db.cidade.count()
    data = await db.cidade.find_many(
        skip=skip,
        take=page_size,
        order={"nome": "asc"},
        include={"pais": {"include": {"continente": True}}},
    )
    return {"page": page, "page_size": page_size, "total": total, "items": data}


@router.get("/search")
async def search_cidades(name: str, page: int = Query(default=1, ge=1), page_size: int = Query(default=10, ge=1, le=100)):
    skip = (page - 1) * page_size
    where = {"nome": {"contains": name, "mode": "insensitive"}}
    total = await db.cidade.count(where=where)
    data = await db.cidade.find_many(
        where=where,
        skip=skip,
        take=page_size,
        order={"nome": "asc"},
        include={"pais": {"include": {"continente": True}}},
    )
    return {"page": page, "page_size": page_size, "total": total, "items": data}


@router.put("/{cidade_id}")
async def update_cidade(cidade_id: str, payload: CidadeInput):
    existing = await db.cidade.find_unique(where={"id": cidade_id})
    if not existing:
        raise HTTPException(status_code=404, detail="Cidade não encontrada")

    pais = await db.pais.find_unique(where={"id": payload.pais_id})
    if not pais:
        raise HTTPException(status_code=404, detail="País não encontrado")

    # buscar país para melhorar precisão do clima
    pais = await db.pais.find_unique(where={"id": payload.pais_id})
    country_iso2 = None
    if pais:
        country_iso2 = pais.get("codigoIso2") if isinstance(pais, dict) else getattr(pais, "codigoIso2", None)

    weather_data = await get_weather_by_city_name(payload.nome, country_iso2)
    map_image_url = build_static_map_image_url(payload.latitude, payload.longitude)

    return await db.cidade.update(
        where={"id": cidade_id},
        data={
            "nome": payload.nome,
            "populacao": payload.populacao,
            "latitude": payload.latitude,
            "longitude": payload.longitude,
            "weather": json.dumps(weather_data) if weather_data else None,
            "weatherTemp": weather_data.get("temp") if weather_data else None,
            "mapImageUrl": map_image_url,
            "paisId": payload.pais_id,
        },
    )


@router.delete("/{cidade_id}")
async def delete_cidade(cidade_id: str):
    existing = await db.cidade.find_unique(where={"id": cidade_id})
    if not existing:
        raise HTTPException(status_code=404, detail="Cidade não encontrada")
    await db.cidade.delete(where={"id": cidade_id})
    return {"success": True}
