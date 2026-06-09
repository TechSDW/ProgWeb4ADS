import { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { FallingStars } from '../components/FallingStars';
import { CidadeModal } from '../components/CidadeModal';
import { ItemDetailModal } from '../components/ItemDetailModal';
import { DetailButton } from '../components/DetailButton';
import { Cidade, listCidades, searchCidades } from '../services/api';
import { usePageTitle } from '../hooks/usePageTitle';

export function Cidades() {
  usePageTitle('Cidades');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [cidades, setCidades] = useState<Cidade[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [modalConfig, setModalConfig] = useState<{
    isOpen: boolean;
    mode: 'create' | 'update' | 'delete';
    selectedId?: string;
  }>({ isOpen: false, mode: 'create' });
  const [detailItem, setDetailItem] = useState<Cidade | null>(null);

  const itemsPerPage = 5;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));

  const loadCidades = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = searchTerm.trim()
        ? await searchCidades(searchTerm.trim(), currentPage, itemsPerPage)
        : await listCidades(currentPage, itemsPerPage);

      setCidades(response.items);
      setTotalItems(response.total);
    } catch (loadError) {
      setError('Não foi possível carregar as cidades.');
      setCidades([]);
      setTotalItems(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCidades();
  }, [currentPage, searchTerm]);

  const handleCreate = () => {
    setModalConfig({ isOpen: true, mode: 'create' });
  };

  const handleUpdate = (id: string) => {
    setModalConfig({ isOpen: true, mode: 'update', selectedId: id });
  };

  const handleDelete = (id: string) => {
    setModalConfig({ isOpen: true, mode: 'delete', selectedId: id });
  };

  return (
    <div className="app-page">
      <div className="app-page-background">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1777047023579-5007a6d402bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxFYXJ0aCUyMGZyb20lMjBzcGFjZSUyMHBsYW5ldCUyMGJsdWV8ZW58MXx8fHwxNzc4NjA5NDkzfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Earth from space"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/70 via-blue-900/60 to-black/90"></div>
      </div>

      <FallingStars />
      <Navbar />

      <div className="relative z-10 flex-1 overflow-y-auto px-6 py-8 cidades-scrollbar">
        <div className="max-w-6xl mx-auto page-content-enter">
          <h1 className="text-4xl mb-8 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Cidades
          </h1>

          <div className="flex gap-4 mb-6">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="flex-1 px-4 py-3 bg-black/40 border border-purple-500/40 rounded-lg text-white placeholder-blue-300/50 focus:outline-none focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/20 transition-all"
              placeholder="Buscar cidade..."
            />
            <button
              onClick={handleCreate}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white rounded-lg transition-all duration-300 hover:shadow-lg flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Criar</span>
            </button>
          </div>

          <div className="space-y-4 mb-6">
            {loading && <p className="text-blue-100">Carregando cidades...</p>}
            {error && <p className="text-red-200">{error}</p>}
            {!loading && !error && cidades.length === 0 && (
              <p className="text-blue-100">Nenhuma cidade encontrada.</p>
            )}
            {cidades.map((cidade) => (
              <div
                key={cidade.id}
                className="backdrop-blur-md bg-gradient-to-br from-purple-900/40 to-blue-900/30 border border-purple-500/30 rounded-xl p-6 hover:border-purple-400/50 transition-all duration-300"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl mb-2 text-blue-100">{cidade.nome}</h3>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
                      <p className="text-blue-200/70"><span className="text-purple-300">População:</span> {cidade.populacao || '-'}</p>
                      <p className="text-blue-200/70"><span className="text-purple-300">País:</span> {cidade.pais?.nome || '-'}</p>
                      <p className="text-blue-200/70"><span className="text-purple-300">Latitude:</span> {cidade.latitude ?? '-'}</p>
                      <p className="text-blue-200/70"><span className="text-purple-300">Longitude:</span> {cidade.longitude ?? '-'}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <DetailButton onClick={() => setDetailItem(cidade)} />
                    <button
                      onClick={() => handleUpdate(cidade.id)}
                      className="p-2 bg-blue-600/40 hover:bg-blue-600/60 text-blue-100 rounded-lg transition-all duration-200"
                      aria-label="Atualizar cidade"
                      title="Atualizar"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4h2m-1 0v4m-6 9l9-9 3 3-9 9H6v-3z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDelete(cidade.id)}
                      className="p-2 bg-red-600/40 hover:bg-red-600/60 text-red-100 rounded-lg transition-all duration-200"
                      aria-label="Deletar cidade"
                      title="Deletar"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 7h12m-9 0V5h6v2m-7 4v6m4-6v6m5-10-1 12a2 2 0 01-2 2H10a2 2 0 01-2-2L7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {!loading && totalPages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-purple-600/40 hover:bg-purple-600/60 text-blue-100 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Anterior
              </button>
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                    currentPage === i + 1
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                      : 'bg-purple-600/40 hover:bg-purple-600/60 text-blue-100'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-purple-600/40 hover:bg-purple-600/60 text-blue-100 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Próxima
              </button>
            </div>
          )}
        </div>
      </div>

      <ItemDetailModal
        isOpen={detailItem !== null}
        onClose={() => setDetailItem(null)}
        entityType="cidade"
        item={detailItem}
      />

      <CidadeModal
        isOpen={modalConfig.isOpen}
        onClose={() => setModalConfig({ ...modalConfig, isOpen: false })}
        mode={modalConfig.mode}
        selectedId={modalConfig.selectedId}
        onSuccess={() => {
          setModalConfig({ ...modalConfig, isOpen: false });
          loadCidades();
        }}
      />
    </div>
  );
}
