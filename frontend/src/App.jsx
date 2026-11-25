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
  const [selectedPresetId, setSelectedPresetId] = useState('demo-test');

  const handleNavigate = (view) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTryInEditor = (snippetCode, snippetInput = '') => {
    setCode(snippetCode);
    setStdin(snippetInput);
    setSelectedPresetId('personalizado');
    setActiveView('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F9FC] text-[#0A2540]">
      <Navbar activeView={activeView} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activeView === 'home' && (
          <HomeView onNavigate={handleNavigate} onTryInEditor={handleTryInEditor} />
        )}
        {activeView === 'tutorial' && <TutorialView onTryInEditor={handleTryInEditor} />}
        {activeView === 'editor' && (
          <EditorView
            code={code}
            setCode={setCode}
            stdin={stdin}
            setStdin={setStdin}
            selectedPresetId={selectedPresetId}
            setSelectedPresetId={setSelectedPresetId}
          />
        )}
      </main>

      <footer className="border-t border-[#E6EBF1] bg-[#F6F9FC] py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-[#425466] sm:flex-row sm:px-6">
          <p className="font-medium">
            SlapChop (<code className="font-mono text-[#0284C7]">.coci</code>) — Intérprete en
            Java + ANTLR4
          </p>
          <p className="font-mono text-[11px] text-[#64748B]">
            Inicio • Tutorial • Editor
          </p>
        </div>
      </footer>
    </div>
  );
}
