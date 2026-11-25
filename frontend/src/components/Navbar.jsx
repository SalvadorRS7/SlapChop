import { useState } from 'react';
import { BookOpen, Code2, Home, Menu, X } from 'lucide-react';
import SlapChopLogo from './SlapChopLogo.jsx';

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
    <header className="sticky top-0 z-40 border-b border-[#EFE6DD] bg-[#FFFDF9]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <SlapChopLogo className="h-10 w-10 transition-transform duration-200 group-hover:scale-105" />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-extrabold tracking-tight text-[#1E1B18]">
                SlapChop
              </span>
              <span className="rounded-full border border-[#E85D3F]/25 bg-[#E85D3F]/10 px-2 py-0.5 font-mono text-xs font-semibold text-[#E85D3F]">
                .coci
              </span>
            </div>
            <p className="text-xs font-medium text-[#756A60]">
              Aprende a programar cocinando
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
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-[#E85D3F] text-white shadow-sm'
                    : 'text-[#5C534A] hover:bg-[#F5EDE4] hover:text-[#1E1B18]'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <span className="hidden items-center gap-1.5 rounded-full border border-[#16A34A]/25 bg-[#16A34A]/10 px-3 py-1 text-xs font-semibold text-[#15803D] sm:inline-flex">
            <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
            Motor Java activo
          </span>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl border border-[#EFE6DD] bg-white p-2 text-[#5C534A] hover:bg-[#F5EDE4] md:hidden"
            aria-label="Abrir menú de navegación"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-[#EFE6DD] bg-[#FFFDF9] px-4 py-3 md:hidden"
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
                  className={`flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#E85D3F] text-white'
                      : 'text-[#5C534A] hover:bg-[#F5EDE4]'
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
