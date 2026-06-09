from urllib.parse import quote_plus
import json

import httpx

from app.core.config import settings


def normalize_iso2(codigo_iso2: str | None) -> str | None:
    if not codigo_iso2:
        return None
    cleaned = codigo_iso2.strip()
    if len(cleaned) != 2 or not cleaned.isalpha():
        return None
    return cleaned.upper()


def build_flag_url(codigo_iso2: str | None) -> str | None:
    iso2 = normalize_iso2(codigo_iso2)
    if not iso2:
        return None
    return f"https://flagcdn.com/w320/{iso2.lower()}.png"


def build_static_map_image_url(latitude: float | None, longitude: float | None) -> str | None:
    if latitude is None or longitude is None:
        return None
    return (
        "https://staticmap.openstreetmap.de/staticmap.php"
        f"?center={latitude},{longitude}&zoom=10&size=800x400"
        f"&markers={latitude},{longitude},red-pushpin"
    )


async def get_country_data_by_iso2(alpha2: str) -> dict | None:
    if not alpha2:
        return None

    cleaned = alpha2.strip()
    if not cleaned:
        return None

    if len(cleaned) == 2 and cleaned.isalpha():
        url = f"https://restcountries.com/v3.1/alpha/{quote_plus(cleaned.upper())}"
    else:
        url = f"https://restcountries.com/v3.1/name/{quote_plus(cleaned)}?fullText=true"

    async with httpx.AsyncClient(timeout=8.0) as client:
        response = await client.get(url)
        if response.status_code != 200:
            return None
        payload = response.json()
        if isinstance(payload, list) and len(payload) > 0:
            return payload[0]
    return None


async def get_weather_by_city_name(city_name: str, country_iso2: str | None = None) -> dict | None:
    """Busca dados do OpenWeather e retorna um dicionário com campos úteis.

    Retorna None se a chave não estiver configurada ou a requisição falhar.
    """
    if not settings.openweather_api_key:
        return None

    query = city_name
    if country_iso2:
        # se houver código do país, use para melhorar precisão (ex: Sao Paulo,BR)
        query = f"{city_name},{country_iso2}"

    url = (
        "https://api.openweathermap.org/data/2.5/weather"
        f"?q={quote_plus(query)}&appid={settings.openweather_api_key}&units=metric&lang=pt_br"
    )

    async with httpx.AsyncClient(timeout=8.0) as client:
        response = await client.get(url)
        if response.status_code != 200:
            return None
        payload = response.json()

        result: dict = {}
        # descrição e ícone
        if payload.get("weather") and len(payload["weather"]) > 0:
            first = payload["weather"][0]
            result["description"] = first.get("description")
            result["icon"] = first.get("icon")

        main = payload.get("main", {})
        result["temp"] = main.get("temp")
        result["feels_like"] = main.get("feels_like")
        result["humidity"] = main.get("humidity")

        wind = payload.get("wind", {})
        result["wind_speed"] = wind.get("speed")

        # incluir o payload bruto útilmente se necessário
        result["raw"] = payload

        # retornar dicionário pronto para serializar
        return result
