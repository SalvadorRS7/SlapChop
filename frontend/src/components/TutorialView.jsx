import { useState } from 'react';
import {
  AlertTriangle,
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

const ANATOMY_TONE_CLASSES = {
  comment: 'border-[#64748B]/40 bg-[#64748B]/10 text-[#94A3B8]',
  terminator: 'border-[#F59E0B]/40 bg-[#F59E0B]/10 text-[#F59E0B]',
  delimiter: 'border-[#F472B6]/40 bg-[#F472B6]/10 text-[#F472B6]',
  type: 'border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8]',
  boolean: 'border-[#C084FC]/40 bg-[#C084FC]/10 text-[#C084FC]',
  operator: 'border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8]',
  keyword: 'border-[#FF551A]/40 bg-[#FF551A]/10 text-[#FF551A]',
  number: 'border-[#F59E0B]/40 bg-[#F59E0B]/10 text-[#F59E0B]',
};

export default function TutorialView({ onTryInEditor }) {
  const [activeChapterId, setActiveChapterId] = useState(TUTORIAL_CHAPTERS[0].id);
  const [chapterCodes, setChapterCodes] = useState(() =>
    Object.fromEntries(TUTORIAL_CHAPTERS.map((ch) => [ch.id, ch.code]))
  );
  const [chapterInputs, setChapterInputs] = useState(() =>
    Object.fromEntries(TUTORIAL_CHAPTERS.map((ch) => [ch.id, ch.sampleInput || '']))
  );
  const [consoleState, setConsoleState] = useState({
    loading: false,
    chapterId: null,
    output: '',
    error: '',
    durationMs: null,
  });

  const activeChapter =
    TUTORIAL_CHAPTERS.find((ch) => ch.id === activeChapterId) || TUTORIAL_CHAPTERS[0];
  const currentCode = chapterCodes[activeChapter.id] ?? activeChapter.code;
  const currentInput = chapterInputs[activeChapter.id] ?? '';

  const selectChapter = (chapter, shouldScroll = false) => {
    setActiveChapterId(chapter.id);
    if (shouldScroll) {
      const el = document.getElementById(`cap-${chapter.id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleRestoreChapter = () => {
    setChapterCodes((prev) => ({ ...prev, [activeChapter.id]: activeChapter.code }));
    setChapterInputs((prev) => ({
      ...prev,
      [activeChapter.id]: activeChapter.sampleInput || '',
    }));
    setConsoleState({
      loading: false,
      chapterId: null,
      output: '',
      error: '',
      durationMs: null,
    });
  };

  const handleRunChapter = async () => {
    if (consoleState.loading) return;
    const targetId = activeChapter.id;
    setConsoleState({
      loading: true,
      chapterId: targetId,
      output: '',
      error: '',
      durationMs: null,
    });
    const started = performance.now();

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: currentCode,
          input: currentInput,
        }),
      });
      const data = await response.json();
      setConsoleState({
        loading: false,
        chapterId: targetId,
        output: typeof data.output === 'string' ? data.output : '',
        error: typeof data.error === 'string' ? data.error : '',
        durationMs: Math.round(performance.now() - started),
      });
    } catch (err) {
      setConsoleState({
        loading: false,
        chapterId: targetId,
        output: '',
        error: `No se pudo conectar con ${API_URL}. (${err.message})`,
        durationMs: Math.round(performance.now() - started),
      });
    }
  };

  const showResult = consoleState.chapterId === activeChapter.id && !consoleState.loading;

  return (
    <div className="mx-auto max-w-[1600px]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Panel izquierdo (7 cols): Documentación estructurada */}
        <div className="border-b border-[#232730] lg:col-span-7 lg:border-r lg:border-b-0">
          <div className="border-b border-[#232730] bg-[#121419] px-4 py-6 sm:px-8">
            <p className="font-mono text-xs font-semibold tracking-widest text-[#FF551A] uppercase">
              DOCUMENTACIÓN INTERACTIVA // SLAPCHOP (.COCI)
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#F4F3EF]">
              Referencia del Lenguaje y Gramática
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9CA3AF]">
              Recorre los 7 capítulos basados en <code className="font-mono text-[#38BDF8]">slapchop.g4</code>.
              Al seleccionar cualquier capítulo, su código se sincroniza automáticamente con el
              banco interactivo de la derecha para editarlo y ejecutarlo en vivo.
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {TUTORIAL_CHAPTERS.map((ch) => {
                const isSelected = ch.id === activeChapter.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => selectChapter(ch, true)}
                    className={`rounded-sm border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                      isSelected
                        ? 'border-[#FF551A] bg-[#FF551A] text-[#0B0C0E]'
                        : 'border-[#232730] bg-[#0B0C0E] text-[#9CA3AF] hover:border-[#38BDF8] hover:text-[#F4F3EF]'
                    }`}
                  >
                    {ch.indexTag.split(' ')[0]} {ch.title.split(' ')[0]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-[#232730]">
            {TUTORIAL_CHAPTERS.map((chapter) => {
              const isSelected = chapter.id === activeChapter.id;
              return (
                <section
                  key={chapter.id}
                  id={`cap-${chapter.id}`}
                  onClick={() => selectChapter(chapter, false)}
                  className={`scroll-mt-16 border-l-2 px-4 py-7 transition-colors sm:px-8 ${
                    isSelected
                      ? 'border-l-[#FF551A] bg-[#121419]/60'
                      : 'border-l-transparent hover:bg-[#121419]/30'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold tracking-wider text-[#FF551A]">
                      {chapter.indexTag}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        selectChapter(chapter, false);
                      }}
                      className={`rounded-sm border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                        isSelected
                          ? 'border-[#10B981]/50 bg-[#10B981]/10 text-[#10B981]'
                          : 'border-[#232730] bg-[#0B0C0E] text-[#9CA3AF] hover:border-[#FF551A] hover:text-[#FF551A]'
                      }`}
                    >
                      {isSelected ? '● Activo en banco' : 'Cargar en el banco interactivo'}
                    </button>
                  </div>

                  <h2 className="mt-2 text-xl font-bold text-[#F4F3EF] sm:text-2xl">
                    {chapter.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#D1D5DB]">{chapter.summary}</p>

                  <ul className="mt-4 space-y-2 text-sm text-[#9CA3AF]">
                    {chapter.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 bg-[#FF551A]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Anatomía visual de sintaxis */}
                  <div className="mt-5 border border-[#232730] bg-[#0B0C0E] p-3.5">
                    <p className="mb-2.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#6B7280]">
                      Anatomía de Sintaxis
                    </p>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {chapter.anatomy.map((item) => (
                        <div
                          key={item.token}
                          className="border border-[#232730] bg-[#121419] p-2.5"
                        >
                          <span
                            className={`inline-block rounded-sm border px-2 py-0.5 font-mono text-xs font-bold ${
                              ANATOMY_TONE_CLASSES[item.tone] || ANATOMY_TONE_CLASSES.operator
                            }`}
                          >
                            {item.token}
                          </span>
                          <p className="mt-1.5 text-xs leading-snug text-[#9CA3AF]">
                            {item.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {chapter.table && (
                    <div className="mt-5 overflow-x-auto border border-[#232730]">
                      <table className="min-w-full divide-y divide-[#232730] text-left font-mono text-xs">
                        <thead className="bg-[#121419] text-[#9CA3AF]">
                          <tr>
                            {chapter.table.headers.map((header) => (
                              <th key={header} className="px-3.5 py-2.5 font-semibold">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#232730] bg-[#0B0C0E]">
                          {chapter.table.rows.map((row) => (
                            <tr key={row[0]}>
                              <td className="px-3.5 py-2 font-bold text-[#38BDF8]">{row[0]}</td>
                              <td className="px-3.5 py-2 text-[#D1D5DB]">{row[1]}</td>
                              <td className="px-3.5 py-2 text-[#10B981]">{row[2]}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {chapter.note && (
                    <div className="mt-4 flex items-start gap-2.5 border border-[#F59E0B]/35 bg-[#F59E0B]/8 p-3 text-xs leading-relaxed text-[#FDE68A]">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                      <p>{chapter.note}</p>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </div>

        {/* Panel derecho (5 cols, sticky): Mini-editor + consola sincronizada */}
        <aside className="bg-[#0D0F13] lg:col-span-5">
          <div className="flex flex-col lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#232730] bg-[#121419] px-4 py-2.5">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#FF551A]">
                  BANCO INTERACTIVO // {activeChapter.indexTag}
                </p>
                <p className="font-mono text-xs font-semibold text-[#F4F3EF]">
                  {activeChapter.filename}
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleRestoreChapter}
                  title="Restaurar ejemplo del capítulo"
                  className="inline-flex items-center gap-1 rounded-sm border border-[#232730] bg-[#0B0C0E] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#9CA3AF] hover:text-[#F4F3EF]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Restaurar
                </button>

                <button
                  type="button"
                  onClick={() => onTryInEditor(currentCode, currentInput)}
                  className="inline-flex items-center gap-1 rounded-sm border border-[#232730] bg-[#0B0C0E] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#38BDF8] hover:border-[#38BDF8]"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  Abrir en Editor
                </button>

                <button
                  type="button"
                  onClick={handleRunChapter}
                  disabled={consoleState.loading}
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[#FF551A] px-3 py-1.5 font-mono text-xs font-bold text-[#0B0C0E] hover:bg-[#FF6E3D] disabled:opacity-60"
                >
                  {consoleState.loading ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Ejecutando
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Ejecutar
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="min-h-[250px] flex-1 overflow-hidden border-b border-[#232730]">
              <CociCodeEditor
                value={currentCode}
                onChange={(next) =>
                  setChapterCodes((prev) => ({ ...prev, [activeChapter.id]: next }))
                }
                onRun={handleRunChapter}
                ariaLabel={`Mini-editor del capítulo ${activeChapter.title}`}
                className="h-full"
                minHeightClass="min-h-[250px]"
              />
            </div>

            <div className="border-b border-[#232730] bg-[#121419] px-4 py-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="tutorial-stdin"
                  className="font-mono text-[11px] font-semibold text-[#9CA3AF]"
                >
                  Entrada Estándar (<code className="text-[#38BDF8]">ponsarten()</code>):
                </label>
                <input
                  id="tutorial-stdin"
                  type="text"
                  value={currentInput.replace(/\n/g, '\\n')}
                  onChange={(e) =>
                    setChapterInputs((prev) => ({
                      ...prev,
                      [activeChapter.id]: e.target.value.replace(/\\n/g, '\n'),
                    }))
                  }
                  placeholder="Opcional (ej. 42)"
                  className="w-44 rounded-sm border border-[#232730] bg-[#0B0C0E] px-2.5 py-1 font-mono text-xs text-[#F4F3EF] placeholder-[#4B5563] focus:border-[#FF551A] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex h-52 shrink-0 flex-col bg-[#0B0C0E]">
              <div className="flex items-center justify-between border-b border-[#232730] bg-[#121419] px-4 py-2 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#9CA3AF]">
                  <Terminal className="h-3.5 w-3.5 text-[#10B981]" />
                  CONSOLA DEL CAPÍTULO
                </span>
                <div className="flex items-center gap-2">
                  {consoleState.durationMs !== null && (
                    <span className="text-[#6B7280]">{consoleState.durationMs} ms</span>
                  )}
                  {consoleState.loading ? (
                    <span className="text-[#F59E0B]">EJECUTANDO</span>
                  ) : showResult && consoleState.error ? (
                    <span className="inline-flex items-center gap-1 text-red-400">
                      <AlertTriangle className="h-3 w-3" />
                      ERROR
                    </span>
                  ) : showResult ? (
                    <span className="inline-flex items-center gap-1 text-[#10B981]">
                      <CheckCircle2 className="h-3 w-3" />
                      HTTP 200 • OK
                    </span>
                  ) : (
                    <span className="text-[#6B7280]">LISTO</span>
                  )}
                </div>
              </div>

              <div className="ide-scroll flex-1 overflow-y-auto p-3 font-mono text-xs">
                {!showResult && !consoleState.loading && (
                  <p className="text-[#6B7280]">
                    Edita el ejemplo de <span className="text-[#F4F3EF]">{activeChapter.filename}</span> y
                    pulsa &laquo;Ejecutar&raquo; para probarlo contra la JVM.
                  </p>
                )}
                {showResult && consoleState.output && (
                  <pre className="whitespace-pre-wrap leading-relaxed text-[#10B981]">
                    {consoleState.output}
                  </pre>
                )}
                {showResult && consoleState.error && (
                  <pre className="mt-2 whitespace-pre-wrap border border-red-500/40 bg-red-950/30 p-2 text-red-300">
                    {consoleState.error}
                  </pre>
                )}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
