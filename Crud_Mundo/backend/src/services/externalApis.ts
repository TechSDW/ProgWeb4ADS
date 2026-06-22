import { config } from "../config";

export function normalizeIso2(codigoIso2: string | null | undefined): string | null {
  if (!codigoIso2) {
    return null;
  }

  const cleaned = codigoIso2.trim();
  if (cleaned.length !== 2 || !/^[a-zA-Z]{2}$/.test(cleaned)) {
    return null;
  }

  return cleaned.toUpperCase();
}

export function buildFlagUrl(codigoIso2: string | null | undefined): string | null {
  const iso2 = normalizeIso2(codigoIso2);
  if (!iso2) {
    return null;
  }

  return `https://flagcdn.com/w320/${iso2.toLowerCase()}.png`;
}

export function buildStaticMapImageUrl(latitude: number | null | undefined, longitude: number | null | undefined): string | null {
  if (latitude == null || longitude == null) {
    return null;
  }

  return `https://staticmap.openstreetmap.de/staticmap.php?center=${latitude},${longitude}&zoom=10&size=800x400&markers=${latitude},${longitude},red-pushpin`;
}

async function fetchJson(url: string): Promise<any | null> {
  const response = await fetch(url, { method: "GET" });
  if (!response.ok) {
    return null;
  }

  return response.json();
}

export async function getCountryDataByIso2(alpha2: string | undefined | null): Promise<Record<string, any> | null> {
  if (!alpha2) {
    return null;
  }

  const cleaned = alpha2.trim();
  if (!cleaned) {
    return null;
  }

  const url = cleaned.length === 2 && /^[a-zA-Z]{2}$/.test(cleaned)
    ? `https://restcountries.com/v3.1/alpha/${encodeURIComponent(cleaned.toUpperCase())}`
    : `https://restcountries.com/v3.1/name/${encodeURIComponent(cleaned)}?fullText=true`;

  const payload = await fetchJson(url);
  if (Array.isArray(payload) && payload.length > 0) {
    return payload[0];
  }

  return null;
}

export async function getWeatherByCityName(cityName: string, countryIso2: string | null | undefined): Promise<Record<string, any> | null> {
  if (!config.openWeatherApiKey) {
    return null;
  }

  let query = cityName;
  if (countryIso2) {
    query = `${cityName},${countryIso2}`;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(query)}&appid=${encodeURIComponent(config.openWeatherApiKey)}&units=metric&lang=pt_br`;
  const payload = await fetchJson(url);
  if (!payload) {
    return null;
  }

  const result: Record<string, any> = {};
  if (Array.isArray(payload.weather) && payload.weather.length > 0) {
    const first = payload.weather[0];
    result.description = first.description;
    result.icon = first.icon;
  }

  result.temp = payload.main?.temp;
  result.feels_like = payload.main?.feels_like;
  result.humidity = payload.main?.humidity;
  result.wind_speed = payload.wind?.speed;
  result.raw = payload;

  return result;
}
