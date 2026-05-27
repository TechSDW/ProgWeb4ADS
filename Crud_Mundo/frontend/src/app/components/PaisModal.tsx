import { useState, useEffect } from 'react';
import { AutocompleteSelect } from './AutocompleteSelect';
import { createPais, deletePais, listContinentes, listPaises, updatePais } from '../services/api';

interface PaisModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'create' | 'update' | 'delete';
  selectedId?: string;
  onSuccess: () => void;
}

export function PaisModal({ isOpen, onClose, mode, selectedId: initialSelectedId, onSuccess }: PaisModalProps) {
  const [selectedId, setSelectedId] = useState('');
  const [nome, setNome] = useState('');
  const [populacao, setPopulacao] = useState('');
  const [idioma, setIdioma] = useState('');
  const [moeda, setMoeda] = useState('');
  const [continente, setContinente] = useState('');
  const [codigoIso2, setCodigoIso2] = useState('');
  const [paises, setPaises] = useState<{ id: string; nome: string; populacao?: string | null; idioma?: string | null; moeda?: string | null; codigoIso2?: string | null; continenteId: string }[]>([]);
  const [continentes, setContinentes] = useState<{ id: string; nome: string }[]>([]);
  const [submitting, setSubmitting] = useState(false);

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
    if (initialSelectedId) {
      setSelectedId(initialSelectedId);
    }
  }, [initialSelectedId, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const load = async () => {
      const [paisesResponse, continentesResponse] = await Promise.all([
        listPaises(1, 100),
        listContinentes(1, 100),
      ]);
      setPaises(paisesResponse.items);
      setContinentes(continentesResponse.items.map((item) => ({ id: item.id, nome: item.nome })));
    };
    load();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setSelectedId('');
      setNome('');
      setPopulacao('');
      setIdioma('');
      setMoeda('');
      setContinente('');
      setCodigoIso2('');
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const selectedContinenteId = continentes.find((item) => item.id === continente || item.nome === continente)?.id || '';
      if (mode === 'create') {
        await createPais({
          nome,
          populacao,
          idioma,
          moeda,
          codigo_iso2: codigoIso2,
          continente_id: selectedContinenteId,
        });
      } else if (mode === 'update' && selectedId) {
        await updatePais(selectedId, {
          nome,
          populacao,
          idioma,
          moeda,
          codigo_iso2: codigoIso2,
          continente_id: selectedContinenteId,
        });
      } else if (mode === 'delete' && selectedId) {
        await deletePais(selectedId);
      }
      onSuccess();
    } finally {
      setSubmitting(false);
    }
  };

  const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelectedId(value);
    const current = paises.find((item) => item.id === value);
    setNome(current?.nome || '');
    setPopulacao(current?.populacao || '');
    setIdioma(current?.idioma || '');
    setMoeda(current?.moeda || '');
    setCodigoIso2(current?.codigoIso2 || '');
    const currentContinenteName = continentes.find((item) => item.id === current?.continenteId)?.nome || '';
    setContinente(currentContinenteName);
  };

  if (!isOpen) return null;

  const getTitle = () => {
    switch (mode) {
      case 'create': return 'Criar País';
      case 'update': return 'Atualizar País';
      case 'delete': return 'Deletar País';
    }
  };

  const getButtonText = () => {
    switch (mode) {
      case 'create': return 'Criar';
      case 'update': return 'Atualizar';
      case 'delete': return 'Deletar';
    }
  };

  const getButtonColor = () => {
    switch (mode) {
      case 'create': return 'from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500';
      case 'update': return 'from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500';
      case 'delete': return 'from-red-600 to-purple-600 hover:from-red-500 hover:to-purple-500';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose}></div>

      <div className="relative w-full max-w-2xl backdrop-blur-xl bg-gradient-to-br from-purple-900/80 to-blue-900/70 border border-purple-500/40 rounded-2xl p-8 shadow-2xl animate-in fade-in zoom-in duration-300 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-black/30 hover:bg-purple-600/40 transition-all duration-200"
        >
          <svg className="w-5 h-5 text-blue-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h2 className="text-3xl mb-6 bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
          {getTitle()}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {(mode === 'update' || mode === 'delete') && (
            <div>
              <label htmlFor="select" className="block text-sm mb-3 text-blue-100">
                Selecione o País
              </label>
              <div className="relative">
                <select
                  id="select"
                  value={selectedId}
                  onChange={handleSelect}
                  className="w-full px-4 py-4 bg-black/40 border border-purple-500/40 rounded-lg text-white focus:outline-none focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/20 transition-all appearance-none cursor-pointer"
                  required
                >
                  <option value="">Selecione um país</option>
                  {paises.map((pais) => (
                    <option key={pais.id} value={pais.id}>{pais.nome}</option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          )}

          {mode !== 'delete' && (
            <>
              <div>
                <label htmlFor="nome" className="block text-sm mb-3 text-blue-100">
                  Nome
                </label>
                <input
                  type="text"
                  id="nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="w-full px-4 py-4 bg-black/40 border border-purple-500/40 rounded-lg text-white placeholder-blue-300/50 focus:outline-none focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/20 transition-all"
                  placeholder="Ex: Brasil"
                  required
                />
              </div>

              <div>
                <label htmlFor="populacao" className="block text-sm mb-3 text-blue-100">
                  População
                </label>
                <input
                  type="text"
                  id="populacao"
                  value={populacao}
                  onChange={(e) => setPopulacao(e.target.value)}
                  className="w-full px-4 py-4 bg-black/40 border border-purple-500/40 rounded-lg text-white placeholder-blue-300/50 focus:outline-none focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/20 transition-all"
                  placeholder="Ex: 214 milhões"
                  required
                />
              </div>

              <div>
                <label htmlFor="idioma" className="block text-sm mb-3 text-blue-100">
                  Idioma Falado
                </label>
                <input
                  type="text"
                  id="idioma"
                  value={idioma}
                  onChange={(e) => setIdioma(e.target.value)}
                  className="w-full px-4 py-4 bg-black/40 border border-purple-500/40 rounded-lg text-white placeholder-blue-300/50 focus:outline-none focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/20 transition-all"
                  placeholder="Ex: Português"
                  required
                />
              </div>

              <div>
                <label htmlFor="moeda" className="block text-sm mb-3 text-blue-100">
                  Moeda
                </label>
                <input
                  type="text"
                  id="moeda"
                  value={moeda}
                  onChange={(e) => setMoeda(e.target.value)}
                  className="w-full px-4 py-4 bg-black/40 border border-purple-500/40 rounded-lg text-white placeholder-blue-300/50 focus:outline-none focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/20 transition-all"
                  placeholder="Ex: Real (BRL)"
                  required
                />
              </div>

              <div>
                <label htmlFor="iso2" className="block text-sm mb-3 text-blue-100">
                  Código ISO2
                </label>
                <input
                  type="text"
                  id="iso2"
                  value={codigoIso2}
                  onChange={(e) => setCodigoIso2(e.target.value)}
                  className="w-full px-4 py-4 bg-black/40 border border-purple-500/40 rounded-lg text-white placeholder-blue-300/50 focus:outline-none focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/20 transition-all"
                  placeholder="Ex: BR"
                  maxLength={2}
                />
              </div>

              <AutocompleteSelect
                id="continente"
                label="Continente"
                value={continente}
                onChange={setContinente}
                options={continentes.map((item) => item.nome)}
                placeholder="Digite para buscar continente..."
                required
              />
            </>
          )}

          {mode === 'delete' && selectedId && (
            <div className="p-4 bg-red-900/20 border border-red-500/30 rounded-lg">
              <p className="text-red-200 text-sm">
                <span className="block mb-1">⚠️ Atenção!</span>
                Você está prestes a deletar o país <span className="font-semibold">{nome || selectedId}</span>. Esta ação não pode ser desfeita.
              </p>
            </div>
          )}

          <div className="flex gap-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-4 bg-black/40 border border-purple-500/40 text-blue-100 rounded-lg hover:bg-purple-900/30 transition-all duration-300"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={submitting || (mode !== 'create' && !selectedId)}
              className={`flex-1 py-4 bg-gradient-to-r ${getButtonColor()} text-white rounded-lg transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {submitting ? 'Salvando...' : getButtonText()}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
