import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  Info,
  Loader2,
  Play,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import { API_URL, TUTORIAL_CHAPTERS } from '../data/slapchopData.js';
import CociCodeEditor from './CociCodeEditor.jsx';
import SpotlightCard from './SpotlightCard.jsx';

export default function TutorialView({ onTryInEditor }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [chapterCodes, setChapterCodes] = useState(() =>
    Object.fromEntries(TUTORIAL_CHAPTERS.map((ch) => [ch.id, ch.code]))
  );
  const [chapterInputs, setChapterInputs] = useState(() =>
    Object.fromEntries(TUTORIAL_CHAPTERS.map((ch) => [ch.id, ch.sampleInput || '']))
  );
  const [sandboxRun, setSandboxRun] = useState({
    loading: false,
    chapterId: null,
    output: '',
    error: '',
    durationMs: null,
  });

  const chapter = TUTORIAL_CHAPTERS[activeIndex];
  const currentCode = chapterCodes[chapter.id] ?? chapter.code;
  const currentInput = chapterInputs[chapter.id] ?? '';

  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < TUTORIAL_CHAPTERS.length - 1;

  const handleRestoreChapter = () => {
    setChapterCodes((prev) => ({ ...prev, [chapter.id]: chapter.code }));
    setChapterInputs((prev) => ({ ...prev, [chapter.id]: chapter.sampleInput || '' }));
    setSandboxRun({ loading: false, chapterId: null, output: '', error: '', durationMs: null });
  };

  const handleRunSandbox = async () => {
    if (sandboxRun.loading) return;
    const targetId = chapter.id;
    setSandboxRun({ loading: true, chapterId: targetId, output: '', error: '', durationMs: null });
    const started = performance.now();

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: currentCode, input: currentInput }),
      });
      const payload = await response.json();
      setSandboxRun({
        loading: false,
        chapterId: targetId,
        output: typeof payload.output === 'string' ? payload.output : '',
        error: typeof payload.error === 'string' ? payload.error : '',
        durationMs: Math.round(performance.now() - started),
      });
    } catch (err) {
      setSandboxRun({
        loading: false,
        chapterId: targetId,
        output: '',
        error: `No se pudo conectar con ${API_URL}. (${err.message})`,
        durationMs: Math.round(performance.now() - started),
      });
    }
  };

  const showResult = sandboxRun.chapterId === chapter.id && !sandboxRun.loading;

  return (
    <div className="mx-auto w-full max-w-[1440px] px-6 py-8 lg:px-10 lg:py-10">
      {/* Layout de 3 columnas de ancho completo estilo Stripe Docs */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[240px_1fr_440px]">
        {/* Columna izquierda (240px, fija): Capítulos 01 a 07 */}
        <aside className="lg:sticky lg:top-20">
          <div className="mb-4 px-2">
            <h1 className="text-lg font-extrabold tracking-tight text-[#0A2540]">
              Documentación
            </h1>
            <p className="mt-0.5 text-xs text-[#425466]">
              Referencia oficial de SlapChop (.coci)
            </p>
          </div>

          <nav
            className="space-y-0.5 border-l border-[#E2E8F0]"
            aria-label="Capítulos del tutorial"
          >
            {TUTORIAL_CHAPTERS.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative -ml-px flex w-full items-center gap-2.5 py-2 pr-3 pl-4 text-left text-sm transition-colors active:scale-[0.99] ${
                    selected
                      ? 'font-semibold text-[#0A2540]'
                      : 'text-[#425466] hover:text-[#0A2540]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="tutorial-active-chapter"
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      className="absolute top-0 bottom-0 left-0 w-0.5 bg-[#E85D3F]"
                    />
                  )}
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

          <div className="mt-6 flex items-center gap-2 border-t border-[#E2E8F0] pt-4">
            <button
              type="button"
              disabled={!hasPrev}
              onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
              className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0A2540] transition-all active:scale-[0.98] hover:bg-[#F6F9FC] disabled:cursor-not-allowed disabled:opacity-40"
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
              className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0A2540] transition-all active:scale-[0.98] hover:bg-[#F6F9FC] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Siguiente
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </aside>

        {/* Columna central (1fr): Teoría y tablas de sintaxis */}
        <main className="min-w-0">
          <SpotlightCard
            variant="light"
            className="rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8"
          >
            <div className="relative z-10">
              <AnimatePresence mode="wait">
                <motion.article
                  key={chapter.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  <p className="font-mono text-xs font-semibold text-[#0284C7]">
                    Capítulo {chapter.number} de 0{TUTORIAL_CHAPTERS.length}
                  </p>

                  <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0A2540] sm:text-3xl">
                    {chapter.title}
                  </h2>

                  <p className="mt-3 text-base leading-relaxed text-[#425466]">
                    {chapter.summary}
                  </p>

                  <div className="mt-6 overflow-hidden rounded-lg border border-[#E2E8F0]">
                    <div className="grid grid-cols-3 border-b border-[#E2E8F0] bg-[#F6F9FC] px-4 py-2 font-mono text-[11px] font-semibold text-[#425466]">
                      <span>Elemento</span>
                      <span className="col-span-2">Función en slapchop.g4</span>
                    </div>
                    <div className="divide-y divide-[#E2E8F0]">
                      {chapter.syntaxRows.map((row) => (
                        <div
                          key={row.symbol}
                          className="grid grid-cols-1 gap-1 px-4 py-2.5 text-xs sm:grid-cols-3 sm:items-center"
                        >
                          <code className="font-mono font-semibold text-[#E85D3F]">
                            {row.symbol}
                          </code>
                          <span className="text-[#425466] sm:col-span-2">{row.role}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {chapter.referenceTable && (
                    <div className="mt-6 overflow-x-auto rounded-lg border border-[#E2E8F0]">
                      <table className="min-w-full divide-y divide-[#E2E8F0] text-left font-mono text-xs">
                        <thead className="bg-[#F6F9FC] text-[#425466]">
                          <tr>
                            {chapter.referenceTable.headers.map((header) => (
                              <th key={header} className="px-4 py-2.5 font-semibold">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] bg-white">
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
                    <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-[#E2E8F0] bg-[#F6F9FC] p-3.5 text-xs leading-relaxed text-[#425466]">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
                      <p>{chapter.note}</p>
                    </div>
                  )}

                  <div className="mt-8 flex items-center justify-between border-t border-[#E2E8F0] pt-5">
                    <span className="font-mono text-xs text-[#64748B]">
                      Sincronizado con {chapter.filename} →
                    </span>

                    <button
                      type="button"
                      onClick={() => onTryInEditor(currentCode, currentInput)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E85D3F] transition-transform active:scale-[0.98] hover:underline"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      Abrir en el Editor completo
                    </button>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </SpotlightCard>
        </main>

        {/* Columna derecha (440px, fija): Sandbox .coci vivo */}
        <aside className="lg:sticky lg:top-20">
          <SpotlightCard
            variant="dark"
            className="overflow-hidden rounded-xl border border-[#0A2540]/20 bg-[#0A2540] shadow-lg"
          >
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#071A2E] px-4 py-2.5">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#38BDF8]">
                  Sandbox en Vivo
                </p>
                <p className="font-mono text-xs font-semibold text-white">{chapter.filename}</p>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleRestoreChapter}
                  title="Restaurar código original del capítulo"
                  className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2.5 py-1.5 font-mono text-[11px] font-medium text-[#CBD5E1] transition-all active:scale-[0.98] hover:bg-white/10 hover:text-white"
                >
                  <RotateCcw className="h-3 w-3" />
                  Restaurar
                </button>

                <button
                  type="button"
                  onClick={handleRunSandbox}
                  disabled={sandboxRun.loading}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#E85D3F] px-3 py-1.5 font-mono text-xs font-semibold text-white transition-all active:scale-[0.98] hover:bg-[#D14A2D] disabled:opacity-60"
                >
                  {sandboxRun.loading ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Ejecutando
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3 fill-current" />
                      Ejecutar
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="relative z-10">
              <CociCodeEditor
                value={currentCode}
                onChange={(next) =>
                  setChapterCodes((prev) => ({ ...prev, [chapter.id]: next }))
                }
                onRun={handleRunSandbox}
                ariaLabel={`Sandbox de ${chapter.title}`}
                minHeightClass="min-h-[245px] h-[245px]"
              />
            </div>

            <div className="relative z-10 border-t border-white/10 bg-[#071A2E] px-4 py-2.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="tutorial-sandbox-stdin"
                  className="font-mono text-[11px] font-medium text-[#94A3B8]"
                >
                  Entrada <code className="text-[#38BDF8]">ponsarten()</code>:
                </label>
                <input
                  id="tutorial-sandbox-stdin"
                  type="text"
                  value={currentInput.replace(/\n/g, '\\n')}
                  onChange={(e) =>
                    setChapterInputs((prev) => ({
                      ...prev,
                      [chapter.id]: e.target.value.replace(/\\n/g, '\n'),
                    }))
                  }
                  placeholder="Opcional (ej. 42)"
                  className="w-44 rounded border border-white/15 bg-[#0A2540] px-2.5 py-1 font-mono text-xs text-white placeholder-[#64748B] focus:border-[#38BDF8] focus:outline-none"
                />
              </div>
            </div>

            <div className="relative z-10 border-t border-white/10 bg-[#0F172A] px-4 py-3">
              <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-[#94A3B8]">
                  <Terminal className="h-3.5 w-3.5 text-[#38BDF8]" />
                  Consola Java
                </span>
                <div className="flex items-center gap-2">
                  {sandboxRun.durationMs !== null && (
                    <span className="text-[#64748B]">{sandboxRun.durationMs} ms</span>
                  )}
                  {sandboxRun.loading ? (
                    <span className="text-[#FBBF24]">Procesando...</span>
                  ) : showResult && sandboxRun.error ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-red-400">
                      <AlertCircle className="h-3 w-3" />
                      Error
                    </span>
                  ) : showResult ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-[#16A34A]">
                      <CheckCircle2 className="h-3 w-3" />
                      200 OK
                    </span>
                  ) : (
                    <span className="text-[#64748B]">Listo</span>
                  )}
                </div>
              </div>

              <AnimatePresence mode="wait">
                {!showResult && !sandboxRun.loading && (
                  <motion.p
                    key="sb-idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="font-mono text-xs text-[#64748B]"
                  >
                    Edita el código del capítulo y pulsa &laquo;Ejecutar&raquo; o Ctrl+Enter.
                  </motion.p>
                )}

                {showResult && (
                  <motion.div
                    key={`sb-res-${chapter.id}-${sandboxRun.durationMs}`}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                  >
                    {sandboxRun.output && (
                      <pre className="navy-scroll max-h-40 overflow-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#34D399]">
                        {sandboxRun.output}
                      </pre>
                    )}
                    {sandboxRun.error && (
                      <pre className="mt-1.5 whitespace-pre-wrap rounded border border-red-500/30 bg-red-950/40 p-2 font-mono text-xs text-red-300">
                        {sandboxRun.error}
                      </pre>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </SpotlightCard>
        </aside>
      </div>
    </div>
  );
}
