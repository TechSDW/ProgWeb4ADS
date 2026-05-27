import { useEffect } from 'react';

export function usePageTitle(pageName: string) {
  useEffect(() => {
    document.title = `CRUD Mundo - ${pageName}`;
  }, [pageName]);
}
