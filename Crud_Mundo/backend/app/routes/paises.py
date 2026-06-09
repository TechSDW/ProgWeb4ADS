from fastapi import APIRouter, HTTPException, Query

from app.db import db
from app.schemas import PaisInput
from app.services.external_apis import build_flag_url, get_country_data_by_iso2, normalize_iso2

router = APIRouter(prefix="/paises", tags=["Paises"])


async def resolve_flag_url(codigo_iso2: str | None) -> str | None:
    if not codigo_iso2:
        return None

    country_data = await get_country_data_by_iso2(codigo_iso2)
    if country_data:
        return country_data.get("flags", {}).get("png") or country_data.get("flags", {}).get("svg")

    return build_flag_url(codigo_iso2)


@router.post("")
async def create_pais(payload: PaisInput):
    continente = await db.continente.find_unique(where={"id": payload.continente_id})
    if not continente:
        raise HTTPException(status_code=404, detail="Continente não encontrado")

    # tente obter informações adicionais a partir do RestCountries usando o valor bruto
    country_data = await get_country_data_by_iso2(payload.codigo_iso2) if payload.codigo_iso2 else None

    # compor idioma e moeda incluindo códigos quando disponíveis
    idioma_text = payload.idioma
    moeda_text = payload.moeda
    if country_data:
        languages = country_data.get("languages") or {}
        currencies = country_data.get("currencies") or {}
        # idioma: pegar o primeiro par (codigo -> nome)
        if len(languages) > 0:
            first_lang_code, first_lang_name = next(iter(languages.items()))
            idioma_text = (payload.idioma or first_lang_name) + (f" ({first_lang_code})" if first_lang_code else "")
        # moeda: primeiro codigo
        if len(currencies) > 0:
            first_curr_code = next(iter(currencies.keys()))
            curr_obj = currencies.get(first_curr_code, {})
            curr_name = curr_obj.get("name") if isinstance(curr_obj, dict) else None
            moeda_text = (payload.moeda or (curr_name or "")) + (f" ({first_curr_code})" if first_curr_code else "")

    codigo_iso2 = normalize_iso2(payload.codigo_iso2)
    pais = await db.pais.create(
        data={
            "nome": payload.nome,
            "populacao": payload.populacao,
            "idioma": idioma_text,
            "moeda": moeda_text,
            "codigoIso2": codigo_iso2,
            "flagUrl": await resolve_flag_url(payload.codigo_iso2),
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

    # tentar extrair dados do RestCountries a partir do valor bruto
    country_data = await get_country_data_by_iso2(payload.codigo_iso2) if payload.codigo_iso2 else None

    idioma_text = payload.idioma
    moeda_text = payload.moeda
    if country_data:
        languages = country_data.get("languages") or {}
        currencies = country_data.get("currencies") or {}
        if len(languages) > 0:
            first_lang_code, first_lang_name = next(iter(languages.items()))
            idioma_text = (payload.idioma or first_lang_name) + (f" ({first_lang_code})" if first_lang_code else "")
        if len(currencies) > 0:
            first_curr_code = next(iter(currencies.keys()))
            curr_obj = currencies.get(first_curr_code, {})
            curr_name = curr_obj.get("name") if isinstance(curr_obj, dict) else None
            moeda_text = (payload.moeda or (curr_name or "")) + (f" ({first_curr_code})" if first_curr_code else "")

    codigo_iso2 = normalize_iso2(payload.codigo_iso2)
    return await db.pais.update(
        where={"id": pais_id},
        data={
            "nome": payload.nome,
            "populacao": payload.populacao,
            "idioma": idioma_text,
            "moeda": moeda_text,
            "codigoIso2": codigo_iso2,
            "flagUrl": await resolve_flag_url(payload.codigo_iso2),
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
