import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Navbar } from '../../components/Navbar';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

export function PaisUpdate() {
  const [selectedId, setSelectedId] = useState('');
  const [nome, setNome] = useState('');
  const [continente, setContinente] = useState('');
  const navigate = useNavigate();

  const paises = ['Brasil', 'Argentina', 'Estados Unidos', 'Canadá', 'França', 'Alemanha', 'Japão', 'China'];
  const continentes = ['África', 'América do Norte', 'América do Sul', 'Antártida', 'Ásia', 'Europa', 'Oceania'];

  const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelectedId(value);
    setNome(value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Atualizando país:', selectedId, 'para', nome, 'em', continente);
    navigate('/home');
  };

  return (
    <div className="relative size-full overflow-hidden bg-black flex flex-col animate-in slide-in-from-bottom duration-700">
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1777047023579-5007a6d402bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxFYXJ0aCUyMGZyb20lMjBzcGFjZSUyMHBsYW5ldCUyMGJsdWV8ZW58MXx8fHwxNzc4NjA5NDkzfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Earth from space"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/70 via-blue-900/60 to-black/90"></div>
      </div>

      <div className="absolute inset-0">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: Math.random() * 0.7 + 0.3,
            }}
          ></div>
        ))}
      </div>

      <Navbar />

      <div className="relative z-10 flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-2xl">
          <div className="text-center mb-8">
            <h1 className="text-4xl mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Atualizar País
            </h1>
            <p className="text-blue-200/70">Edite as informações de um país existente</p>
          </div>

          <form onSubmit={handleSubmit} className="backdrop-blur-md bg-gradient-to-br from-purple-900/40 to-blue-900/30 border border-purple-500/30 rounded-2xl p-8 space-y-6">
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
                    <option key={pais} value={pais}>{pais}</option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {selectedId && (
              <>
                <div>
                  <label htmlFor="nome" className="block text-sm mb-3 text-blue-100">
                    Novo Nome
                  </label>
                  <input
                    type="text"
                    id="nome"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    className="w-full px-4 py-4 bg-black/40 border border-purple-500/40 rounded-lg text-white placeholder-blue-300/50 focus:outline-none focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/20 transition-all"
                    placeholder="Digite o novo nome"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="continente" className="block text-sm mb-3 text-blue-100">
                    Continente
                  </label>
                  <div className="relative">
                    <select
                      id="continente"
                      value={continente}
                      onChange={(e) => setContinente(e.target.value)}
                      className="w-full px-4 py-4 bg-black/40 border border-purple-500/40 rounded-lg text-white focus:outline-none focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/20 transition-all appearance-none cursor-pointer"
                      required
                    >
                      <option value="">Selecione um continente</option>
                      {continentes.map((cont) => (
                        <option key={cont} value={cont}>{cont}</option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </>
            )}

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => navigate('/home')}
                className="flex-1 py-4 bg-black/40 border border-purple-500/40 text-blue-100 rounded-lg hover:bg-purple-900/30 transition-all duration-300"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={!selectedId}
                className="flex-1 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-lg transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Atualizar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
