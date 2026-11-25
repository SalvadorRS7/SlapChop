import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileCode2,
  FolderOpen,
  Loader2,
  Play,
  Plus,
  RotateCcw,
  Terminal,
  Trash2,
} from 'lucide-react';
import { API_URL, IDE_FILES, QUICK_INSERT_CHIPS } from '../data/slapchopData.js';
import CociCodeEditor from './CociCodeEditor.jsx';

export default function EditorView({ externalSnippet }) {
  const editorRef = useRef(null);

  const [filesState, setFilesState] = useState(() =>
    Object.fromEntries(IDE_FILES.map((file) => [file.id, { code: file.code, input: file.input }]))
  );
  const [customFile, setCustomFile] = useState(null);
  const [activeFileId, setActiveFileId] = useState(IDE_FILES[0].id);
  const [stdinOpen, setStdinOpen] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState({
    hasRun: false,
    output: '',
    error: '',
    durationMs: null,
    httpStatus: null,
    networkError: false,
  });

  useEffect(() => {
    if (!externalSnippet) return;
    const customId = 'receta_externa.coci';
    setCustomFile({
      id: customId,
      name: 'receta_cargada.coci',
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
    if (externalSnippet.input && externalSnippet.input.trim().length > 0) {
      setStdinOpen(true);
    }
    setResult({
      hasRun: false,
      output: '',
      error: '',
      durationMs: null,
      httpStatus: null,
      networkError: false,
    });
  }, [externalSnippet]);

  const allFiles = useMemo(
    () => (customFile ? [customFile, ...IDE_FILES] : IDE_FILES),
    [customFile]
  );

  const activeFileMeta =
    allFiles.find((file) => file.id === activeFileId) || IDE_FILES[0];
  const currentBuffer = filesState[activeFileMeta.id] || {
    code: activeFileMeta.code,
    input: activeFileMeta.input,
  };

  const lineCount = useMemo(
    () => Math.max(1, currentBuffer.code.split('\n').length),
    [currentBuffer.code]
  );

  const updateCurrentCode = (nextCode) => {
    setFilesState((prev) => ({
      ...prev,
      [activeFileMeta.id]: {
        ...currentBuffer,
        code: nextCode,
      },
    }));
  };

  const updateCurrentInput = (nextInput) => {
    setFilesState((prev) => ({
      ...prev,
      [activeFileMeta.id]: {
        ...currentBuffer,
        input: nextInput,
      },
    }));
  };

  const handleSelectFile = (file) => {
    setActiveFileId(file.id);
    const buf = filesState[file.id];
    if (file.id === 'entrada_ponsarten.coci' || (buf && buf.input.trim().length > 0)) {
      setStdinOpen(true);
    }
  };

  const handleClearConsole = () => {
    setResult({
      hasRun: false,
      output: '',
      error: '',
      durationMs: null,
      httpStatus: null,
      networkError: false,
    });
  };

  const handleRestoreFile = () => {
    setFilesState((prev) => ({
      ...prev,
      [activeFileMeta.id]: {
        code: activeFileMeta.code,
        input: activeFileMeta.input,
      },
    }));
    handleClearConsole();
  };

  const handleInsertChip = (snippet) => {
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
        body: JSON.stringify({
          code: currentBuffer.code,
          input: currentBuffer.input,
        }),
      });
      const payload = await response.json();
      setResult({
        hasRun: true,
        output: typeof payload.output === 'string' ? payload.output : '',
        error: typeof payload.error === 'string' ? payload.error : '',
        durationMs: Math.round(performance.now() - started),
        httpStatus: response.status,
        networkError: false,
      });
    } catch (err) {
      setResult({
        hasRun: true,
        output: '',
        error: `No se pudo conectar con ${API_URL}. Verifica que SlapChopServer esté activo. (${err.message})`,
        durationMs: Math.round(performance.now() - started),
        httpStatus: null,
        networkError: true,
      });
    } finally {
      setIsRunning(false);
    }
  };

  const hasError = result.hasRun && result.error.length > 0;
  const isSuccess = result.hasRun && result.error.length === 0;

  return (
    <div className="flex flex-col bg-[#0B0C0E] lg:h-[calc(100vh-3.5rem)] lg:overflow-hidden">
      {/* Barra superior del IDE */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#232730] bg-[#121419] px-4 py-2">
        <div className="flex flex-wrap items-center gap-2 overflow-x-auto">
          <span className="rounded-sm border border-[#232730] bg-[#0B0C0E] px-2 py-1 font-mono text-xs font-bold text-[#F4F3EF]">
            {activeFileMeta.name}
          </span>
          <span className="hidden h-4 w-px bg-[#232730] sm:inline-block" />
          <span className="hidden font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6B7280] xl:inline">
            Insertar:
          </span>
          {QUICK_INSERT_CHIPS.map((chip) => (
            <button
              key={chip.label}
              type="button"
              title={chip.hint}
              onClick={() => handleInsertChip(chip.snippet)}
              className="inline-flex items-center gap-1 rounded-sm border border-[#232730] bg-[#0B0C0E] px-2 py-1 font-mono text-[11px] font-medium text-[#9CA3AF] transition-colors hover:border-[#FF551A] hover:text-[#FF551A]"
            >
              <Plus className="h-3 w-3 opacity-70" />
              {chip.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleRestoreFile}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#232730] bg-[#0B0C0E] px-2.5 py-1.5 font-mono text-xs font-semibold text-[#9CA3AF] hover:text-[#F4F3EF]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restaurar
          </button>

          <button
            type="button"
            onClick={handleClearConsole}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#232730] bg-[#0B0C0E] px-2.5 py-1.5 font-mono text-xs font-semibold text-[#9CA3AF] hover:text-[#F4F3EF]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Limpiar
          </button>

          <button
            type="button"
            onClick={handleRun}
            disabled={isRunning}
            className="inline-flex items-center gap-1.5 rounded-sm bg-[#FF551A] px-3.5 py-1.5 font-mono text-xs font-bold text-[#0B0C0E] transition-colors hover:bg-[#FF6E3D] disabled:opacity-60"
          >
            {isRunning ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Ejecutando...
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

      {/* Área principal de 3 paneles */}
      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-12 lg:overflow-hidden">
        {/* Explorador de archivos */}
        <aside
          aria-label="Explorador de archivos .coci"
          className="ide-scroll border-b border-[#232730] bg-[#0E1014] lg:col-span-2 lg:overflow-y-auto lg:border-r lg:border-b-0"
        >
          <div className="flex items-center gap-2 border-b border-[#232730] px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-widest text-[#6B7280]">
            <FolderOpen className="h-3.5 w-3.5 text-[#FF551A]" />
            Explorador (.coci)
          </div>

          <div className="divide-y divide-[#232730]/60">
            {allFiles.map((file) => {
              const selected = file.id === activeFileMeta.id;
              return (
                <button
                  key={file.id}
                  type="button"
                  onClick={() => handleSelectFile(file)}
                  className={`flex w-full items-start justify-between gap-2 border-l-2 px-3 py-2.5 text-left transition-colors ${
                    selected
                      ? 'border-l-[#FF551A] bg-[#161920] text-[#F4F3EF]'
                      : 'border-l-transparent text-[#8B949E] hover:bg-[#121419] hover:text-[#D1D5DB]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <FileCode2
                      className={`h-3.5 w-3.5 shrink-0 ${
                        selected ? 'text-[#FF551A]' : 'text-[#38BDF8]/70'
                      }`}
                    />
                    <div className="min-w-0">
                      <p className="truncate font-mono text-xs font-semibold">{file.name}</p>
                      <p className="truncate font-mono text-[10px] text-[#6B7280]">{file.tag}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Editor central con resaltado en vivo */}
        <section className="flex min-h-[340px] flex-col overflow-hidden border-b border-[#232730] lg:col-span-6 lg:min-h-0 lg:border-r lg:border-b-0">
          <CociCodeEditor
            ref={editorRef}
            value={currentBuffer.code}
            onChange={updateCurrentCode}
            onRun={handleRun}
            ariaLabel="Editor de código SlapChop"
            className="min-h-0 flex-1"
            minHeightClass="min-h-[300px]"
          />

          <div className="flex h-7 shrink-0 items-center justify-between border-t border-[#232730] bg-[#121419] px-3 font-mono text-[11px] text-[#6B7280]">
            <span>UTF-8 • Gramática slapchop.g4</span>
            <span>
              {lineCount} líneas • Ctrl+Enter para ejecutar
            </span>
          </div>
        </section>

        {/* Panel derecho acoplado: Entrada Estándar + Consola */}
        <section className="flex min-h-[320px] flex-col overflow-hidden bg-[#0D0F13] lg:col-span-4 lg:min-h-0">
          <div className="flex shrink-0 items-center justify-between border-b border-[#232730] bg-[#121419] px-4 py-2 font-mono text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#F4F3EF]">
              <Terminal className="h-3.5 w-3.5 text-[#10B981]" />
              CONSOLA JVM
            </span>

            <div className="flex items-center gap-2">
              {result.durationMs !== null && (
                <span className="text-[#6B7280]">{result.durationMs} ms</span>
              )}

              {isRunning ? (
                <span className="inline-flex items-center gap-1 rounded-sm border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-2 py-0.5 text-[10px] font-bold text-[#F59E0B]">
                  <Loader2 className="h-3 w-3 animate-spin" />
                  EJECUTANDO
                </span>
              ) : hasError ? (
                <span className="inline-flex items-center gap-1 rounded-sm border border-red-500/40 bg-red-500/10 px-2 py-0.5 text-[10px] font-bold text-red-400">
                  <AlertTriangle className="h-3 w-3" />
                  {result.networkError
                    ? 'ERROR DE RED'
                    : `HTTP ${result.httpStatus ?? 200} • ERROR`}
                </span>
              ) : isSuccess ? (
                <span className="inline-flex items-center gap-1 rounded-sm border border-[#10B981]/40 bg-[#10B981]/10 px-2 py-0.5 text-[10px] font-bold text-[#10B981]">
                  <CheckCircle2 className="h-3 w-3" />
                  HTTP {result.httpStatus ?? 200} • OK
                </span>
              ) : (
                <span className="rounded-sm border border-[#232730] bg-[#0B0C0E] px-2 py-0.5 text-[10px] font-semibold text-[#6B7280]">
                  LISTO
                </span>
              )}
            </div>
          </div>

          {/* Entrada Estándar colapsable */}
          <div className="shrink-0 border-b border-[#232730] bg-[#101217]">
            <button
              type="button"
              onClick={() => setStdinOpen((prev) => !prev)}
              aria-expanded={stdinOpen}
              className="flex w-full items-center justify-between px-4 py-2 text-left font-mono text-[11px] font-semibold text-[#9CA3AF] hover:text-[#F4F3EF]"
            >
              <span className="inline-flex items-center gap-1.5">
                {stdinOpen ? (
                  <ChevronDown className="h-3.5 w-3.5 text-[#FF551A]" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5 text-[#6B7280]" />
                )}
                Entrada Estándar (<code className="text-[#38BDF8]">ponsarten()</code>)
              </span>
              <span className="text-[10px] text-[#6B7280]">
                {currentBuffer.input.trim() ? 'Con datos' : 'Opcional'}
              </span>
            </button>

            {stdinOpen && (
              <div className="border-t border-[#232730] px-4 py-2.5">
                <textarea
                  aria-label="Entrada estándar para ponsarten()"
                  rows={3}
                  value={currentBuffer.input}
                  onChange={(e) => updateCurrentInput(e.target.value)}
                  spellCheck={false}
                  placeholder="Un valor por línea (ej. 21)"
                  className="ide-scroll w-full resize-none rounded-sm border border-[#232730] bg-[#0B0C0E] p-2 font-mono text-xs text-[#F4F3EF] placeholder-[#4B5563] focus:border-[#FF551A] focus:outline-none"
                />
              </div>
            )}
          </div>

          {/* Salida estándar y diagnósticos */}
          <div className="ide-scroll min-h-0 flex-1 space-y-4 overflow-y-auto p-4 font-mono text-xs">
            {!result.hasRun && !isRunning && (
              <div className="flex h-full min-h-[180px] flex-col items-center justify-center text-center text-[#6B7280]">
                <Terminal className="mb-2.5 h-7 w-7 opacity-40" />
                <p className="text-xs font-semibold text-[#9CA3AF]">
                  Pulsa <span className="text-[#FF551A]">Ejecutar</span> o Ctrl+Enter para compilar{' '}
                  {activeFileMeta.name}.
                </p>
                <p className="mt-1 max-w-xs text-[11px]">
                  Salida estándar (System.out) y diagnósticos de ANTLR4 se muestran por separado.
                </p>
              </div>
            )}

            {(result.output.length > 0 || isSuccess) && (
              <section aria-label="Salida estándar" className="space-y-1.5">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#10B981]">
                  SALIDA ESTÁNDAR (System.out)
                </p>
                <pre className="whitespace-pre-wrap break-words border border-[#232730] bg-[#0B0C0E] p-3 leading-relaxed text-[#E5E7EB]">
                  {result.output.length > 0
                    ? result.output
                    : '(El programa finalizó sin imprimir líneas en System.out)'}
                </pre>
              </section>
            )}

            {hasError && (
              <section
                aria-label="Diagnóstico de error"
                role="alert"
                className="space-y-1.5 border border-red-500/50 bg-red-950/35 p-3"
              >
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-red-400">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  {result.networkError
                    ? 'ERROR DE CONEXIÓN AL SERVIDOR'
                    : 'ERROR ANTLR4 / EJECUCIÓN'}
                </div>
                <pre className="whitespace-pre-wrap break-words leading-relaxed text-red-200">
                  {result.error}
                </pre>
              </section>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
