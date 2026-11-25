import { useState } from 'react';
import { ArrowLeft, ArrowRight, Info } from 'lucide-react';
import { TUTORIAL_CHAPTERS } from '../data/slapchopData.js';
import { CociHighlightedPre } from './CociCodeEditor.jsx';

export default function TutorialView({ onTryInEditor }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const chapter = TUTORIAL_CHAPTERS[activeIndex];

  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < TUTORIAL_CHAPTERS.length - 1;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="flex flex-col items-start gap-10 lg:flex-row">
        {/* Tabla de contenidos fija a la izquierda (w-64) */}
        <aside className="w-full shrink-0 lg:sticky lg:top-20 lg:w-64">
          <div className="mb-4 px-2">
            <h1 className="text-lg font-extrabold tracking-tight text-[#0A2540]">
              Documentación
            </h1>
            <p className="mt-0.5 text-xs text-[#425466]">
              Referencia oficial de SlapChop (.coci)
            </p>
          </div>

          <nav className="space-y-0.5 border-l border-[#E6EBF1]" aria-label="Capítulos del tutorial">
            {TUTORIAL_CHAPTERS.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`-ml-px flex w-full items-center gap-2.5 border-l-2 py-2 pl-4 pr-3 text-left text-sm transition-colors ${
                    selected
                      ? 'border-l-[#E85D3F] font-semibold text-[#0A2540]'
                      : 'border-l-transparent text-[#425466] hover:border-l-[#CBD5E1] hover:text-[#0A2540]'
                  }`}
                >
                  <span
                    className={`font-mono text-xs ${
                      selected ? 'text-[#E85D3F]' : 'text-[#64748B]'
                    }`}
                  >
                    {item.number}
                  </span>
                  <span className="truncate">{item.title}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Lienzo amplio de lectura (max-w-3xl) */}
        <article
          key={chapter.id}
          className="animate-fade-in w-full max-w-3xl flex-1 rounded-xl border border-[#E6EBF1] bg-white p-7 sm:p-10"
        >
          <p className="font-mono text-xs font-semibold text-[#0284C7]">
            Capítulo {chapter.number} de 0{TUTORIAL_CHAPTERS.length}
          </p>

          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0A2540] sm:text-3xl">
            {chapter.title}
          </h2>

          <p className="mt-3 text-base leading-relaxed text-[#425466]">{chapter.summary}</p>

          {/* Tabla limpia de sintaxis clave */}
          <div className="mt-6 overflow-hidden rounded-lg border border-[#E6EBF1]">
            <div className="grid grid-cols-3 border-b border-[#E6EBF1] bg-[#F6F9FC] px-4 py-2 font-mono text-[11px] font-semibold text-[#425466]">
              <span>Elemento</span>
              <span className="col-span-2">Función en slapchop.g4</span>
            </div>
            <div className="divide-y divide-[#E6EBF1]">
              {chapter.syntaxRows.map((row) => (
                <div
                  key={row.symbol}
                  className="grid grid-cols-1 gap-1 px-4 py-2.5 text-xs sm:grid-cols-3 sm:items-center"
                >
                  <code className="font-mono font-semibold text-[#E85D3F]">{row.symbol}</code>
                  <span className="text-[#425466] sm:col-span-2">{row.role}</span>
                </div>
              ))}
            </div>
          </div>

          {chapter.referenceTable && (
            <div className="mt-6 overflow-x-auto rounded-lg border border-[#E6EBF1]">
              <table className="min-w-full divide-y divide-[#E6EBF1] text-left font-mono text-xs">
                <thead className="bg-[#F6F9FC] text-[#425466]">
                  <tr>
                    {chapter.referenceTable.headers.map((header) => (
                      <th key={header} className="px-4 py-2.5 font-semibold">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6EBF1] bg-white">
                  {chapter.referenceTable.rows.map((row) => (
                    <tr key={row[0]}>
                      <td className="px-4 py-2 font-semibold text-[#0284C7]">{row[0]}</td>
                      <td className="px-4 py-2 text-[#425466]">{row[1]}</td>
                      <td className="px-4 py-2 text-[#0A2540]">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {chapter.note && (
            <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-[#E6EBF1] bg-[#F6F9FC] p-3.5 text-xs leading-relaxed text-[#425466]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
              <p>{chapter.note}</p>
            </div>
          )}

          <div className="mt-6">
            <CociHighlightedPre
              code={chapter.code}
              filename={`capitulo_${chapter.number}.coci`}
              sampleInput={chapter.sampleInput || ''}
              onTryInEditor={onTryInEditor}
            />
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-[#E6EBF1] pt-6">
            <button
              type="button"
              disabled={!hasPrev}
              onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6EBF1] bg-white px-4 py-2 text-xs font-semibold text-[#0A2540] transition-colors hover:bg-[#F6F9FC] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Anterior
            </button>

            <button
              type="button"
              disabled={!hasNext}
              onClick={() =>
                setActiveIndex((prev) => Math.min(TUTORIAL_CHAPTERS.length - 1, prev + 1))
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6EBF1] bg-white px-4 py-2 text-xs font-semibold text-[#0A2540] transition-colors hover:bg-[#F6F9FC] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Siguiente
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
