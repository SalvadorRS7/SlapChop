import { useState } from 'react';
import { BookOpen, Code2, Flame, Home, Menu, X } from 'lucide-react';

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
    <header className="sticky top-0 z-40 border-b border-[#E3D8C8] bg-[#FCF8F2]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[#B45309]/30 bg-gradient-to-br from-[#C2410C] to-[#9A3412] text-[#FFFBEB] shadow-sm transition-transform duration-200 group-hover:scale-105">
            <svg
              viewBox="0 0 32 32"
              fill="none"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <path
                d="M7 11.5C7 9.567 8.567 8 10.5 8h11C23.433 8 25 9.567 25 11.5v.5H7v-.5Z"
                fill="currentColor"
                fillOpacity="0.2"
              />
              <path
                d="M6 12h16.5a2 2 0 0 1 2 2v4a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6v-6Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M24.5 14H28a1.5 1.5 0 0 1 0 3h-3.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M12.5 16l-2 2 2 2M17.5 16l2 2-2 2M15.8 15.5l-1.6 5"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-bold tracking-tight text-[#1C1815]">
                SlapChop
              </span>
              <span className="rounded-md border border-[#C2410C]/30 bg-[#C2410C]/10 px-1.5 py-0.5 font-mono text-xs font-semibold text-[#C2410C]">
                .coci
              </span>
            </div>
            <p className="text-[11px] font-medium text-[#706459]">
              Taller Culinario de Código
            </p>
          </div>
        </button>

        <nav className="hidden items-center gap-1.5 md:flex" aria-label="Navegación principal">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeView === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelect(id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-[#C2410C] text-white shadow-sm'
                    : 'text-[#4A413A] hover:bg-[#EFE6D8] hover:text-[#1C1815]'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-1.5 rounded-full border border-[#2F7D4E]/30 bg-[#2F7D4E]/10 px-3 py-1 text-xs font-semibold text-[#23633D] lg:inline-flex">
            <Flame className="h-3.5 w-3.5 text-[#C2410C]" />
            <span>ANTLR4 • Java 8080</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl border border-[#E3D8C8] bg-white p-2 text-[#4A413A] hover:bg-[#EFE6D8] md:hidden"
            aria-label="Abrir menú de navegación"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-[#E3D8C8] bg-[#FCF8F2] px-4 py-3 md:hidden"
          aria-label="Navegación móvil"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const isActive = activeView === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelect(id)}
                  className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#C2410C] text-white'
                      : 'text-[#4A413A] hover:bg-[#EFE6D8]'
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
