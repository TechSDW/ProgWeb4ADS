import { createBrowserRouter } from 'react-router';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Home } from './pages/Home';
import { Continentes } from './pages/Continentes';
import { Paises } from './pages/Paises';
import { Cidades } from './pages/Cidades';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Landing,
  },
  {
    path: '/login',
    Component: Login,
  },
  {
    path: '/home',
    Component: Home,
  },
  {
    path: '/continentes',
    Component: Continentes,
  },
  {
    path: '/paises',
    Component: Paises,
  },
  {
    path: '/cidades',
    Component: Cidades,
  },
]);
