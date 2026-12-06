import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Eraser,
  FileCode2,
  FolderOpen,
  Loader2,
  Play,
  Plus,
  RotateCcw,
  Terminal,
  Trash2,
  Upload,
} from 'lucide-react';
import { API_URL, IDE_RECIPES, KEYWORD_PILLS } from '../data/slapchopData.js';
import { parseErrorLine } from '../utils/cociHighlighter.js';
import CociCodeEditor from './CociCodeEditor.jsx';

export default function EditorView({ externalRequest }) {
  const editorRef = useRef(null);
  const fileInputRef = useRef(null);

  const [filesState, setFilesState] = useState(() =>
    Object.fromEntries(IDE_RECIPES.map((file) => [file.id, { code: file.code, input: file.input }]))
  );
  const [customFile, setCustomFile] = useState(null);
  const [activeFileId, setActiveFileId] = useState(IDE_RECIPES[0].id);
  const [isRunning, setIsRunning] = useState(false);
  const [activeErrorLine, setActiveErrorLine] = useState(null);
  const [result, setResult] = useState({
    runId: 0,
    hasRun: false,
    output: '',
    error: '',
    durationMs: null,
    networkError: false,
  });

  useEffect(() => {
    if (!externalRequest) return;

    setActiveErrorLine(null);
    if (externalRequest.kind === 'recipe') {
      setActiveFileId(externalRequest.recipeId);
      setResult((prev) => ({
        runId: prev.runId,
        hasRun: false,
        output: '',
        error: '',
        durationMs: null,
        networkError: false,
      }));
      return;
    }

    const customId = 'codigo_cargado.coci';
    setCustomFile({
      id: customId,
      name: 'codigo_cargado.coci',
      tag: 'Cargado',
      code: externalRequest.code,
      input: externalRequest.input || '',
    });
    setFilesState((prev) => ({
      ...prev,
      [customId]: {
        code: externalRequest.code,
        input: externalRequest.input || '',
      },
    }));
    setActiveFileId(customId);
    setResult((prev) => ({
      runId: prev.runId,
      hasRun: false,
      output: '',
      error: '',
      durationMs: null,
      networkError: false,
    }));
  }, [externalRequest]);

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
    setActiveErrorLine(null);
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

  const handleSelectFile = (fileId) => {
    setActiveFileId(fileId);
    setActiveErrorLine(null);
  };

  const handleClear = () => {
    setActiveErrorLine(null);
    setResult((prev) => ({
      runId: prev.runId,
      hasRun: false,
      output: '',
      error: '',
      durationMs: null,
      networkError: false,
    }));
  };

  const handleClearEditor = () => {
    updateCurrentCode('');
  };

  const handleRestore = () => {
    setFilesState((prev) => ({
      ...prev,
      [activeFile.id]: { code: activeFile.code, input: activeFile.input },
    }));
    handleClear();
  };

  const handleImportFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const content = await file.text();
      const importId = 'importado.coci';
      setCustomFile({
        id: importId,
        name: file.name,
        tag: 'Importado',
        code: content,
        input: '',
      });
      setFilesState((prev) => ({
        ...prev,
        [importId]: { code: content, input: '' },
      }));
      setActiveFileId(importId);
      handleClear();
    } finally {
      event.target.value = '';
    }
  };

  const handleExportFile = () => {
    const rawName = (activeFile?.name || '').trim().replace(/\.txt$/i, '');
    const exportName = rawName
      ? rawName.toLowerCase().endsWith('.coci')
        ? rawName
        : `${rawName}.coci`
      : 'programa.coci';

    const blob = new Blob([currentBuffer.code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = exportName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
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
      const nextError = typeof payload.error === 'string' ? payload.error : '';
      const nextOutput = typeof payload.output === 'string' ? payload.output : '';
      const parsedLine = nextError ? parseErrorLine(nextError) : null;

      setActiveErrorLine(parsedLine);
      setResult((prev) => ({
        runId: prev.runId + 1,
        hasRun: true,
        output: nextOutput,
        error: nextError,
        durationMs: Math.round(performance.now() - started),
        networkError: false,
      }));
    } catch (err) {
      setActiveErrorLine(null);
      setResult((prev) => ({
        runId: prev.runId + 1,
        hasRun: true,
        output: '',
        error: `No se pudo conectar con ${API_URL}. (${err.message})`,
        durationMs: Math.round(performance.now() - started),
        networkError: true,
      }));
    } finally {
      setIsRunning(false);
    }
  };

  const hasError = result.hasRun && result.error.length > 0;
  const isSuccess = result.hasRun && result.error.length === 0;

  return (
    <div className="flex w-full flex-col bg-[#08090A] lg:h-[calc(100vh-3.5rem)] lg:overflow-hidden">
      <input
        ref={fileInputRef}
        type="file"
        accept=".coci,.txt"
        onChange={handleImportFile}
        className="hidden"
        aria-label="Seleccionar archivo .coci para importar"
      />

      {/* Barra superior del workbench Linear */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] bg-[#0B0C0E] px-4 py-2 lg:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono text-xs font-medium text-[#F7F8F8]">
            {activeFile.name}
          </span>
          <span className="hidden h-4 w-px bg-white/[0.08] sm:inline-block" />
          <span className="hidden font-mono text-[11px] text-[#525866] xl:inline">
            Insertar:
          </span>
          {KEYWORD_PILLS.map((pill) => (
            <button
              key={pill.label}
              type="button"
              title={pill.hint}
              onClick={() => handleInsertPill(pill.snippet)}
              className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono text-xs text-[#8A8F98] transition-all active:scale-[0.98] hover:border-white/[0.16] hover:bg-white/[0.06] hover:text-[#F7F8F8]"
            >
              <Plus className="h-3 w-3 opacity-60" />
              {pill.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#8A8F98] transition-all active:scale-[0.98] hover:bg-white/[0.07] hover:text-[#F7F8F8]"
          >
            <Upload className="h-3.5 w-3.5" />
            Importar .coci
          </button>

          <button
            type="button"
            onClick={handleExportFile}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#8A8F98] transition-all active:scale-[0.98] hover:bg-white/[0.07] hover:text-[#F7F8F8]"
          >
            <Download className="h-3.5 w-3.5" />
            Exportar .coci
          </button>

          <button
            type="button"
            onClick={handleRestore}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#8A8F98] transition-all active:scale-[0.98] hover:bg-white/[0.07] hover:text-[#F7F8F8]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restaurar
          </button>

          <button
            type="button"
            onClick={handleClearEditor}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#8A8F98] transition-all active:scale-[0.98] hover:bg-white/[0.07] hover:text-[#F7F8F8]"
          >
            <Eraser className="h-3.5 w-3.5" />
            Limpiar editor
          </button>

          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#8A8F98] transition-all active:scale-[0.98] hover:bg-white/[0.07] hover:text-[#F7F8F8]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Limpiar consola
          </button>

          <button
            type="button"
            onClick={handleRun}
            disabled={isRunning}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#E85D3F] px-4 py-1.5 text-xs font-medium text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)] transition-all active:scale-[0.98] hover:bg-[#F97316] disabled:opacity-60"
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
        <aside
          aria-label="Explorador de recetas .coci"
          className="obsidian-scroll border-b border-white/[0.07] bg-[#0B0C0E] lg:overflow-y-auto lg:border-r lg:border-b-0"
        >
          <div className="flex items-center gap-2 border-b border-white/[0.06] px-3.5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#525866]">
            <FolderOpen className="h-3.5 w-3.5 text-[#F97316]" />
            Recetas (.coci)
          </div>

          <div className="divide-y divide-white/[0.05]">
            {allFiles.map((file) => {
              const selected = file.id === activeFile.id;
              return (
                <button
                  key={file.id}
                  type="button"
                  onClick={() => handleSelectFile(file.id)}
                  className="relative flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left transition-colors active:scale-[0.99]"
                >
                  {selected && (
                    <>
                      <motion.span
                        layoutId="ide-active-file"
                        transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                        className="absolute inset-0 bg-white/[0.06] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
                      />
                      <span className="absolute top-0 bottom-0 left-0 w-0.5 bg-[#F97316]" />
                    </>
                  )}
                  <FileCode2
                    className={`relative z-10 h-3.5 w-3.5 shrink-0 ${
                      selected ? 'text-[#F97316]' : 'text-[#525866]'
                    }`}
                  />
                  <div className="relative z-10 min-w-0">
                    <p
                      className={`truncate font-mono text-xs font-medium ${
                        selected ? 'text-[#F7F8F8]' : 'text-[#8A8F98]'
                      }`}
                    >
                      {file.name}
                    </p>
                    <p className="truncate font-mono text-[10px] text-[#525866]">{file.tag}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        <section className="flex min-h-[360px] flex-col overflow-hidden border-b border-white/[0.07] bg-[#0B0C0E] lg:min-h-0 lg:border-r lg:border-b-0">
          <CociCodeEditor
            ref={editorRef}
            value={currentBuffer.code}
            onChange={updateCurrentCode}
            onRun={handleRun}
            errorLine={activeErrorLine}
            ariaLabel="Editor de código SlapChop"
            className="min-h-0 flex-1"
            minHeightClass="min-h-[320px]"
          />

          <div className="flex h-7 shrink-0 items-center justify-between border-t border-white/[0.06] bg-[#08090A] px-4 font-mono text-[11px] text-[#525866]">
            <span>UTF-8 • Gramática slapchop.g4</span>
            <span>
              {activeErrorLine ? `Error en línea ${activeErrorLine} • ` : ''}
              {lineCount} líneas • Ctrl+K para buscar
            </span>
          </div>
        </section>

        <section className="flex min-h-[320px] flex-col overflow-hidden bg-[#0B0C0E] lg:min-h-0">
          <div className="relative flex min-h-0 flex-1 flex-col bg-[#0B0C0E]">
            {/* Pulso luminoso en el borde superior de la consola según resultado */}
            {result.hasRun && !isRunning && (
              <motion.div
                key={`glow-${result.runId}`}
                initial={{ opacity: 0, scaleX: 0.4 }}
                animate={{ opacity: [0, 1, 0.5], scaleX: 1 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className={`pointer-events-none absolute top-0 right-0 left-0 z-20 h-[2px] ${
                  hasError
                    ? 'bg-gradient-to-r from-transparent via-[#F97316] to-transparent shadow-[0_0_16px_2px_rgba(249,115,22,0.55)]'
                    : 'bg-gradient-to-r from-transparent via-[#10B981] to-transparent shadow-[0_0_16px_2px_rgba(16,185,129,0.55)]'
                }`}
              />
            )}

            <div className="flex shrink-0 items-center justify-between border-b border-white/[0.06] bg-[#0F1012] px-4 py-2.5 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#F7F8F8]">
                <Terminal className="h-3.5 w-3.5 text-[#F97316]" />
                Consola Java
              </span>

              <div className="flex items-center gap-2">
                {result.durationMs !== null && (
                  <span className="rounded border border-white/[0.08] bg-[#08090A] px-2 py-0.5 text-[10px] text-[#8A8F98]">
                    {result.durationMs} ms
                  </span>
                )}
                {isRunning ? (
                  <span className="text-[#FBBF24]">Ejecutando...</span>
                ) : hasError ? (
                  <span className="inline-flex items-center gap-1 font-medium text-red-400">
                    <AlertCircle className="h-3 w-3" />
                    {result.networkError ? 'Sin conexión' : 'Error'}
                  </span>
                ) : isSuccess ? (
                  <span className="inline-flex items-center gap-1 font-medium text-[#10B981]">
                    <CheckCircle2 className="h-3 w-3" />
                    200 OK
                  </span>
                ) : (
                  <span className="text-[#525866]">Listo</span>
                )}
              </div>
            </div>

            <div className="obsidian-scroll min-h-0 flex-1 space-y-3 overflow-y-auto p-4 font-mono text-xs">
              <AnimatePresence mode="wait">
                {!result.hasRun && !isRunning && (
                  <motion.p
                    key="ide-idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-[#525866]"
                  >
                    Pulsa &laquo;Ejecutar&raquo; para analizar y ejecutar {activeFile.name} en el
                    servidor Java.
                  </motion.p>
                )}

                {result.hasRun && !isRunning && (
                  <motion.div
                    key={`ide-out-${result.runId}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-3"
                  >
                    {(result.output.length > 0 || isSuccess) && (
                      <section aria-label="Salida estándar" className="space-y-1.5">
                        <p className="text-[10px] font-medium uppercase tracking-wider text-[#10B981]">
                          Salida estándar (System.out)
                        </p>
                        <pre className="whitespace-pre-wrap break-words rounded-lg border border-white/[0.07] bg-[#0F1012] p-3 leading-relaxed text-[#10B981]">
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
                        className="space-y-1.5 rounded-lg border border-red-500/35 bg-red-950/30 p-3"
                      >
                        <p className="text-[10px] font-medium uppercase tracking-wider text-red-300">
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

          <div className="shrink-0 border-t border-white/[0.07] bg-[#0F1012] p-4">
            <label
              htmlFor="editor-stdin"
              className="mb-1.5 block font-mono text-[11px] font-medium text-[#8A8F98]"
            >
              Entrada Estándar (<code className="text-[#7DD3FC]">ponsarten()</code>)
            </label>
            <textarea
              id="editor-stdin"
              rows={3}
              value={currentBuffer.input}
              onChange={(e) => updateCurrentInput(e.target.value)}
              spellCheck={false}
              placeholder="Valores opcionales separados por línea (ej. 21)"
              className="obsidian-scroll w-full resize-none rounded-lg border border-white/[0.08] bg-[#08090A] p-2.5 font-mono text-xs text-[#F7F8F8] placeholder-[#525866] focus:border-[#F97316] focus:outline-none"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
