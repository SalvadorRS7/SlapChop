import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import HomeView from './components/HomeView.jsx';
import TutorialView from './components/TutorialView.jsx';
import EditorView from './components/EditorView.jsx';
import { DEMO_TEST_COCI } from './data/slapchopData.js';

export default function App() {
  const [activeView, setActiveView] = useState('home');
  const [code, setCode] = useState(DEMO_TEST_COCI);
  const [stdin, setStdin] = useState('');

  const handleNavigate = (view) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTryInEditor = (snippetCode, snippetInput = '') => {
    setCode(snippetCode);
    setStdin(snippetInput);
    setActiveView('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetDemo = () => {
    setCode(DEMO_TEST_COCI);
    setStdin('');
  };

  return (
    <div className="workshop-bg flex min-h-screen flex-col text-[#1C1815]">
      <Navbar activeView={activeView} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activeView === 'home' && (
          <HomeView onNavigate={handleNavigate} onTryInEditor={handleTryInEditor} />
        )}
        {activeView === 'tutorial' && (
          <TutorialView onNavigate={handleNavigate} onTryInEditor={handleTryInEditor} />
        )}
        {activeView === 'editor' && (
          <EditorView
            code={code}
            setCode={setCode}
            stdin={stdin}
            setStdin={setStdin}
            onResetDemo={handleResetDemo}
          />
        )}
      </main>

      <footer className="border-t border-[#E3D8C8] bg-[#FCF8F2] py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-[#5E5249] sm:flex-row sm:px-6 lg:px-8">
          <p>
            <strong className="font-display text-sm text-[#1C1815]">SlapChop</strong> (
            <code className="font-mono font-semibold text-[#C2410C]">.coci</code>) — Taller
            Culinario de Código • Intérprete ANTLR4 + Java
          </p>
          <p>Alcance Semana 1 • Inicio, Recetario de Sintaxis y Estación de Preparación</p>
        </div>
      </footer>
    </div>
  );
}
