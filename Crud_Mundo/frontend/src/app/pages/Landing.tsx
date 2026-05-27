import { useNavigate } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { FallingStars } from '../components/FallingStars';
import { usePageTitle } from '../hooks/usePageTitle';

export function Landing() {
  const navigate = useNavigate();
  usePageTitle('Landing');

  return (
    <div className="app-page">
      {/* Earth Background */}
      <div className="app-page-background">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1777047023579-5007a6d402bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxFYXJ0aCUyMGZyb20lMjBzcGFjZSUyMHBsYW5ldCUyMGJsdWV8ZW58MXx8fHwxNzc4NjA5NDkzfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Earth from space"
          className="w-full h-full object-cover opacity-40"
        />
        {/* Galaxy gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/60 via-blue-900/50 to-black/80"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-purple-900/40"></div>
      </div>

      {/* Falling Stars effect */}
      <FallingStars />

      {/* Main content */}
      <div className="relative z-10 size-full flex flex-col items-center justify-center px-6 page-content-enter">
        {/* Title */}
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-7xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-blue-500 bg-clip-text text-transparent drop-shadow-2xl">
            MUNDO
          </h1>
          <p className="text-xl text-blue-200/90 tracking-widest">
            Explore Continentes, Países e Cidades
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
          <div className="group backdrop-blur-md bg-gradient-to-br from-purple-900/30 to-blue-900/20 border border-purple-500/30 rounded-2xl p-6 hover:border-purple-400/60 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20">
            <div className="w-12 h-12 mb-4 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl mb-2 text-blue-100">Continentes</h3>
            <p className="text-sm text-blue-200/70">Gerencie e explore os continentes do nosso planeta</p>
          </div>

          <div className="group backdrop-blur-md bg-gradient-to-br from-blue-900/30 to-purple-900/20 border border-blue-500/30 rounded-2xl p-6 hover:border-blue-400/60 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20">
            <div className="w-12 h-12 mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
              </svg>
            </div>
            <h3 className="text-xl mb-2 text-blue-100">Países</h3>
            <p className="text-sm text-blue-200/70">Descubra informações sobre países ao redor do mundo</p>
          </div>

          <div className="group backdrop-blur-md bg-gradient-to-br from-purple-900/30 to-blue-900/20 border border-purple-500/30 rounded-2xl p-6 hover:border-purple-400/60 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20">
            <div className="w-12 h-12 mb-4 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-xl mb-2 text-blue-100">Cidades</h3>
            <p className="text-sm text-blue-200/70">Explore cidades e seus dados geográficos detalhados</p>
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={() => navigate('/login')}
          className="mt-12 px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white rounded-full transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/50 border border-purple-400/30"
        >
          Começar Exploração
        </button>

        <div className="mt-4 text-center text-blue-300/50 text-sm">
          Sistema de Gerenciamento Geográfico
        </div>
      </div>
    </div>
  );
}
