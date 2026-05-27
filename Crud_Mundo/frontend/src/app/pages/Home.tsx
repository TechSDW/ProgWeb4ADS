import { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { SearchModal } from '../components/SearchModal';
import { FallingStars } from '../components/FallingStars';
import { listCidades, listContinentes, listPaises } from '../services/api';
import { usePageTitle } from '../hooks/usePageTitle';

export function Home() {
  usePageTitle('Home');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState<'continente' | 'pais' | 'cidade'>('continente');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [counts, setCounts] = useState({ continentes: 0, paises: 0, cidades: 0 });
  const [countsLoading, setCountsLoading] = useState(true);

  useEffect(() => {
    const loadCounts = async () => {
      try {
        setCountsLoading(true);
        const [continentes, paises, cidades] = await Promise.all([
          listContinentes(1, 1),
          listPaises(1, 1),
          listCidades(1, 1),
        ]);
        setCounts({
          continentes: continentes.total,
          paises: paises.total,
          cidades: cidades.total,
        });
      } finally {
        setCountsLoading(false);
      }
    };

    loadCounts();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setIsModalOpen(true);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && searchTerm.trim()) {
      e.preventDefault();
      setIsModalOpen(true);
    }
  };

  return (
    <div className="app-page">
      {/* Earth Background */}
      <div className="app-page-background">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1777047023579-5007a6d402bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxFYXJ0aCUyMGZyb20lMjBzcGFjZSUyMHBsYW5ldCUyMGJsdWV8ZW58MXx8fHwxNzc4NjA5NDkzfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Earth from space"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/70 via-blue-900/60 to-black/90"></div>
      </div>

      {/* Falling Stars effect */}
      <FallingStars />

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-3xl page-content-enter">
          <div className="text-center mb-12">
            <h1 className="text-5xl mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-blue-500 bg-clip-text text-transparent">
              Buscar no Mundo
            </h1>
            <p className="text-blue-200/80">
              Pesquise por continentes, países ou cidades
            </p>
          </div>

          {/* Unified Search Bar */}
          <form onSubmit={handleSearch} className="mb-8 relative z-30">
            <div className="flex items-center backdrop-blur-md bg-gradient-to-br from-purple-900/40 to-blue-900/30 border border-purple-500/40 rounded-full p-2 hover:border-purple-400/60 transition-all duration-300 shadow-lg hover:shadow-purple-500/20">
              {/* Search Icon */}
              <div className="flex items-center justify-center w-12 h-12 text-purple-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>

              {/* Search Input */}
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1 px-4 py-3 bg-transparent text-white placeholder-blue-300/50 focus:outline-none"
                placeholder={`Pesquisar ${searchType}...`}
                required
              />

              {/* Separator */}
              <div className="w-px h-8 bg-purple-500/30 mx-2"></div>

              {/* Type Dropdown */}
              <div className="relative z-[200]">
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="pl-4 pr-10 py-3 bg-transparent text-white focus:outline-none cursor-pointer flex items-center space-x-2 hover:text-purple-300 transition-colors"
                >
                  <span className="capitalize">{searchType}</span>
                  <svg
                    className={`w-4 h-4 text-purple-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {isDropdownOpen && (
                  <div className="absolute top-full right-0 mt-2 w-40 bg-gradient-to-br from-purple-900/95 to-blue-900/95 backdrop-blur-md border border-purple-500/30 rounded-lg shadow-2xl overflow-hidden z-[300] animate-in fade-in slide-in-from-top-2 duration-200">
                    <button
                      type="button"
                      onClick={() => {
                        setSearchType('continente');
                        setIsDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-3 text-blue-100 hover:bg-purple-600/40 hover:text-white transition-all duration-200"
                    >
                      Continente
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchType('pais');
                        setIsDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-3 text-blue-100 hover:bg-purple-600/40 hover:text-white transition-all duration-200"
                    >
                      País
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchType('cidade');
                        setIsDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-3 text-blue-100 hover:bg-purple-600/40 hover:text-white transition-all duration-200"
                    >
                      Cidade
                    </button>
                  </div>
                )}
              </div>
            </div>
          </form>

          {/* Info Cards */}
          <div className="grid grid-cols-3 gap-4 relative z-10">
            <div className="backdrop-blur-md bg-gradient-to-br from-purple-900/20 to-blue-900/10 border border-purple-500/20 rounded-xl p-4 text-center hover:scale-105 transition-transform duration-300">
              <div className="text-3xl mb-1 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                {countsLoading ? '...' : counts.continentes}
              </div>
              <div className="text-sm text-blue-200/70">Continentes</div>
            </div>
            <div className="backdrop-blur-md bg-gradient-to-br from-blue-900/20 to-purple-900/10 border border-blue-500/20 rounded-xl p-4 text-center hover:scale-105 transition-transform duration-300">
              <div className="text-3xl mb-1 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                {countsLoading ? '...' : counts.paises}
              </div>
              <div className="text-sm text-blue-200/70">Países</div>
            </div>
            <div className="backdrop-blur-md bg-gradient-to-br from-purple-900/20 to-blue-900/10 border border-purple-500/20 rounded-xl p-4 text-center hover:scale-105 transition-transform duration-300">
              <div className="text-3xl mb-1 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                {countsLoading ? '...' : counts.cidades}
              </div>
              <div className="text-sm text-blue-200/70">Cidades</div>
            </div>
          </div>
        </div>
      </div>

      {/* Search Modal */}
      <SearchModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        searchTerm={searchTerm}
        searchType={searchType}
      />
    </div>
  );
}
