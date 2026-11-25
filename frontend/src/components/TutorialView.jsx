import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Info,
  UtensilsCrossed,
} from 'lucide-react';
import CodeBlock from './CodeBlock.jsx';
import { TUTORIAL_SECTIONS } from '../data/slapchopData.js';

export default function TutorialView({ onNavigate, onTryInEditor }) {
  const [activeId, setActiveId] = useState(TUTORIAL_SECTIONS[0].id);
  const [expandedMap, setExpandedMap] = useState(() =>
    Object.fromEntries(TUTORIAL_SECTIONS.map((section) => [section.id, true]))
  );
  const [reviewedIds, setReviewedIds] = useState([]);

  const scrollToSection = (id) => {
    setActiveId(id);
    setExpandedMap((prev) => ({ ...prev, [id]: true }));
    requestAnimationFrame(() => {
      const el = document.getElementById(`tutorial-${id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const toggleExpand = (id) => {
    setExpandedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllExpanded = (expanded) => {
    setExpandedMap(
      Object.fromEntries(TUTORIAL_SECTIONS.map((section) => [section.id, expanded]))
    );
  };

  const toggleReviewed = (id) => {
    setReviewedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const progressPercent = Math.round((reviewedIds.length / TUTORIAL_SECTIONS.length) * 100);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-2xl border border-[#DFD2C0] bg-[#FCF8F2] p-6 shadow-xs sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#2F7D4E]/12 px-3 py-1 text-xs font-semibold text-[#23633D]">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              Guía Práctica • Semana 1
            </div>
            <h1 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#1C1815] sm:text-4xl">
              Recetario de Sintaxis SlapChop (.coci)
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#4A413A] sm:text-base">
              Aprende paso a paso la gramática oficial de{' '}
              <code className="rounded bg-[#EAE0D0] px-1.5 py-0.5 font-mono text-xs font-semibold">
                slapchop.g4
              </code>{' '}
              y su intérprete{' '}
              <code className="rounded bg-[#EAE0D0] px-1.5 py-0.5 font-mono text-xs font-semibold">
                slapchopCustomVisitor.java
              </code>
              . Expande cada receta y envíala con un clic al Editor.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setAllExpanded(true)}
              className="rounded-lg border border-[#D4C6B3] bg-white px-3 py-1.5 text-xs font-semibold text-[#4A413A] hover:bg-[#EFE6D8]"
            >
              Expandir todas
            </button>
            <button
              type="button"
              onClick={() => setAllExpanded(false)}
              className="rounded-lg border border-[#D4C6B3] bg-white px-3 py-1.5 text-xs font-semibold text-[#4A413A] hover:bg-[#EFE6D8]"
            >
              Contraer todas
            </button>
          </div>
        </div>

        <div className="mt-5 flex gap-2 overflow-x-auto pb-1 lg:hidden">
          {TUTORIAL_SECTIONS.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => scrollToSection(section.id)}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeId === section.id
                  ? 'bg-[#C2410C] text-white'
                  : 'border border-[#DFD2C0] bg-white text-[#4A413A]'
              }`}
            >
              {section.number}. {section.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Barra lateral fija con progreso del recetario */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 space-y-4 rounded-2xl border border-[#DFD2C0] bg-[#FCF8F2] p-4 shadow-xs">
            <div>
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#5E5249]">
                <span>Progreso del Recetario</span>
                <span className="font-mono text-[#C2410C]">
                  {reviewedIds.length}/{TUTORIAL_SECTIONS.length}
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E8DDD0]">
                <div
                  className="h-full rounded-full bg-[#2F7D4E] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <nav className="space-y-1 border-t border-[#E8DDD0] pt-3" aria-label="Índice del recetario">
              {TUTORIAL_SECTIONS.map((section) => {
                const isActive = activeId === section.id;
                const isReviewed = reviewedIds.includes(section.id);
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => scrollToSection(section.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-sm transition-colors ${
                      isActive
                        ? 'bg-[#C2410C]/12 font-semibold text-[#C2410C]'
                        : 'font-medium text-[#4A413A] hover:bg-[#EFE6D8]'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="font-mono text-xs opacity-75">{section.number}</span>
                      <span className="truncate">{section.title}</span>
                    </span>
                    {isReviewed && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2F7D4E]" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Tarjetas desplegables de recetas */}
        <div className="space-y-6 lg:col-span-9">
          {TUTORIAL_SECTIONS.map((section) => {
            const isExpanded = Boolean(expandedMap[section.id]);
            const isReviewed = reviewedIds.includes(section.id);

            return (
              <article
                key={section.id}
                id={`tutorial-${section.id}`}
                className="scroll-mt-24 overflow-hidden rounded-2xl border border-[#DFD2C0] bg-[#FCF8F2] shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F6EDE0]/60 px-6 py-4">
                  <button
                    type="button"
                    onClick={() => toggleExpand(section.id)}
                    aria-expanded={isExpanded}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left focus:outline-none"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C2410C] font-mono text-xs font-bold text-white shadow-xs">
                      {section.number}
                    </span>
                    <div className="min-w-0">
                      <h2 className="font-display truncate text-xl font-bold text-[#1C1815] sm:text-2xl">
                        {section.title}
                      </h2>
                      <p className="text-xs text-[#5E5249]">{section.subtitle}</p>
                    </div>
                  </button>

                  <div className="flex items-center gap-2">
                    <span className="hidden rounded-md border border-[#DFD2C0] bg-white px-2.5 py-1 font-mono text-xs font-medium text-[#5E5249] sm:inline-block">
                      {section.badge}
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleReviewed(section.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                        isReviewed
                          ? 'border-[#2F7D4E]/40 bg-[#2F7D4E]/12 text-[#23633D]'
                          : 'border-[#D4C6B3] bg-white text-[#5E5249] hover:bg-[#EFE6D8]'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {isReviewed ? 'Revisada' : 'Marcar'}
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleExpand(section.id)}
                      aria-label={isExpanded ? `Contraer ${section.title}` : `Expandir ${section.title}`}
                      className="rounded-lg border border-[#D4C6B3] bg-white p-1.5 text-[#4A413A] hover:bg-[#EFE6D8]"
                    >
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="animate-fade-slide border-t border-[#E8DDD0] p-6 sm:p-7">
                    <p className="text-sm leading-relaxed text-[#3D352E] sm:text-base">
                      {section.summary}
                    </p>

                    <ul className="mt-4 space-y-2 text-sm text-[#4A413A]">
                      {section.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C2410C]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {section.callout && (
                      <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-300/80 bg-amber-50/80 p-3.5 text-xs leading-relaxed text-amber-950 sm:text-sm">
                        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                        <p>{section.callout}</p>
                      </div>
                    )}

                    {section.referenceTable && (
                      <div className="mt-5 overflow-x-auto rounded-xl border border-[#DFD2C0]">
                        <table className="min-w-full divide-y divide-[#DFD2C0] text-left text-xs sm:text-sm">
                          <thead className="bg-[#F4EBDE] font-semibold text-[#1C1815]">
                            <tr>
                              {section.referenceTable.headers.map((header) => (
                                <th key={header} className="px-4 py-2.5">
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#EFE6D8] bg-white">
                            {section.referenceTable.rows.map((row) => (
                              <tr key={row[0]}>
                                <td className="px-4 py-2.5 font-mono font-semibold text-[#C2410C]">
                                  {row[0]}
                                </td>
                                <td className="px-4 py-2.5 text-[#4A413A]">{row[1]}</td>
                                <td className="px-4 py-2.5 font-mono text-[#1C1815]">{row[2]}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    <div className="mt-5">
                      <CodeBlock
                        code={section.code}
                        filename={`${section.id}.coci`}
                        sampleInput={section.sampleInput || ''}
                        onTryInEditor={onTryInEditor}
                        showLineNumbers
                      />
                    </div>
                  </div>
                )}
              </article>
            );
          })}

          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#C2410C]/30 bg-gradient-to-r from-[#C2410C]/10 to-[#D97706]/10 p-6 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                <BookOpen className="h-3.5 w-3.5" />
                Siguiente paso
              </div>
              <h3 className="font-display mt-1 text-xl font-bold text-[#1C1815]">
                ¿Listo para preparar tu propia receta?
              </h3>
              <p className="text-sm text-[#4A413A]">
                Pasa a la Estación de Preparación con la demo oficial{' '}
                <code className="font-mono font-semibold">test.coci</code> o escribe tu propio
                código.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('editor')}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#C2410C] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#9A3412]"
            >
              <Code2 className="h-4 w-4" />
              Ir al Editor
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
