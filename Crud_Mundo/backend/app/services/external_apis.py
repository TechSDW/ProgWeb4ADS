from urllib.parse import quote_plus

import httpx

from app.core.config import settings


def build_flag_url(codigo_iso2: str | None) -> str | None:
    if not codigo_iso2:
        return None
    return f"https://flagcdn.com/w320/{codigo_iso2.lower()}.png"


def build_google_maps_image_url(latitude: float | None, longitude: float | None) -> str | None:
    if latitude is None or longitude is None or not settings.google_maps_api_key:
        return None
    return (
        "https://maps.googleapis.com/maps/api/staticmap"
        f"?center={latitude},{longitude}&zoom=10&size=800x400"
        f"&markers=color:red|{latitude},{longitude}&key={settings.google_maps_api_key}"
    )


async def get_weather_by_city_name(city_name: str) -> tuple[str | None, float | None]:
    if not settings.openweather_api_key:
        return None, None

    url = (
        "https://api.openweathermap.org/data/2.5/weather"
        f"?q={quote_plus(city_name)}&appid={settings.openweather_api_key}&units=metric&lang=pt_br"
    )

    async with httpx.AsyncClient(timeout=8.0) as client:
        response = await client.get(url)
        if response.status_code != 200:
            return None, None
        payload = response.json()
        weather_desc = None
        if payload.get("weather") and len(payload["weather"]) > 0:
            weather_desc = payload["weather"][0].get("description")
        weather_temp = payload.get("main", {}).get("temp")
        return weather_desc, weather_temp
