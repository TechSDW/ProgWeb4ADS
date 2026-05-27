import { useNavigate, useLocation } from 'react-router';

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="relative z-20 w-full bg-gradient-to-r from-purple-900/40 to-blue-900/40 backdrop-blur-md border-b border-purple-500/30">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button onClick={() => navigate('/home')} className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-2xl bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">MUNDO</span>
          </button>

          <div className="flex items-center space-x-1">
            <button
              onClick={() => navigate('/continentes')}
              className={`px-4 py-2 text-blue-100 hover:text-white hover:bg-purple-600/30 rounded-lg transition-all duration-200 ${
                isActive('/continentes') ? 'bg-purple-600/40 text-white' : ''
              }`}
            >
              Continentes
            </button>
            <button
              onClick={() => navigate('/paises')}
              className={`px-4 py-2 text-blue-100 hover:text-white hover:bg-purple-600/30 rounded-lg transition-all duration-200 ${
                isActive('/paises') ? 'bg-purple-600/40 text-white' : ''
              }`}
            >
              Países
            </button>
            <button
              onClick={() => navigate('/cidades')}
              className={`px-4 py-2 text-blue-100 hover:text-white hover:bg-purple-600/30 rounded-lg transition-all duration-200 ${
                isActive('/cidades') ? 'bg-purple-600/40 text-white' : ''
              }`}
            >
              Cidades
            </button>

            <button
              onClick={() => navigate('/')}
              className="ml-4 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white rounded-lg transition-all duration-200"
            >
              Sair
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
