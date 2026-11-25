import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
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
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#F6F9FC] text-[#0A2540]">
        <Navbar
          activeView={activeView}
          onNavigate={handleNavigate}
          isFullWidthEditor={activeView === 'editor'}
        />

        <main className="flex-1">
          {activeView === 'home' && (
            <HomeView onNavigate={handleNavigate} onTryInEditor={handleTryInEditor} />
          )}
          {activeView === 'tutorial' && <TutorialView onTryInEditor={handleTryInEditor} />}
          {activeView === 'editor' && <EditorView externalSnippet={externalSnippet} />}
        </main>

        {activeView !== 'editor' && (
          <footer className="border-t border-[#E2E8F0] bg-[#F6F9FC] py-6">
            <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-2 px-6 text-xs text-[#425466] sm:flex-row lg:px-10">
              <p className="font-medium">
                SlapChop (<code className="font-mono text-[#0284C7]">.coci</code>) — Intérprete en
                Java + ANTLR4
              </p>
              <p className="font-mono text-[11px] text-[#64748B]">
                Inicio • Tutorial • Editor
              </p>
            </div>
          </footer>
        )}
      </div>
    </MotionConfig>
  );
}
