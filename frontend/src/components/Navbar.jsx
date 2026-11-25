import { useState } from 'react';
import { BookOpen, Code2, Home, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Inicio', icon: Home },
  { id: 'tutorial', label: 'Tutorial', icon: BookOpen },
  { id: 'editor', label: 'Editor', icon: Code2 },
];

export default function Navbar({ activeView, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (viewId) => {
    onNavigate(viewId);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-[#232730] bg-[#0B0C0E]/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between px-4 sm:px-6">
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#FF551A]/40 bg-[#121419] text-[#FF551A] transition-colors group-hover:border-[#FF551A] group-hover:bg-[#FF551A] group-hover:text-[#0B0C0E]">
            <svg viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5" aria-hidden="true">
              <path
                d="M4 5h12l4 4v9a1 1 0 0 1-1 1H4V5Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M9 10l-2 2 2 2M13 10l2 2-2 2"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-bold tracking-wider text-[#F4F3EF] uppercase">
              SLAPCHOP
            </span>
            <span className="rounded-sm border border-[#232730] bg-[#121419] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[#FF551A]">
              .coci
            </span>
          </div>
        </button>

        <nav className="hidden h-full items-stretch md:flex" aria-label="Navegación principal">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeView === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelect(id)}
                className={`relative inline-flex items-center gap-2 border-b-2 px-5 text-xs font-semibold tracking-wide uppercase transition-colors ${
                  isActive
                    ? 'border-[#FF551A] bg-[#121419]/80 text-[#F4F3EF]'
                    : 'border-transparent text-[#8B949E] hover:bg-[#121419]/40 hover:text-[#F4F3EF]'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-[#FF551A]' : ''}`} />
                {label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-sm border border-[#232730] bg-[#121419] px-2.5 py-1 font-mono text-[11px] text-[#9CA3AF] sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            <span>JVM :8080 • ANTLR4</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-sm border border-[#232730] bg-[#121419] p-1.5 text-[#9CA3AF] hover:text-[#F4F3EF] md:hidden"
            aria-label="Abrir menú de navegación"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-b border-[#232730] bg-[#0E1014] px-4 py-2 md:hidden"
          aria-label="Navegación móvil"
        >
          <div className="flex flex-col divide-y divide-[#232730]">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const isActive = activeView === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelect(id)}
                  className={`flex items-center gap-2.5 py-2.5 text-left text-xs font-semibold uppercase tracking-wide ${
                    isActive ? 'text-[#FF551A]' : 'text-[#9CA3AF]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
