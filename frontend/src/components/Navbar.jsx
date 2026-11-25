import { useState } from 'react';
import { BookOpen, Code2, Home, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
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
    <header className="sticky top-0 z-40 border-b border-[#E7DFD5] bg-[#FFFDF9]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D94826] text-white shadow-sm transition-transform group-hover:scale-105">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M14 4l6 6-8.5 8.5a2.12 2.12 0 0 1-3 0L5 15l9-11z" />
              <path d="M5 15l-2 5 5-2" />
              <circle cx="15" cy="8" r="1" fill="currentColor" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold tracking-tight text-[#1C1917]">
                SlapChop
              </span>
              <span className="rounded-md border border-[#D94826]/25 bg-[#D94826]/10 px-1.5 py-0.5 font-mono text-xs font-semibold text-[#D94826]">
                .coci
              </span>
            </div>
            <p className="text-xs text-[#6B625B]">Culinary Language &amp; IDE</p>
          </div>
        </button>

        <nav className="hidden items-center gap-1.5 md:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeView === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelect(id)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#D94826] text-white shadow-sm'
                    : 'text-[#44403C] hover:bg-[#F3ECE2] hover:text-[#1C1917]'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-[#E7DFD5] bg-white p-2 text-[#44403C] hover:bg-[#F3ECE2] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-[#E7DFD5] bg-[#FFFDF9] px-4 py-3 md:hidden"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const isActive = activeView === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelect(id)}
                  className={`flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-left text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#D94826] text-white'
                      : 'text-[#44403C] hover:bg-[#F3ECE2]'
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
