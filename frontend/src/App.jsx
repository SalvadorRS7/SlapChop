import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import HomeView from './components/HomeView.jsx';
import TutorialView from './components/TutorialView.jsx';
import EditorView from './components/EditorView.jsx';

export default function App() {
  const [activeView, setActiveView] = useState('home');
  const [externalSnippet, setExternalSnippet] = useState(null);

  const handleNavigate = (view) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTryInEditor = (code, input = '') => {
    setExternalSnippet({ code, input, version: Date.now() });
    setActiveView('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="lab-grid flex min-h-screen flex-col text-[#F4F3EF]">
      <Navbar activeView={activeView} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activeView === 'home' && (
          <HomeView onNavigate={handleNavigate} onTryInEditor={handleTryInEditor} />
        )}
        {activeView === 'tutorial' && <TutorialView onTryInEditor={handleTryInEditor} />}
        {activeView === 'editor' && <EditorView externalSnippet={externalSnippet} />}
      </main>

      {activeView !== 'editor' && (
        <footer className="border-t border-[#232730] bg-[#0B0C0E] py-5">
          <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-2 px-4 font-mono text-xs text-[#6B7280] sm:flex-row sm:px-6">
            <p>
              <span className="font-bold text-[#F4F3EF]">SLAPCHOP</span> (
              <span className="text-[#FF551A]">.coci</span>) — Laboratorio Industrial de
              Compilación • ANTLR4 + Java
            </p>
            <p>Inicio • Documentación Interactiva • IDE Completo</p>
          </div>
        </footer>
      )}
    </div>
  );
}
