import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Code2, Compass, FileCode2, Home, Search } from 'lucide-react';
import { IDE_RECIPES, TUTORIAL_CHAPTERS } from '../data/slapchopData.js';

export default function CommandPalette({
  isOpen,
  onClose,
  onSelectView,
  onSelectChapter,
  onSelectRecipe,
}) {
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);

  const allItems = useMemo(() => {
    const views = [
      {
        id: 'view-home',
        group: 'Vistas',
        title: 'Inicio',
        subtitle: 'Portada, ejecutor en vivo y arquitectura ANTLR4',
        badge: 'Vista',
        icon: Home,
        action: () => onSelectView('home'),
      },
      {
        id: 'view-tutorial',
        group: 'Vistas',
        title: 'Tutorial',
        subtitle: 'Documentación interactiva en 3 columnas',
        badge: 'Vista',
        icon: BookOpen,
        action: () => onSelectView('tutorial'),
      },
      {
        id: 'view-editor',
        group: 'Vistas',
        title: 'Editor',
        subtitle: 'Workbench completo con consola Java',
        badge: 'Vista',
        icon: Code2,
        action: () => onSelectView('editor'),
      },
    ];

    const chapters = TUTORIAL_CHAPTERS.map((ch, idx) => ({
      id: `chap-${ch.id}`,
      group: 'Capítulos del Tutorial',
      title: `${ch.number} ${ch.title}`,
      subtitle: ch.summary,
      badge: 'Capítulo',
      icon: BookOpen,
      action: () => onSelectChapter(idx),
    }));

    const recipes = IDE_RECIPES.map((rec) => ({
      id: `rec-${rec.id}`,
      group: 'Recetas .coci (Editor)',
      title: rec.name,
      subtitle: rec.tag,
      badge: '.coci',
      icon: FileCode2,
      action: () => onSelectRecipe(rec),
    }));

    return [...views, ...chapters, ...recipes];
  }, [onSelectView, onSelectChapter, onSelectRecipe]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIdx(0);
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  const executeItem = (item) => {
    if (!item) return;
    item.action();
    onClose();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }

    if (filteredItems.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIdx((prev) => (prev + 1) % filteredItems.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIdx((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      executeItem(filteredItems[activeIdx]);
    }
  };

  const grouped = useMemo(() => {
    const groups = [];
    const map = new Map();
    filteredItems.forEach((item, flatIndex) => {
      if (!map.has(item.group)) {
        const entry = { name: item.group, items: [] };
        map.set(item.group, entry);
        groups.push(entry);
      }
      map.get(item.group).items.push({ ...item, flatIndex });
    });
    return groups;
  }, [filteredItems]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Paleta de comandos SlapChop"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ type: 'spring', stiffness: 460, damping: 34 }}
            onKeyDown={handleKeyDown}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-xl border border-white/[0.1] bg-[#0F1012] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_24px_80px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#8A8F98]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar vistas, capítulos del tutorial o recetas .coci..."
                className="w-full bg-transparent text-sm text-[#F7F8F8] placeholder-[#5F6570] focus:outline-none"
              />
              <kbd className="rounded border border-white/[0.1] bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-[#8A8F98]">
                ESC
              </kbd>
            </div>

            <div className="obsidian-scroll max-h-[360px] overflow-y-auto p-2">
              {filteredItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <Compass className="mb-2 h-5 w-5 text-[#525866]" />
                  <p className="text-sm text-[#8A8F98]">
                    No se encontraron resultados para &laquo;{query}&raquo;.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {grouped.map((group) => (
                    <div key={group.name}>
                      <p className="px-2.5 pb-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[#5F6570]">
                        {group.name}
                      </p>
                      <div className="space-y-0.5">
                        {group.items.map((item) => {
                          const Icon = item.icon;
                          const isHighlighted = item.flatIndex === activeIdx;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onMouseEnter={() => setActiveIdx(item.flatIndex)}
                              onClick={() => executeItem(item)}
                              className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors ${
                                isHighlighted
                                  ? 'bg-white/[0.08] text-[#F7F8F8] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]'
                                  : 'text-[#8A8F98] hover:bg-white/[0.04]'
                              }`}
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <Icon
                                  className={`h-4 w-4 shrink-0 ${
                                    isHighlighted ? 'text-[#F97316]' : 'text-[#5F6570]'
                                  }`}
                                />
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-medium text-[#F7F8F8]">
                                    {item.title}
                                  </p>
                                  <p className="truncate text-xs text-[#8A8F98]">
                                    {item.subtitle}
                                  </p>
                                </div>
                              </div>

                              <span className="shrink-0 rounded border border-white/[0.08] bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] text-[#8A8F98]">
                                {item.badge}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.06] bg-[#0B0C0E] px-4 py-2 font-mono text-[11px] text-[#5F6570]">
              <div className="flex items-center gap-3">
                <span>
                  <kbd className="rounded border border-white/[0.08] bg-white/[0.04] px-1 text-[#8A8F98]">
                    ↑↓
                  </kbd>{' '}
                  Navegar
                </span>
                <span>
                  <kbd className="rounded border border-white/[0.08] bg-white/[0.04] px-1 text-[#8A8F98]">
                    ↵
                  </kbd>{' '}
                  Abrir
                </span>
              </div>
              <span>Paleta de comandos SlapChop</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
