import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import SlapChopLogo from './SlapChopLogo.jsx';

const NAV_ITEMS = [
  { id: 'home', label: 'Inicio' },
  { id: 'tutorial', label: 'Tutorial' },
  { id: 'editor', label: 'Editor' },
];

export default function Navbar({ activeView, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (viewId) => {
    onNavigate(viewId);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-[#E6EBF1] bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <SlapChopLogo className="h-7 w-7 transition-transform duration-150 group-hover:scale-105" />
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-bold tracking-tight text-[#0A2540]">
              SlapChop
            </span>
            <span className="rounded bg-[#F0F4F8] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[#0284C7]">
              .coci
            </span>
          </div>
        </button>

        {/* Pestañas segmentadas estilo Linear */}
        <nav
          className="hidden items-center gap-0.5 rounded-lg border border-[#E6EBF1] bg-[#F0F4F8] p-0.5 md:flex"
          aria-label="Navegación principal"
        >
          {NAV_ITEMS.map(({ id, label }) => {
            const isActive = activeView === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelect(id)}
                className={`rounded-md px-3.5 py-1 text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-white text-[#0A2540] shadow-2xs'
                    : 'text-[#425466] hover:text-[#0A2540]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div
            className="hidden items-center gap-2 rounded-full border border-[#E6EBF1] bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[#425466] sm:inline-flex"
            title="Servidor Java activo en http://localhost:8080"
          >
            <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
            <span>Java :8080</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-md border border-[#E6EBF1] bg-white p-1.5 text-[#425466] hover:text-[#0A2540] md:hidden"
            aria-label="Abrir menú de navegación"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-b border-[#E6EBF1] bg-white px-4 py-2.5 md:hidden"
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
                  className={`rounded-md px-3 py-2 text-left text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#F0F4F8] text-[#0A2540]'
                      : 'text-[#425466] hover:bg-[#F6F9FC]'
                  }`}
                >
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
