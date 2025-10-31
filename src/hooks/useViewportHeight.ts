
import { useEffect } from 'react';

export function useViewportHeight() {
  useEffect(() => {
    const setVh = () => {
      // 1% of the viewport height
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);
    };

    setVh();
    window.addEventListener('resize', setVh);
    return () => window.removeEventListener('resize', setVh);
  }, []);
}
