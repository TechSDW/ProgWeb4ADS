import { useEffect, useState } from 'react';
import { searchByEntity } from '../services/api';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  searchTerm: string;
  searchType: 'continente' | 'pais' | 'cidade';
}

export function SearchModal({ isOpen, onClose, searchTerm, searchType }: SearchModalProps) {
  const [items, setItems] = useState<Record<string, unknown>[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !searchTerm.trim()) {
      return;
    }

    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await searchByEntity(searchType, searchTerm.trim(), 1, 5);
        setItems((response.items as unknown[]) as Record<string, unknown>[]);
        setTotal(response.total);
      } catch (loadError) {
        setItems([]);
        setTotal(0);
        setError('Não foi possível carregar os resultados desta busca.');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [isOpen, searchTerm, searchType]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center px-6">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose}></div>

      <div className="relative w-full max-w-2xl backdrop-blur-xl bg-gradient-to-br from-purple-900/80 to-blue-900/70 border border-purple-500/40 rounded-2xl p-8 shadow-2xl animate-in fade-in zoom-in duration-300">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-black/30 hover:bg-purple-600/40 transition-all duration-200"
        >
          <svg className="w-5 h-5 text-blue-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="mb-6">
          <div className="inline-block px-3 py-1 mb-3 bg-purple-600/30 border border-purple-500/40 rounded-full text-xs text-purple-200">
            {searchType.charAt(0).toUpperCase() + searchType.slice(1)}
          </div>
          <h2 className="text-3xl mb-2 bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
            Resultados para "{searchTerm}"
          </h2>
          <p className="text-sm text-blue-200/70">Total encontrado: {total}</p>
        </div>

        {loading && <p className="text-blue-100">Carregando resultados...</p>}
        {error && <p className="text-red-200">{error}</p>}
        {!loading && !error && items.length === 0 && (
          <p className="text-blue-100">Nenhuma informação encontrada para esta busca.</p>
        )}

        {!loading && !error && items.length > 0 && (
          <div className="space-y-4 max-h-[45vh] overflow-y-auto pr-2">
            {items.map((item, index) => (
              <div key={String(item.id ?? index)} className="rounded-lg border border-purple-500/30 bg-black/20 p-4">
                {Object.entries(item).map(([key, value]) => {
                  if (value === null || value === undefined) return null;
                  if (typeof value === 'object') {
                    const nestedName = (value as Record<string, unknown>).nome;
                    return (
                      <div key={key} className="mb-1">
                        <span className="text-sm text-purple-300 capitalize">{key}:</span>
                        <p className="text-blue-100">{String(nestedName ?? '-')}</p>
                      </div>
                    );
                  }
                  return (
                    <div key={key} className="mb-1">
                      <span className="text-sm text-purple-300 capitalize">{key.replace('_', ' ')}:</span>
                      <p className="text-blue-100">{String(value)}</p>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        <button
          onClick={onClose}
          className="mt-8 w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white rounded-lg transition-all duration-300"
        >
          Fechar
        </button>
      </div>
    </div>
  );
}
