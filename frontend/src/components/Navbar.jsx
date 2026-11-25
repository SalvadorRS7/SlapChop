import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Search, X } from 'lucide-react';
import SlapChopLogo from './SlapChopLogo.jsx';

const NAV_ITEMS = [
  { id: 'home', label: 'Inicio' },
  { id: 'tutorial', label: 'Tutorial' },
  { id: 'editor', label: 'Editor' },
];

export default function Navbar({
  activeView,
  onNavigate,
  onOpenPalette,
  isFullWidthEditor = false,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (viewId) => {
    onNavigate(viewId);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-white/[0.06] bg-[#08090A]/80 backdrop-blur-xl">
      <div
        className={`mx-auto flex h-full w-full items-center justify-between ${
          isFullWidthEditor ? 'px-4 lg:px-6' : 'max-w-[1440px] px-6 lg:px-10'
        }`}
      >
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="group flex items-center gap-2.5 text-left transition-transform active:scale-[0.98] focus:outline-none"
        >
          <SlapChopLogo className="h-7 w-7 transition-transform duration-150 group-hover:scale-105" />
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-medium tracking-[-0.02em] text-[#F7F8F8]">
              SlapChop
            </span>
            <span className="rounded border border-white/[0.08] bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#F97316]">
              .coci
            </span>
          </div>
        </button>

        {/* Pestañas segmentadas estilo Linear */}
        <nav
          className="hidden items-center gap-0.5 rounded-lg border border-white/[0.08] bg-white/[0.02] p-0.5 md:flex"
          aria-label="Navegación principal"
        >
          {NAV_ITEMS.map(({ id, label }) => {
            const isActive = activeView === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelect(id)}
                className={`relative rounded-md px-4 py-1 text-xs font-medium transition-colors active:scale-[0.98] ${
                  isActive ? 'text-[#F7F8F8]' : 'text-[#8A8F98] hover:text-[#F7F8F8]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded-md bg-white/[0.09] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)]"
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex items-center gap-2.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-[#8A8F98] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all active:scale-[0.98] hover:border-white/[0.15] hover:bg-white/[0.06] hover:text-[#F7F8F8]"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Buscar...</span>
            <kbd className="rounded border border-white/[0.1] bg-[#08090A] px-1.5 py-0.5 font-mono text-[10px] text-[#8A8F98]">
              Ctrl K
            </kbd>
          </button>

          <div
            className="hidden items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-[#8A8F98] sm:inline-flex"
            title="Servidor Java activo en http://localhost:8080"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            <span>JVM :8080</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-md border border-white/[0.08] bg-white/[0.03] p-1.5 text-[#8A8F98] transition-transform active:scale-[0.98] hover:text-[#F7F8F8] md:hidden"
            aria-label="Abrir menú de navegación"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.16 }}
            className="overflow-hidden border-b border-white/[0.08] bg-[#0F1012] px-6 py-2.5 md:hidden"
            aria-label="Navegación móvil"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map(({ id, label }) => {
                const isActive = activeView === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleSelect(id)}
                    className={`rounded-md px-3 py-2 text-left text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-white/[0.08] text-[#F7F8F8]'
                        : 'text-[#8A8F98] hover:bg-white/[0.04]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
