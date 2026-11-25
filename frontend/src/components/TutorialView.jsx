import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Lightbulb } from 'lucide-react';
import { TUTORIAL_LESSONS } from '../data/slapchopData.js';
import { CociHighlightedPre } from './CociCodeEditor.jsx';

export default function TutorialView({ onNavigate, onTryInEditor }) {
  const [activeLessonId, setActiveLessonId] = useState(TUTORIAL_LESSONS[0].id);

  const jumpToLesson = (id) => {
    setActiveLessonId(id);
    const el = document.getElementById(`leccion-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Encabezado amigable */}
      <div className="soft-card-shadow mb-8 rounded-2xl border border-[#EFE6DD] bg-white p-6 sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#16A34A]/12 px-3 py-1 text-xs font-bold text-[#15803D]">
          <BookOpen className="h-3.5 w-3.5" />
          Guía paso a paso • 7 Lecciones
        </div>
        <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#1E1B18] sm:text-4xl">
          Tutorial de SlapChop (.coci)
        </h1>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#5C534A]">
          Avanza lección por lección a tu propio ritmo. Cada tema explica un ingrediente clave del
          lenguaje con ejemplos listos para probar con un clic en el Editor.
        </p>

        {/* Navegación rápida móvil */}
        <div className="mt-5 flex gap-2 overflow-x-auto pb-1 lg:hidden">
          {TUTORIAL_LESSONS.map((lesson) => (
            <button
              key={lesson.id}
              type="button"
              onClick={() => jumpToLesson(lesson.id)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                activeLessonId === lesson.id
                  ? 'bg-[#E85D3F] text-white'
                  : 'border border-[#EFE6DD] bg-[#FFFDF9] text-[#5C534A]'
              }`}
            >
              {lesson.number}. {lesson.title.split(':')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Índice lateral cómodo */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="soft-card-shadow sticky top-24 rounded-2xl border border-[#EFE6DD] bg-white p-4">
            <p className="px-2.5 pb-2 text-xs font-bold uppercase tracking-wider text-[#756A60]">
              Ruta de aprendizaje
            </p>
            <nav className="space-y-1" aria-label="Lecciones del tutorial">
              {TUTORIAL_LESSONS.map((lesson) => {
                const selected = activeLessonId === lesson.id;
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => jumpToLesson(lesson.id)}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                      selected
                        ? 'bg-[#FFF5F2] font-bold text-[#E85D3F]'
                        : 'font-medium text-[#5C534A] hover:bg-[#FAF4EE]'
                    }`}
                  >
                    <span className="font-mono text-xs opacity-75">{lesson.number}</span>
                    <span className="truncate">{lesson.title.split(':')[0]}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Lecciones */}
        <div className="space-y-8 lg:col-span-9">
          {TUTORIAL_LESSONS.map((lesson) => (
            <article
              key={lesson.id}
              id={`leccion-${lesson.id}`}
              className="soft-card-shadow scroll-mt-24 rounded-2xl border border-[#EFE6DD] bg-white p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E85D3F]/10 px-3 py-1 font-mono text-xs font-bold text-[#E85D3F]">
                  Lección {lesson.number}
                </span>
                <span className="text-xs font-semibold text-[#16A34A]">
                  {lesson.encouragement}
                </span>
              </div>

              <h2 className="font-display mt-3 text-2xl font-extrabold text-[#1E1B18]">
                {lesson.title}
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-[#5C534A] sm:text-base">
                {lesson.explanation}
              </p>

              {/* Insignias visuales de símbolos clave */}
              <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
                {lesson.calloutBadges.map((badge) => (
                  <div
                    key={badge.symbol}
                    className="rounded-xl border border-[#EFE6DD] bg-[#FFFDF9] p-3"
                  >
                    <code className="inline-block rounded-md bg-[#FEF3C7] px-2 py-0.5 font-mono text-xs font-bold text-[#B45309]">
                      {badge.symbol}
                    </code>
                    <p className="mt-1.5 text-xs font-medium text-[#5C534A]">{badge.meaning}</p>
                  </div>
                ))}
              </div>

              {lesson.table && (
                <div className="mt-5 overflow-x-auto rounded-xl border border-[#EFE6DD]">
                  <table className="min-w-full divide-y divide-[#EFE6DD] text-left text-xs sm:text-sm">
                    <thead className="bg-[#FFF9F4] font-bold text-[#1E1B18]">
                      <tr>
                        {lesson.table.headers.map((header) => (
                          <th key={header} className="px-4 py-2.5">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F5EDE4] bg-white">
                      {lesson.table.rows.map((row) => (
                        <tr key={row[0]}>
                          <td className="px-4 py-2.5 font-mono font-bold text-[#E85D3F]">
                            {row[0]}
                          </td>
                          <td className="px-4 py-2.5 text-[#5C534A]">{row[1]}</td>
                          <td className="px-4 py-2.5 font-mono text-[#1E1B18]">{row[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {lesson.tip && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#F59E0B]/30 bg-[#FFFBEB] p-3.5 text-xs leading-relaxed text-[#78350F] sm:text-sm">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                  <p>{lesson.tip}</p>
                </div>
              )}

              <div className="mt-5">
                <CociHighlightedPre code={lesson.code} filename={`leccion_${lesson.number}.coci`} />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#756A60]">
                  <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                  Ejemplo verificado con el intérprete Java
                  {lesson.sampleInput ? ` (incluye entrada: ${lesson.sampleInput.trim()})` : ''}
                </span>

                <button
                  type="button"
                  onClick={() => onTryInEditor(lesson.code, lesson.sampleInput || '')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E85D3F] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#D14A2D] sm:text-sm"
                >
                  Probar este ejemplo en el Editor
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}

          <div className="soft-card-shadow flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E85D3F]/25 bg-gradient-to-r from-[#FFF5F2] to-[#FFFBEB] p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-extrabold text-[#1E1B18]">
                ¡Completaste el recorrido por la sintaxis!
              </h3>
              <p className="mt-1 text-sm text-[#5C534A]">
                Ahora ve al Editor para experimentar libremente con tus propias recetas{' '}
                <code className="font-mono font-semibold text-[#E85D3F]">.coci</code>.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('editor')}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#E85D3F] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#D14A2D]"
            >
              Ir al Editor
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
