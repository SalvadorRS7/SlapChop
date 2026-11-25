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
    <div className="flex min-h-screen flex-col bg-[#FAF7F2] text-[#1C1917]">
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

      <footer className="border-t border-[#E7DFD5] bg-[#FFFDF9] py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-[#6B625B] sm:flex-row sm:px-6 lg:px-8">
          <p>
            SlapChop (<code className="font-mono font-semibold text-[#D94826]">.coci</code>) —
            ANTLR4 + Java Interpreter Playground
          </p>
          <p>Week 1 Scope • Home, Tutorial &amp; Live Editor</p>
        </div>
      </footer>
    </div>
  );
}
