import React, { useEffect } from 'react';
import { UnderwaterBackground } from './components/UnderwaterBackground';
import { Persona3Menu } from './components/Persona3Menu';
import { SakugaToastHost } from './components/SakugaControls';

export function App() {
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('portfolio_theme', 'dark');

    // Align Sakuga VFX canvas burst/cloud/lettering palette with Persona 3 Reload
    if (window.SakugaFX?.P) {
      Object.assign(window.SakugaFX.P, {
        fill: '#E0F7FF',
        shade: '#0066FF',
        line: '#00D2FF',
        accent: '#FF1E44',
        ink: '#050814',
        sfx: ['#FFE600', '#050814'],
      });
    }
  }, []);

  return (
    <div
      className="portfolio-app persona3-theme-container"
      style={{
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
        overflowX: 'hidden',
        background: '#040b22',
      }}
    >
      {/* Animated Persona 3 Underwater Caustic & Light Ray Background */}
      <UnderwaterBackground />

      {/* Main Persona 3 Reload Interactive Game Menu */}
      <Persona3Menu />

      {/* Global Sakuga VFX Toast Notification Host */}
      <SakugaToastHost />
    </div>
  );
}

export default App;

