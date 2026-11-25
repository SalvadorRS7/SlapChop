import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Play,
  Plus,
  Terminal,
  Trash2,
} from 'lucide-react';
import {
  API_URL,
  EDITOR_PRESETS,
  KEYWORD_PILLS,
} from '../data/slapchopData.js';
import CociCodeEditor from './CociCodeEditor.jsx';

export default function EditorView({
  code,
  setCode,
  stdin,
  setStdin,
  selectedPresetId,
  setSelectedPresetId,
}) {
  const editorRef = useRef(null);
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState({
    hasRun: false,
    output: '',
    error: '',
    durationMs: null,
    networkError: false,
  });

  useEffect(() => {
    setResult({
      hasRun: false,
      output: '',
      error: '',
      durationMs: null,
      networkError: false,
    });
  }, [selectedPresetId]);

  const lineCount = useMemo(() => Math.max(1, code.split('\n').length), [code]);

  const handlePresetChange = (event) => {
    const nextId = event.target.value;
    setSelectedPresetId(nextId);
    const preset = EDITOR_PRESETS.find((item) => item.id === nextId);
    if (preset) {
      setCode(preset.code);
      setStdin(preset.input);
    }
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

  const handleInsertPill = (snippet) => {
    const el = editorRef.current;
    if (!el) {
      setCode((prev) =>
        prev.endsWith('\n') || prev.length === 0 ? `${prev}${snippet}` : `${prev}\n${snippet}`
      );
      return;
    }

    const start = el.selectionStart ?? code.length;
    const end = el.selectionEnd ?? code.length;
    const nextCode = `${code.slice(0, start)}${snippet}${code.slice(end)}`;
    setCode(nextCode);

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
        body: JSON.stringify({ code, input: stdin }),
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
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="overflow-hidden rounded-xl border border-[#E6EBF1] bg-white shadow-xs">
        {/* Barra superior compacta del workbench */}
        <div className="border-b border-[#E6EBF1] bg-white px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <select
                aria-label="Seleccionar receta de ejemplo"
                value={selectedPresetId}
                onChange={handlePresetChange}
                className="rounded-lg border border-[#E6EBF1] bg-[#F6F9FC] px-3 py-1.5 text-xs font-semibold text-[#0A2540] focus:border-[#0284C7] focus:outline-none sm:text-sm"
              >
                {EDITOR_PRESETS.map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {preset.label}
                  </option>
                ))}
                {selectedPresetId === 'personalizado' && (
                  <option value="personalizado">Código cargado</option>
                )}
              </select>

              <span className="hidden font-mono text-xs text-[#64748B] sm:inline">
                {lineCount} líneas • Ctrl+Enter
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6EBF1] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#425466] transition-colors hover:bg-[#F6F9FC] hover:text-[#0A2540]"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Limpiar
              </button>

              <button
                type="button"
                onClick={handleRun}
                disabled={isRunning}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#E85D3F] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#D14A2D] disabled:opacity-60"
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

          <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[#E6EBF1] pt-3">
            <span className="mr-1 font-mono text-[11px] font-semibold text-[#64748B]">
              Insertar:
            </span>
            {KEYWORD_PILLS.map((pill) => (
              <button
                key={pill.label}
                type="button"
                title={pill.hint}
                onClick={() => handleInsertPill(pill.snippet)}
                className="inline-flex items-center gap-1 rounded-md border border-[#E6EBF1] bg-[#F6F9FC] px-2.5 py-1 font-mono text-xs font-medium text-[#0A2540] transition-colors hover:border-[#0284C7] hover:text-[#0284C7]"
              >
                <Plus className="h-3 w-3 opacity-60" />
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        {/* Workspace dividido con bordes hairline 1px */}
        <div className="grid grid-cols-1 divide-y divide-[#E6EBF1] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Izquierda: Editor .coci oscuro #0A2540 */}
          <div className="flex flex-col bg-[#0A2540] lg:col-span-7">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#071A2E] px-4 py-2 font-mono text-[11px] text-[#94A3B8]">
              <span>receta.coci</span>
              <span>UTF-8 • slapchop.g4</span>
            </div>

            <CociCodeEditor
              ref={editorRef}
              value={code}
              onChange={setCode}
              onRun={handleRun}
              ariaLabel="Editor de código SlapChop"
              minHeightClass="min-h-[470px] h-[470px]"
            />
          </div>

          {/* Derecha: Consola #0F172A + Entrada Estándar */}
          <div className="flex flex-col bg-white lg:col-span-5">
            <div className="flex flex-1 flex-col bg-[#0F172A] text-white">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#0A2540] px-4 py-2 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#E2E8F0]">
                  <Terminal className="h-3.5 w-3.5 text-[#38BDF8]" />
                  Consola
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

              <div className="navy-scroll min-h-[290px] flex-1 space-y-3 overflow-y-auto p-4 font-mono text-xs">
                {!result.hasRun && !isRunning && (
                  <p className="text-[#64748B]">
                    Pulsa &laquo;Ejecutar&raquo; para analizar y ejecutar tu receta en el servidor
                    Java.
                  </p>
                )}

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
              </div>
            </div>

            <div className="border-t border-[#E6EBF1] bg-[#F6F9FC] p-4">
              <label
                htmlFor="editor-stdin"
                className="mb-1.5 block text-xs font-semibold text-[#0A2540]"
              >
                Entrada Estándar (<code className="font-mono text-[#0284C7]">ponsarten()</code>)
              </label>
              <textarea
                id="editor-stdin"
                rows={3}
                value={stdin}
                onChange={(e) => setStdin(e.target.value)}
                spellCheck={false}
                placeholder="Valores opcionales separados por línea (ej. 21)"
                className="w-full resize-none rounded-lg border border-[#E6EBF1] bg-white p-2.5 font-mono text-xs text-[#0A2540] placeholder-[#94A3B8] focus:border-[#0284C7] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
