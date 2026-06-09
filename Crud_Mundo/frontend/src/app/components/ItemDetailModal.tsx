import { useEffect } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { Cidade, Continente, EntityType, Pais } from '../services/api';

type DetailItem = Continente | Pais | Cidade;

interface ItemDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  entityType: EntityType;
  item: DetailItem | null;
}

function isPais(item: DetailItem): item is Pais {
  return 'continenteId' in item && !('paisId' in item);
}

function isCidade(item: DetailItem): item is Cidade {
  return 'paisId' in item;
}

function getSubtitle(entityType: EntityType, item: DetailItem): string | null {
  if (entityType === 'continente') return 'Continente';
  if (entityType === 'pais' && isPais(item)) return item.continente?.nome ?? null;
  if (entityType === 'cidade' && isCidade(item)) {
    const pais = item.pais?.nome;
    const continente = item.pais?.continente?.nome;
    if (pais && continente) return `${pais} · ${continente}`;
    return pais ?? continente ?? null;
  }
  return null;
}

function getFlagUrl(entityType: EntityType, item: DetailItem): string | null {
  if (entityType === 'pais' && isPais(item)) return item.flagUrl ?? null;
  if (entityType === 'cidade' && isCidade(item)) return item.pais?.flagUrl ?? null;
  return null;
}

function InfoRow({ label, value }: { label: string; value: string | number | null | undefined }) {
  if (value === null || value === undefined || value === '') return null;
  return (
    <div className="flex items-start gap-2">
      <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-gradient-to-r from-purple-400 to-blue-400" />
      <div>
        <span className="text-sm text-purple-300">{label}</span>
        <p className="text-blue-100">{value}</p>
      </div>
    </div>
  );
}

function mapWeatherEmoji(desc: string | undefined | null) {
  if (!desc) return '';
  const d = desc.toLowerCase();
  if (d.includes('nublado') || d.includes('cloud') || d.includes('nuvem')) return '☁️';
  if (d.includes('chuva') || d.includes('rain')) return '🌧️';
  if (d.includes('trovo') || d.includes('thunder')) return '⛈️';
  if (d.includes('neve') || d.includes('snow')) return '🌨️';
  if (d.includes('cea') || d.includes('fog') || d.includes('neblina')) return '🌫️';
  if (d.includes('ensolarado') || d.includes('sun') || d.includes('claro')) return '☀️';
  return '🌤️';
}

export function ItemDetailModal({ isOpen, onClose, entityType, item }: ItemDetailModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen || !item) return null;

  const flagUrl = getFlagUrl(entityType, item);
  const subtitle = getSubtitle(entityType, item);
  const entityLabel = entityType.charAt(0).toUpperCase() + entityType.slice(1);

  const openStreetMapUrl =
    isCidade(item) && item.latitude != null && item.longitude != null
      ? `https://www.openstreetmap.org/?mlat=${item.latitude}&mlon=${item.longitude}#map=10/${item.latitude}/${item.longitude}`
      : `https://www.openstreetmap.org/search?query=${encodeURIComponent(item.nome)}`;

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center px-4 py-6">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-purple-500/40 bg-gradient-to-br from-purple-900/90 to-blue-900/80 shadow-2xl backdrop-blur-xl animate-in fade-in zoom-in duration-300">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/30 transition-all duration-200 hover:bg-purple-600/40"
          aria-label="Fechar"
        >
          <svg className="h-5 w-5 text-blue-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header: flag + name */}
        <div className="border-b border-purple-500/30 p-6 pr-16">
          <div className="flex items-center gap-5">
            <div className="flex h-24 w-36 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl border border-purple-500/40 bg-black/30">
              {flagUrl ? (
                <ImageWithFallback
                  src={flagUrl}
                  alt={`Bandeira de ${item.nome}`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <svg className="h-12 w-12 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <span className="mb-2 inline-block rounded-full border border-purple-500/40 bg-purple-600/30 px-3 py-1 text-xs text-purple-200">
                {entityLabel}
              </span>
              <h2 className="truncate bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-3xl text-transparent">
                {item.nome}
              </h2>
              {subtitle && <p className="mt-1 text-blue-200/70">{subtitle}</p>}
            </div>
          </div>
        </div>

        {/* Body: info + map */}
        <div className="overflow-y-auto p-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3 rounded-xl border border-purple-500/30 bg-black/20 p-5">
              <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-purple-300">
                Informações
              </h3>

              {entityType === 'continente' && (
                <InfoRow label="Descrição" value={(item as Continente).descricao ?? 'Sem descrição cadastrada'} />
              )}

              {entityType === 'pais' && isPais(item) && (
                <>
                  <InfoRow label="População" value={item.populacao} />
                  <InfoRow label="Idioma" value={item.idioma} />
                  <InfoRow label="Moeda" value={item.moeda} />
                </>
              )}

              {entityType === 'cidade' && isCidade(item) && (
                <>
                  <InfoRow label="População" value={item.populacao} />
                  <InfoRow label="País" value={item.pais?.nome} />
                  <InfoRow label="Continente" value={item.pais?.continente?.nome} />
                  <InfoRow label="Latitude" value={item.latitude} />
                  <InfoRow label="Longitude" value={item.longitude} />
                  {item.weather && (
                    (() => {
                      let weatherObj: any = null;
                      try {
                        weatherObj = typeof item.weather === 'string' ? JSON.parse(item.weather) : item.weather;
                      } catch (e) {
                        // fallback: keep as string
                        weatherObj = { description: item.weather, temp: item.weatherTemp };
                      }

                      return (
                        <>
                          <InfoRow
                            label="Condição"
                            value={`${mapWeatherEmoji(weatherObj.description)} ${weatherObj.description ?? '—'}`}
                          />
                          <InfoRow
                            label="Temperatura"
                            value={weatherObj.temp != null ? `${Number(weatherObj.temp).toFixed(1)}°C` : '—'}
                          />
                          <InfoRow
                            label="Sensação"
                            value={weatherObj.feels_like != null ? `${Number(weatherObj.feels_like).toFixed(1)}°C` : '—'}
                          />
                          <InfoRow label="Humidade" value={weatherObj.humidity != null ? `${weatherObj.humidity}%` : '—'} />
                          <InfoRow label="Vento" value={weatherObj.wind_speed != null ? `${weatherObj.wind_speed} m/s` : '—'} />
                        </>
                      );
                    })()
                  )}
                </>
              )}
            </div>

            <div className="flex min-h-[220px] flex-col rounded-xl border border-purple-500/30 bg-black/20 p-5">
              <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-purple-300">
                Mapa
              </h3>
              {entityType === 'cidade' && isCidade(item) && item.mapImageUrl ? (
                <a
                  href={openStreetMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Abrir no OpenStreetMap"
                  className="flex-1 overflow-hidden rounded-lg transition hover:opacity-90"
                >
                  <ImageWithFallback
                    src={item.mapImageUrl}
                    alt={`Mapa de ${item.nome}`}
                    className="h-full min-h-[180px] w-full flex-1 rounded-lg object-cover"
                  />
                </a>
              ) : entityType === 'cidade' && isCidade(item) && item.latitude != null && item.longitude != null ? (
                <a
                  href={openStreetMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Abrir no OpenStreetMap"
                  className="flex flex-1 flex-col items-center justify-center rounded-lg border border-dashed border-purple-500/30 bg-black/20 p-4 text-center transition hover:border-blue-300"
                >
                  <svg className="mb-3 h-10 w-10 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p className="text-sm text-blue-200/70">
                    {item.latitude}, {item.longitude}
                  </p>
                  <p className="mt-1 text-xs text-blue-300/50">Abrir no OpenStreetMap</p>
                </a>
              ) : entityType === 'pais' ? (
                <a
                  href={openStreetMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Buscar no OpenStreetMap"
                  className="flex flex-1 flex-col items-center justify-center rounded-lg border border-dashed border-purple-500/30 bg-black/20 p-4 text-center transition hover:border-blue-300"
                >
                  <svg className="mb-3 h-10 w-10 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7h18M3 12h18M3 17h18" />
                  </svg>
                  <p className="text-sm text-blue-200/70">Buscar {item.nome} no OpenStreetMap</p>
                </a>
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-dashed border-purple-500/30 bg-black/20 p-4 text-center">
                  <svg className="mb-3 h-10 w-10 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  <p className="text-sm text-blue-200/70">Mapa não disponível para este item</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-purple-500/30 p-4">
          <button
            onClick={onClose}
            className="w-full rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 py-3 text-white transition-all duration-300 hover:from-purple-500 hover:to-blue-500"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
