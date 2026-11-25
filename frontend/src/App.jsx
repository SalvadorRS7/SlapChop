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
  const [selectedRecipeId, setSelectedRecipeId] = useState('demo-test');

  const handleNavigate = (view) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTryInEditor = (snippetCode, snippetInput = '') => {
    setCode(snippetCode);
    setStdin(snippetInput);
    setSelectedRecipeId('personalizado');
    setActiveView('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFDF9] text-[#1E1B18]">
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
            selectedRecipeId={selectedRecipeId}
            setSelectedRecipeId={setSelectedRecipeId}
          />
        )}
      </main>

      <footer className="border-t border-[#EFE6DD] bg-white py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-[#756A60] sm:flex-row sm:px-6 lg:px-8">
          <p>
            <strong className="font-display text-sm text-[#1E1B18]">SlapChop</strong> (
            <code className="font-mono font-semibold text-[#E85D3F]">.coci</code>) — Hecho para
            aprender compiladores cocinando
          </p>
          <p>Intérprete real en Java + ANTLR4 • Inicio, Tutorial y Editor</p>
        </div>
      </footer>
    </div>
  );
}
