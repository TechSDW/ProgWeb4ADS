import { useEffect, useState } from 'react';
import { ItemDetailModal } from './ItemDetailModal';
import { searchByEntity } from '../services/api';
import type { Cidade, Continente, EntityType, Pais } from '../services/api';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  searchTerm: string;
  searchType: EntityType;
}

type SearchResult = Continente | Pais | Cidade;

export function SearchModal({ isOpen, onClose, searchTerm, searchType }: SearchModalProps) {
  const [items, setItems] = useState<SearchResult[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<SearchResult | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (detailOpen) {
          setDetailOpen(false);
          setSelectedItem(null);
        } else {
          onClose();
        }
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose, detailOpen]);

  useEffect(() => {
    if (!isOpen) {
      setSelectedItem(null);
      setDetailOpen(false);
      return;
    }
    if (!searchTerm.trim()) return;

    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await searchByEntity(searchType, searchTerm.trim(), 1, 10);
        setItems(response.items);
        setTotal(response.total);

        if (response.items.length === 1) {
          setSelectedItem(response.items[0]);
          setDetailOpen(true);
        }
      } catch {
        setItems([]);
        setTotal(0);
        setError('Não foi possível carregar os resultados desta busca.');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [isOpen, searchTerm, searchType]);

  const openDetail = (item: SearchResult) => {
    setSelectedItem(item);
    setDetailOpen(true);
  };

  const closeDetail = () => {
    setDetailOpen(false);
    setSelectedItem(null);
  };

  if (!isOpen) return null;

  return (
    <>
      {!detailOpen && (
        <div className="fixed inset-0 z-[250] flex items-center justify-center px-6">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

          <div className="relative w-full max-w-2xl rounded-2xl border border-purple-500/40 bg-gradient-to-br from-purple-900/80 to-blue-900/70 p-8 shadow-2xl backdrop-blur-xl animate-in fade-in zoom-in duration-300">
            <button
              onClick={onClose}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/30 transition-all duration-200 hover:bg-purple-600/40"
            >
              <svg className="h-5 w-5 text-blue-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="mb-6">
              <div className="mb-3 inline-block rounded-full border border-purple-500/40 bg-purple-600/30 px-3 py-1 text-xs text-purple-200">
                {searchType.charAt(0).toUpperCase() + searchType.slice(1)}
              </div>
              <h2 className="mb-2 bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-3xl text-transparent">
                Resultados para &quot;{searchTerm}&quot;
              </h2>
              <p className="text-sm text-blue-200/70">Total encontrado: {total}</p>
            </div>

            {loading && <p className="text-blue-100">Carregando resultados...</p>}
            {error && <p className="text-red-200">{error}</p>}
            {!loading && !error && items.length === 0 && (
              <p className="text-blue-100">Nenhuma informação encontrada para esta busca.</p>
            )}

            {!loading && !error && items.length > 0 && (
              <div className="max-h-[45vh] space-y-3 overflow-y-auto pr-2">
                {items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openDetail(item)}
                    className="flex w-full items-center justify-between rounded-lg border border-purple-500/30 bg-black/20 p-4 text-left transition-all duration-200 hover:border-purple-400/50 hover:bg-purple-900/30"
                  >
                    <div>
                      <p className="text-lg text-blue-100">{item.nome}</p>
                      {'continente' in item && item.continente && (
                        <p className="text-sm text-blue-200/60">{item.continente.nome}</p>
                      )}
                      {'pais' in item && item.pais && (
                        <p className="text-sm text-blue-200/60">{item.pais.nome}</p>
                      )}
                    </div>
                    <svg className="h-5 w-5 flex-shrink-0 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                ))}
              </div>
            )}

            <button
              onClick={onClose}
              className="mt-8 w-full rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 py-3 text-white transition-all duration-300 hover:from-purple-500 hover:to-blue-500"
            >
              Fechar
            </button>
          </div>
        </div>
      )}

      <ItemDetailModal
        isOpen={detailOpen}
        onClose={closeDetail}
        entityType={searchType}
        item={selectedItem}
      />
    </>
  );
}
