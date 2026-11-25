import { useState } from 'react';
import { ArrowRight, BookOpen, Code2, Info } from 'lucide-react';
import CodeBlock from './CodeBlock.jsx';
import { TUTORIAL_SECTIONS } from '../data/slapchopData.js';

export default function TutorialView({ onNavigate, onTryInEditor }) {
  const [activeId, setActiveId] = useState(TUTORIAL_SECTIONS[0].id);

  const scrollToSection = (id) => {
    setActiveId(id);
    const el = document.getElementById(`tutorial-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-2xl border border-[#E7DFD5] bg-[#FFFDF9] p-6 shadow-xs sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#2F7D4E]/10 px-3 py-1 text-xs font-semibold text-[#2F7D4E]">
          <BookOpen className="h-3.5 w-3.5" />
          Week 1 Language Reference
        </div>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1C1917] sm:text-4xl">
          SlapChop (.coci) Tutorial
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#57534E] sm:text-base">
          Learn the exact syntax supported by <code className="rounded bg-[#EFE8DE] px-1.5 py-0.5 font-mono text-xs font-semibold">slapchop.g4</code> and{' '}
          <code className="rounded bg-[#EFE8DE] px-1.5 py-0.5 font-mono text-xs font-semibold">slapchopCustomVisitor.java</code>.
          Every recipe below can be loaded directly into the Editor and executed against the live backend.
        </p>

        <div className="mt-5 flex gap-2 overflow-x-auto pb-1 lg:hidden">
          {TUTORIAL_SECTIONS.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => scrollToSection(section.id)}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeId === section.id
                  ? 'bg-[#D94826] text-white'
                  : 'border border-[#E7DFD5] bg-[#FAF7F2] text-[#44403C]'
              }`}
            >
              {section.number}. {section.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 rounded-2xl border border-[#E7DFD5] bg-[#FFFDF9] p-4 shadow-xs">
            <p className="px-2.5 pb-2 text-xs font-bold uppercase tracking-wider text-[#6B625B]">
              Contents
            </p>
            <nav className="space-y-1" aria-label="Tutorial Sections">
              {TUTORIAL_SECTIONS.map((section) => {
                const isActive = activeId === section.id;
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => scrollToSection(section.id)}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#D94826]/10 font-semibold text-[#D94826]'
                        : 'text-[#44403C] hover:bg-[#FAF7F2]'
                    }`}
                  >
                    <span className="font-mono text-xs opacity-75">{section.number}</span>
                    <span className="truncate">{section.title}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        <div className="space-y-8 lg:col-span-9">
          {TUTORIAL_SECTIONS.map((section) => (
            <article
              key={section.id}
              id={`tutorial-${section.id}`}
              className="scroll-mt-24 rounded-2xl border border-[#E7DFD5] bg-[#FFFDF9] p-6 shadow-xs sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D94826] font-mono text-xs font-bold text-white">
                    {section.number}
                  </span>
                  <h2 className="text-xl font-bold text-[#1C1917] sm:text-2xl">
                    {section.title}
                  </h2>
                </div>
                <span className="rounded-md border border-[#E7DFD5] bg-[#FAF7F2] px-2.5 py-1 font-mono text-xs font-medium text-[#6B625B]">
                  {section.badge}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#44403C] sm:text-base">
                {section.summary}
              </p>

              <ul className="mt-4 space-y-2 text-sm text-[#44403C]">
                {section.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D94826]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {section.callout && (
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-300/70 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950 sm:text-sm">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                  <p>{section.callout}</p>
                </div>
              )}

              {section.referenceTable && (
                <div className="mt-5 overflow-x-auto rounded-xl border border-[#E7DFD5]">
                  <table className="min-w-full divide-y divide-[#E7DFD5] text-left text-xs sm:text-sm">
                    <thead className="bg-[#FAF7F2] font-semibold text-[#1C1917]">
                      <tr>
                        {section.referenceTable.headers.map((header) => (
                          <th key={header} className="px-4 py-2.5">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFE8DE] bg-white">
                      {section.referenceTable.rows.map((row) => (
                        <tr key={row[0]}>
                          <td className="px-4 py-2.5 font-mono font-semibold text-[#D94826]">
                            {row[0]}
                          </td>
                          <td className="px-4 py-2.5 text-[#44403C]">{row[1]}</td>
                          <td className="px-4 py-2.5 font-mono text-[#1C1917]">{row[2]}</td>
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
                />
              </div>
            </article>
          ))}

          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#D94826]/25 bg-[#D94826]/5 p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold text-[#1C1917]">Ready to cook your own script?</h3>
              <p className="text-sm text-[#57534E]">
                Jump into the Editor with the preloaded <code className="font-mono">test.coci</code>{' '}
                demo or write custom <code className="font-mono">.coci</code> code.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('editor')}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#D94826] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#B8391B]"
            >
              <Code2 className="h-4 w-4" />
              Go to Editor
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
