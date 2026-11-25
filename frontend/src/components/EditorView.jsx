import { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Flame,
  Loader2,
  Play,
  Plus,
  RotateCcw,
  Terminal,
  Trash2,
} from 'lucide-react';
import { API_URL, EDITOR_PRESETS, QUICK_INSERT_CHIPS } from '../data/slapchopData.js';

export default function EditorView({ code, setCode, stdin, setStdin, onResetDemo }) {
  const textareaRef = useRef(null);
  const [selectedPreset, setSelectedPreset] = useState('demo-test');
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState({
    hasRun: false,
    output: '',
    error: '',
    durationMs: null,
    networkError: false,
  });

  const lineCount = useMemo(() => Math.max(1, code.split('\n').length), [code]);

  const handlePresetChange = (event) => {
    const presetId = event.target.value;
    setSelectedPreset(presetId);
    const preset = EDITOR_PRESETS.find((item) => item.id === presetId);
    if (preset) {
      setCode(preset.code);
      setStdin(preset.input);
    }
  };

  const handleClearConsole = () => {
    setResult({
      hasRun: false,
      output: '',
      error: '',
      durationMs: null,
      networkError: false,
    });
  };

  const handleReset = () => {
    setSelectedPreset('demo-test');
    onResetDemo();
    handleClearConsole();
  };

  const handleInsertChip = (snippet) => {
    const el = textareaRef.current;
    if (!el) {
      setCode((prev) => (prev.endsWith('\n') || prev.length === 0 ? `${prev}${snippet}` : `${prev}\n${snippet}`));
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
    const startedAt = performance.now();

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code,
          input: stdin,
        }),
      });

      const payload = await response.json();
      const elapsed = Math.round(performance.now() - startedAt);

      setResult({
        hasRun: true,
        output: typeof payload.output === 'string' ? payload.output : '',
        error: typeof payload.error === 'string' ? payload.error : '',
        durationMs: elapsed,
        networkError: false,
      });
    } catch (err) {
      const elapsed = Math.round(performance.now() - startedAt);
      setResult({
        hasRun: true,
        output: '',
        error: `No se pudo conectar con el servidor de SlapChop en ${API_URL}. Verifica que SlapChopServer esté activo. (${err.message})`,
        durationMs: elapsed,
        networkError: true,
      });
    } finally {
      setIsRunning(false);
    }
  };

  const handleEditorKeyDown = (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      handleRun();
      return;
    }

    if (event.key === 'Tab') {
      event.preventDefault();
      const target = event.target;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = `${code.slice(0, start)}  ${code.slice(end)}`;
      setCode(updated);
      requestAnimationFrame(() => {
        target.selectionStart = start + 2;
        target.selectionEnd = start + 2;
      });
    }
  };

  const hasError = result.hasRun && result.error.length > 0;
  const isSuccess = result.hasRun && result.error.length === 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Barra superior de la Estación de Preparación */}
      <div className="mb-4 rounded-2xl border border-[#DFD2C0] bg-[#FCF8F2] p-4 shadow-xs">
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#1A1715] px-2.5 py-1 font-mono text-xs font-semibold text-[#F5EFE6]">
                <Flame className="h-3.5 w-3.5 text-[#EA580C]" />
                receta.coci
              </span>
              <span className="text-xs font-semibold text-[#5E5249]">
                Estación de Preparación
              </span>
            </div>

            <select
              aria-label="Seleccionar receta de ejemplo"
              value={selectedPreset}
              onChange={handlePresetChange}
              className="rounded-xl border border-[#D4C6B3] bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1815] focus:border-[#C2410C] focus:outline-none sm:text-sm"
            >
              {EDITOR_PRESETS.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4C6B3] bg-white px-3.5 py-2 text-xs font-semibold text-[#4A413A] transition-colors hover:bg-[#EFE6D8] sm:text-sm"
            >
              <RotateCcw className="h-4 w-4" />
              Restaurar Demo
            </button>

            <button
              type="button"
              onClick={handleClearConsole}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4C6B3] bg-white px-3.5 py-2 text-xs font-semibold text-[#4A413A] transition-colors hover:bg-[#EFE6D8] sm:text-sm"
            >
              <Trash2 className="h-4 w-4" />
              Limpiar
            </button>

            <button
              type="button"
              onClick={handleRun}
              disabled={isRunning}
              className="inline-flex items-center gap-2 rounded-xl bg-[#C2410C] px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#9A3412] disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
            >
              {isRunning ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Ejecutando...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" />
                  Ejecutar
                </>
              )}
            </button>
          </div>
        </div>

        {/* Fichas rápidas de inserción */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[#EAE0D0] pt-3">
          <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-[#706459]">
            Ingredientes rápidos:
          </span>
          {QUICK_INSERT_CHIPS.map((chip) => (
            <button
              key={chip.label}
              type="button"
              title={chip.hint}
              onClick={() => handleInsertChip(chip.snippet)}
              className="inline-flex items-center gap-1 rounded-lg border border-[#D9CBB8] bg-white px-2.5 py-1 font-mono text-xs font-semibold text-[#1C1815] transition-colors hover:border-[#C2410C] hover:bg-[#C2410C]/8 hover:text-[#C2410C]"
            >
              <Plus className="h-3 w-3 opacity-70" />
              {chip.label}
            </button>
          ))}
        </div>
      </div>

      {/* Área de trabajo dividida: Editor + Entrada Estándar vs Consola */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-7">
          <div className="flex flex-col overflow-hidden rounded-2xl border border-[#352E29] bg-[#1A1715] shadow-lg">
            <div className="flex items-center justify-between border-b border-[#2D2621] bg-[#241F1B] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#C2410C]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#D97706]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#2F7D4E]" />
                <span className="ml-1 font-mono text-xs font-semibold text-[#EDE6DD]">
                  Editor de Código (.coci)
                </span>
              </div>
              <span className="text-[11px] text-[#A89B8E]">
                Ctrl+Enter para ejecutar • {lineCount} líneas
              </span>
            </div>

            <div className="flex min-h-[370px] flex-1">
              <div
                aria-hidden="true"
                className="select-none border-r border-[#2D2621] bg-[#14110F] px-3 py-3 text-right font-mono text-xs leading-6 text-[#786B61]"
              >
                {Array.from({ length: lineCount }, (_, idx) => (
                  <div key={idx + 1}>{idx + 1}</div>
                ))}
              </div>

              <textarea
                ref={textareaRef}
                aria-label="Editor de código SlapChop"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onKeyDown={handleEditorKeyDown}
                spellCheck={false}
                className="dark-scroll min-h-[370px] w-full flex-1 resize-y bg-[#1A1715] p-3 font-mono text-xs leading-6 text-[#F5EFE6] placeholder-[#786B61] focus:outline-none sm:text-sm"
                placeholder="Escribe aquí tu receta .coci..."
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#DFD2C0] bg-[#FCF8F2] shadow-xs">
            <div className="flex items-center justify-between border-b border-[#EAE0D0] bg-[#F5ECE0] px-4 py-2">
              <label htmlFor="slapchop-stdin" className="text-xs font-bold text-[#1C1815]">
                Entrada Estándar (<code className="font-mono text-[#C2410C]">input</code> para{' '}
                <code className="font-mono">ponsarten()</code>)
              </label>
              <span className="text-[11px] text-[#706459]">Opcional • Un valor por línea</span>
            </div>
            <textarea
              id="slapchop-stdin"
              rows={3}
              value={stdin}
              onChange={(e) => setStdin(e.target.value)}
              spellCheck={false}
              placeholder="Ejemplo: 42"
              className="w-full resize-y bg-white p-3 font-mono text-xs text-[#1C1815] placeholder-[#A89B8E] focus:outline-none sm:text-sm"
            />
          </div>
        </div>

        {/* Consola de Servicio de alto contraste */}
        <div className="lg:col-span-5">
          <div className="flex h-full min-h-[480px] flex-col overflow-hidden rounded-2xl border border-[#352E29] bg-[#14110F] shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2D2621] bg-[#241F1B] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-[#F59E0B]" />
                <span className="font-mono text-xs font-semibold text-[#EDE6DD]">
                  Consola de Servicio
                </span>
              </div>

              <div className="flex items-center gap-2">
                {result.durationMs !== null && (
                  <span className="font-mono text-[11px] text-[#A89B8E]">
                    {result.durationMs} ms
                  </span>
                )}

                {isRunning ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                    <Loader2 className="h-3 w-3 animate-spin" />
                    Ejecutando
                  </span>
                ) : hasError ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-red-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-red-300">
                    <AlertTriangle className="h-3 w-3" />
                    {result.networkError ? 'Error de Conexión' : 'Error'}
                  </span>
                ) : isSuccess ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                    <CheckCircle2 className="h-3 w-3" />
                    Éxito
                  </span>
                ) : (
                  <span className="rounded-full bg-[#2D2621] px-2.5 py-0.5 text-[11px] font-semibold text-[#A89B8E]">
                    Listo
                  </span>
                )}
              </div>
            </div>

            <div className="dark-scroll flex-1 space-y-4 overflow-y-auto p-4">
              {!result.hasRun && !isRunning && (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center text-[#8C7E72]">
                  <Terminal className="mb-3 h-8 w-8 opacity-55" />
                  <p className="text-sm font-semibold text-[#C7BDB1]">
                    Presiona <strong>Ejecutar</strong> para compilar tu receta{' '}
                    <code className="font-mono">.coci</code>.
                  </p>
                  <p className="mt-1 max-w-xs text-xs">
                    La salida estándar y los errores léxicos, sintácticos o de ejecución se
                    mostrarán en paneles independientes.
                  </p>
                </div>
              )}

              {(result.output.length > 0 || isSuccess) && (
                <section aria-label="Salida estándar" className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4ADE80]">
                      Salida Estándar
                    </span>
                  </div>
                  <pre className="dark-scroll max-h-[330px] overflow-auto whitespace-pre-wrap break-words rounded-xl border border-[#2D2621] bg-[#1A1715] p-3.5 font-mono text-xs leading-relaxed text-[#F5EFE6]">
                    {result.output.length > 0
                      ? result.output
                      : '(El programa terminó sin imprimir nada en System.out)'}
                  </pre>
                </section>
              )}

              {hasError && (
                <section
                  aria-label="Error de ejecución"
                  role="alert"
                  className="space-y-1.5 rounded-xl border border-red-500/50 bg-red-950/60 p-3.5"
                >
                  <div className="flex items-center gap-2 text-red-300">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider">
                      {result.networkError ? 'Error de Conexión al Servidor' : 'Error de Ejecución'}
                    </span>
                  </div>
                  <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-red-100">
                    {result.error}
                  </pre>
                </section>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
