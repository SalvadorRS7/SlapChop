import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import HomeView from './components/HomeView.jsx';
import TutorialView from './components/TutorialView.jsx';
import EditorView from './components/EditorView.jsx';
import CommandPalette from './components/CommandPalette.jsx';

export default function App() {
  const [activeView, setActiveView] = useState('home');
  const [tutorialIndex, setTutorialIndex] = useState(0);
  const [editorRequest, setEditorRequest] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const handleNavigate = useCallback((view) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleTryInEditor = useCallback((code, input = '') => {
    setEditorRequest({ kind: 'snippet', code, input, version: Date.now() });
    setActiveView('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectChapterFromPalette = useCallback((index) => {
    setTutorialIndex(index);
    setActiveView('tutorial');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectRecipeFromPalette = useCallback((recipe) => {
    setEditorRequest({ kind: 'recipe', recipeId: recipe.id, version: Date.now() });
    setActiveView('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onGlobalKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onGlobalKeyDown);
    return () => window.removeEventListener('keydown', onGlobalKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#08090A] text-[#F7F8F8]">
        <Navbar
          activeView={activeView}
          onNavigate={handleNavigate}
          onOpenPalette={() => setPaletteOpen(true)}
          isFullWidthEditor={activeView === 'editor'}
        />

        <main className="flex-1">
          {activeView === 'home' && (
            <HomeView onNavigate={handleNavigate} onTryInEditor={handleTryInEditor} />
          )}
          {activeView === 'tutorial' && (
            <TutorialView
              activeIndex={tutorialIndex}
              setActiveIndex={setTutorialIndex}
              onTryInEditor={handleTryInEditor}
            />
          )}
          {activeView === 'editor' && <EditorView externalRequest={editorRequest} />}
        </main>

        {activeView !== 'editor' && (
          <footer className="border-t border-white/[0.06] bg-[#08090A] py-6">
            <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-2 px-6 text-xs text-[#8A8F98] sm:flex-row lg:px-10">
              <p>
                SlapChop (<code className="font-mono text-[#F97316]">.coci</code>) — Intérprete en
                Java + ANTLR4
              </p>
              <p className="font-mono text-[11px] text-[#525866]">
                Inicio • Tutorial • Editor • Ctrl K
              </p>
            </div>
          </footer>
        )}

        <CommandPalette
          isOpen={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onSelectView={handleNavigate}
          onSelectChapter={handleSelectChapterFromPalette}
          onSelectRecipe={handleSelectRecipeFromPalette}
        />
      </div>
    </MotionConfig>
  );
}
