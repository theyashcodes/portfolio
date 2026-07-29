import { useState, useEffect } from 'react';
import { Portfolio } from './components/Portfolio';
import { BasaltHero } from './components/BasaltHero';
import './App.css';

function App() {
  const [page, setPage] = useState<'portfolio' | 'basalt'>('portfolio');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#/basalt') {
        setPage('basalt');
        document.body.style.backgroundColor = '#07080a';
      } else {
        setPage('portfolio');
        document.body.style.backgroundColor = '#090909';
      }
    };

    // Synchronize on load
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToPage = (target: 'portfolio' | 'basalt') => {
    window.location.hash = target === 'basalt' ? '#/basalt' : '#/';
    setPage(target);
  };

  return (
    <div className="app-container">
      {page === 'basalt' ? (
        <BasaltHero onNavigateToPortfolio={() => navigateToPage('portfolio')} />
      ) : (
        <Portfolio />
      )}
    </div>
  );
}

export default App;
