import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  FileCode2,
  FolderOpen,
  Loader2,
  Play,
  Plus,
  RotateCcw,
  Terminal,
  Trash2,
} from 'lucide-react';
import { API_URL, IDE_RECIPES, KEYWORD_PILLS } from '../data/slapchopData.js';
import CociCodeEditor from './CociCodeEditor.jsx';

export default function EditorView({ externalSnippet }) {
  const editorRef = useRef(null);

  const [filesState, setFilesState] = useState(() =>
    Object.fromEntries(IDE_RECIPES.map((file) => [file.id, { code: file.code, input: file.input }]))
  );
  const [customFile, setCustomFile] = useState(null);
  const [activeFileId, setActiveFileId] = useState(IDE_RECIPES[0].id);
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState({
    hasRun: false,
    output: '',
    error: '',
    durationMs: null,
    networkError: false,
  });

  useEffect(() => {
    if (!externalSnippet) return;
    const customId = 'codigo_cargado.coci';
    setCustomFile({
      id: customId,
      name: 'codigo_cargado.coci',
      tag: 'Cargado',
      code: externalSnippet.code,
      input: externalSnippet.input || '',
    });
    setFilesState((prev) => ({
      ...prev,
      [customId]: {
        code: externalSnippet.code,
        input: externalSnippet.input || '',
      },
    }));
    setActiveFileId(customId);
    setResult({
      hasRun: false,
      output: '',
      error: '',
      durationMs: null,
      networkError: false,
    });
  }, [externalSnippet]);

  const allFiles = useMemo(
    () => (customFile ? [customFile, ...IDE_RECIPES] : IDE_RECIPES),
    [customFile]
  );

  const activeFile = allFiles.find((f) => f.id === activeFileId) || IDE_RECIPES[0];
  const currentBuffer = filesState[activeFile.id] || {
    code: activeFile.code,
    input: activeFile.input,
  };

  const lineCount = useMemo(
    () => Math.max(1, currentBuffer.code.split('\n').length),
    [currentBuffer.code]
  );

  const updateCurrentCode = (nextCode) => {
    setFilesState((prev) => ({
      ...prev,
      [activeFile.id]: { ...currentBuffer, code: nextCode },
    }));
  };

  const updateCurrentInput = (nextInput) => {
    setFilesState((prev) => ({
      ...prev,
      [activeFile.id]: { ...currentBuffer, input: nextInput },
    }));
  };

  const handleClear = () => {
    setResult({
      hasRun: false,
      output: '',
      error: '',
      durationMs: null,
      networkError: false,
    });
  };

  const handleRestore = () => {
    setFilesState((prev) => ({
      ...prev,
      [activeFile.id]: { code: activeFile.code, input: activeFile.input },
    }));
    handleClear();
  };

  const handleInsertPill = (snippet) => {
    const el = editorRef.current;
    const code = currentBuffer.code;
    if (!el) {
      updateCurrentCode(
        code.endsWith('\n') || code.length === 0 ? `${code}${snippet}` : `${code}\n${snippet}`
      );
      return;
    }

    const start = el.selectionStart ?? code.length;
    const end = el.selectionEnd ?? code.length;
    const nextCode = `${code.slice(0, start)}${snippet}${code.slice(end)}`;
    updateCurrentCode(nextCode);

    requestAnimationFrame(() => {
      el.focus();
      const caret = start + snippet.length;
      el.selectionStart = caret;
      el.selectionEnd = caret;
    });
  };

  const handleRun = async () => {
    if (isRunning) return;
    setIsRunning(true);
    const started = performance.now();

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: currentBuffer.code, input: currentBuffer.input }),
      });
      const payload = await response.json();
      setResult({
        hasRun: true,
        output: typeof payload.output === 'string' ? payload.output : '',
        error: typeof payload.error === 'string' ? payload.error : '',
        durationMs: Math.round(performance.now() - started),
        networkError: false,
      });
    } catch (err) {
      setResult({
        hasRun: true,
        output: '',
        error: `No se pudo conectar con ${API_URL}. (${err.message})`,
        durationMs: Math.round(performance.now() - started),
        networkError: true,
      });
    } finally {
      setIsRunning(false);
    }
  };

  const hasError = result.hasRun && result.error.length > 0;
  const isSuccess = result.hasRun && result.error.length === 0;

  return (
    <div className="flex w-full flex-col bg-white lg:h-[calc(100vh-3.5rem)] lg:overflow-hidden">
      {/* Barra superior del IDE */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 lg:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 font-mono text-xs font-semibold text-[#0A2540]">
            {activeFile.name}
          </span>
          <span className="hidden h-4 w-px bg-[#E2E8F0] sm:inline-block" />
          <span className="hidden font-mono text-[11px] font-semibold text-[#64748B] xl:inline">
            Insertar:
          </span>
          {KEYWORD_PILLS.map((pill) => (
            <button
              key={pill.label}
              type="button"
              title={pill.hint}
              onClick={() => handleInsertPill(pill.snippet)}
              className="inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 font-mono text-xs font-medium text-[#0A2540] transition-all active:scale-[0.98] hover:border-[#0284C7] hover:text-[#0284C7]"
            >
              <Plus className="h-3 w-3 opacity-60" />
              {pill.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleRestore}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-[#425466] transition-all active:scale-[0.98] hover:bg-[#F1F5F9] hover:text-[#0A2540]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restaurar
          </button>

          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-[#425466] transition-all active:scale-[0.98] hover:bg-[#F1F5F9] hover:text-[#0A2540]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Limpiar
          </button>

          <button
            type="button"
            onClick={handleRun}
            disabled={isRunning}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#E85D3F] px-4 py-1.5 text-xs font-semibold text-white transition-all active:scale-[0.98] hover:bg-[#D14A2D] disabled:opacity-60"
          >
            {isRunning ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Ejecutando...
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                Ejecutar (Ctrl+Enter)
              </>
            )}
          </button>
        </div>
      </div>

      {/* Layout IDE de 3 paneles: 220px | 1fr | 420px */}
      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[220px_1fr_420px] lg:overflow-hidden">
        {/* Izquierda (220px): Explorador de recetas */}
        <aside
          aria-label="Explorador de recetas .coci"
          className="border-b border-[#E2E8F0] bg-[#F6F9FC] lg:overflow-y-auto lg:border-r lg:border-b-0"
        >
          <div className="flex items-center gap-2 border-b border-[#E2E8F0] px-3.5 py-2.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
            <FolderOpen className="h-3.5 w-3.5 text-[#E85D3F]" />
            Recetas (.coci)
          </div>

          <div className="divide-y divide-[#E2E8F0]/70">
            {allFiles.map((file) => {
              const selected = file.id === activeFile.id;
              return (
                <button
                  key={file.id}
                  type="button"
                  onClick={() => setActiveFileId(file.id)}
                  className="relative flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left transition-colors active:scale-[0.99]"
                >
                  {selected && (
                    <>
                      <motion.span
                        layoutId="ide-active-file"
                        transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                        className="absolute inset-0 bg-white"
                      />
                      <span className="absolute top-0 bottom-0 left-0 w-0.5 bg-[#E85D3F]" />
                    </>
                  )}
                  <FileCode2
                    className={`relative z-10 h-3.5 w-3.5 shrink-0 ${
                      selected ? 'text-[#E85D3F]' : 'text-[#0284C7]'
                    }`}
                  />
                  <div className="relative z-10 min-w-0">
                    <p
                      className={`truncate font-mono text-xs font-semibold ${
                        selected ? 'text-[#0A2540]' : 'text-[#425466]'
                      }`}
                    >
                      {file.name}
                    </p>
                    <p className="truncate font-mono text-[10px] text-[#64748B]">{file.tag}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Centro (1fr): Editor de código .coci */}
        <section className="flex min-h-[360px] flex-col overflow-hidden border-b border-[#E2E8F0] bg-[#0A2540] lg:min-h-0 lg:border-r lg:border-b-0">
          <CociCodeEditor
            ref={editorRef}
            value={currentBuffer.code}
            onChange={updateCurrentCode}
            onRun={handleRun}
            ariaLabel="Editor de código SlapChop"
            className="min-h-0 flex-1"
            minHeightClass="min-h-[320px]"
          />

          <div className="flex h-7 shrink-0 items-center justify-between border-t border-white/10 bg-[#071A2E] px-4 font-mono text-[11px] text-[#94A3B8]">
            <span>UTF-8 • Gramática slapchop.g4</span>
            <span>{lineCount} líneas • Ctrl+Enter para ejecutar</span>
          </div>
        </section>

        {/* Derecha (420px): Consola Java acoplada + Entrada Estándar */}
        <section className="flex min-h-[320px] flex-col overflow-hidden bg-white lg:min-h-0">
          <div className="flex min-h-0 flex-1 flex-col bg-[#0F172A] text-white">
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-[#0A2540] px-4 py-2.5 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#E2E8F0]">
                <Terminal className="h-3.5 w-3.5 text-[#38BDF8]" />
                Consola Java
              </span>

              <div className="flex items-center gap-2">
                {result.durationMs !== null && (
                  <span className="text-[#94A3B8]">{result.durationMs} ms</span>
                )}
                {isRunning ? (
                  <span className="text-[#FBBF24]">Ejecutando...</span>
                ) : hasError ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-red-400">
                    <AlertCircle className="h-3 w-3" />
                    {result.networkError ? 'Sin conexión' : 'Error'}
                  </span>
                ) : isSuccess ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-[#16A34A]">
                    <CheckCircle2 className="h-3 w-3" />
                    200 OK
                  </span>
                ) : (
                  <span className="text-[#64748B]">Listo</span>
                )}
              </div>
            </div>

            <div className="navy-scroll min-h-0 flex-1 space-y-3 overflow-y-auto p-4 font-mono text-xs">
              <AnimatePresence mode="wait">
                {!result.hasRun && !isRunning && (
                  <motion.p
                    key="ide-idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-[#64748B]"
                  >
                    Pulsa &laquo;Ejecutar&raquo; para analizar y ejecutar {activeFile.name} en el
                    servidor Java.
                  </motion.p>
                )}

                {result.hasRun && !isRunning && (
                  <motion.div
                    key={`ide-out-${result.durationMs}-${hasError}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-3"
                  >
                    {(result.output.length > 0 || isSuccess) && (
                      <section aria-label="Salida estándar" className="space-y-1.5">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#16A34A]">
                          Salida estándar (System.out)
                        </p>
                        <pre className="whitespace-pre-wrap break-words rounded border border-white/10 bg-[#0A2540] p-3 leading-relaxed text-[#34D399]">
                          {result.output.length > 0
                            ? result.output
                            : '(El programa finalizó sin imprimir líneas)'}
                        </pre>
                      </section>
                    )}

                    {hasError && (
                      <section
                        aria-label="Diagnóstico de error"
                        role="alert"
                        className="space-y-1.5 rounded border border-red-500/40 bg-red-950/40 p-3"
                      >
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-red-300">
                          {result.networkError
                            ? 'Error de conexión'
                            : 'Error ANTLR4 / Ejecución'}
                        </p>
                        <pre className="whitespace-pre-wrap break-words leading-relaxed text-red-200">
                          {result.error}
                        </pre>
                      </section>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="shrink-0 border-t border-[#E2E8F0] bg-[#F6F9FC] p-4">
            <label
              htmlFor="editor-stdin"
              className="mb-1.5 block text-xs font-semibold text-[#0A2540]"
            >
              Entrada Estándar (<code className="font-mono text-[#0284C7]">ponsarten()</code>)
            </label>
            <textarea
              id="editor-stdin"
              rows={3}
              value={currentBuffer.input}
              onChange={(e) => updateCurrentInput(e.target.value)}
              spellCheck={false}
              placeholder="Valores opcionales separados por línea (ej. 21)"
              className="w-full resize-none rounded-lg border border-[#E2E8F0] bg-white p-2.5 font-mono text-xs text-[#0A2540] placeholder-[#94A3B8] focus:border-[#0284C7] focus:outline-none"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
