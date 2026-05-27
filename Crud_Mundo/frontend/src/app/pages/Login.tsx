import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { FallingStars } from '../components/FallingStars';
import { usePageTitle } from '../hooks/usePageTitle';
import { login } from '../services/api';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  usePageTitle('Login');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      setError(null);
      const response = await login({ email, password });
      localStorage.setItem('auth_token', response.token);
      localStorage.setItem('auth_user', JSON.stringify(response.user));
      navigate('/home');
    } catch {
      setError('Email ou senha inválidos.');
    } finally {
      setIsLoading(false);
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

      {/* Login Form */}
      <div className="relative z-10 size-full flex items-center justify-center px-6 page-content-enter">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 mb-4 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mx-auto">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-4xl bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
              Bem-vindo ao MUNDO
            </h2>
            <p className="text-blue-200/70">Entre para explorar o planeta</p>
          </div>

          <form onSubmit={handleSubmit} className="backdrop-blur-md bg-gradient-to-br from-purple-900/40 to-blue-900/30 border border-purple-500/30 rounded-2xl p-8 space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm mb-2 text-blue-100">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-black/30 border border-purple-500/30 rounded-lg text-white placeholder-blue-300/50 focus:outline-none focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/20 transition-all"
                placeholder="seu@email.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm mb-2 text-blue-100">
                Senha
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-black/30 border border-purple-500/30 rounded-lg text-white placeholder-blue-300/50 focus:outline-none focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/20 transition-all password-input"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white rounded-lg transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/50 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isLoading ? 'Entrando...' : 'Entrar'}
            </button>

            {error && (
              <p className="text-sm text-red-300 text-center">{error}</p>
            )}

            <div className="text-center">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="text-sm text-blue-300/70 hover:text-blue-200 transition-colors"
              >
                Voltar ao início
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
