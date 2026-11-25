import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Play,
  Plus,
  RotateCcw,
  Terminal,
  Trash2,
  Utensils,
} from 'lucide-react';
import {
  API_URL,
  DEMO_TEST_COCI,
  EDITOR_RECIPES,
  INGREDIENT_PILLS,
} from '../data/slapchopData.js';
import CociCodeEditor from './CociCodeEditor.jsx';

export default function EditorView({
  code,
  setCode,
  stdin,
  setStdin,
  selectedRecipeId,
  setSelectedRecipeId,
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
  }, [selectedRecipeId]);

  const lineCount = useMemo(() => Math.max(1, code.split('\n').length), [code]);

  const handleRecipeChange = (event) => {
    const nextId = event.target.value;
    setSelectedRecipeId(nextId);
    const recipe = EDITOR_RECIPES.find((item) => item.id === nextId);
    if (recipe) {
      setCode(recipe.code);
      setStdin(recipe.input);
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

  const handleRestoreDemo = () => {
    setSelectedRecipeId('demo-test');
    setCode(DEMO_TEST_COCI);
    setStdin('');
    handleClear();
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
        error: `No pudimos conectarnos con el servidor Java en ${API_URL}. Asegúrate de que esté encendido. (${err.message})`,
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
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Barra amigable superior */}
      <div className="soft-card-shadow mb-5 rounded-2xl border border-[#EFE6DD] bg-white p-4 sm:p-5">
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF5F2] text-[#E85D3F]">
                <Utensils className="h-4 w-4" />
              </span>
              <span className="font-display text-lg font-extrabold text-[#1E1B18]">
                Estación de Código
              </span>
            </div>

            <select
              aria-label="Seleccionar receta"
              value={selectedRecipeId}
              onChange={handleRecipeChange}
              className="rounded-xl border border-[#E3D7CB] bg-[#FFFDF9] px-3 py-2 text-xs font-semibold text-[#1E1B18] focus:border-[#E85D3F] focus:outline-none sm:text-sm"
            >
              {EDITOR_RECIPES.map((recipe) => (
                <option key={recipe.id} value={recipe.id}>
                  {recipe.label}
                </option>
              ))}
              {selectedRecipeId === 'personalizado' && (
                <option value="personalizado">Ejemplo cargado desde Tutorial / Glosario</option>
              )}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleRestoreDemo}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E3D7CB] bg-white px-4 py-2 text-xs font-semibold text-[#5C534A] transition-colors hover:bg-[#FAF4EE] sm:text-sm"
            >
              <RotateCcw className="h-4 w-4" />
              Restaurar Demo
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E3D7CB] bg-white px-4 py-2 text-xs font-semibold text-[#5C534A] transition-colors hover:bg-[#FAF4EE] sm:text-sm"
            >
              <Trash2 className="h-4 w-4" />
              Limpiar
            </button>

            <button
              type="button"
              onClick={handleRun}
              disabled={isRunning}
              className="inline-flex items-center gap-2 rounded-full bg-[#E85D3F] px-5 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#D14A2D] disabled:opacity-60 sm:text-sm"
            >
              {isRunning ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Cocinando...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" />
                  Ejecutar Código
                </>
              )}
            </button>
          </div>
        </div>

        {/* Botones de inserción rápida */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#F4ECE3] pt-3.5">
          <span className="text-xs font-bold text-[#756A60]">Insertar ingrediente:</span>
          {INGREDIENT_PILLS.map((pill) => (
            <button
              key={pill.label}
              type="button"
              title={pill.title}
              onClick={() => handleInsertPill(pill.snippet)}
              className="inline-flex items-center gap-1 rounded-full border border-[#EFE6DD] bg-[#FFFDF9] px-3 py-1 font-mono text-xs font-semibold text-[#1E1B18] transition-colors hover:border-[#E85D3F]/50 hover:bg-[#FFF5F2] hover:text-[#E85D3F]"
            >
              <Plus className="h-3 w-3 opacity-70" />
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {/* Área principal: Editor + Entrada a la izquierda, Consola a la derecha */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-7">
          <div className="soft-card-shadow overflow-hidden rounded-2xl border border-[#2B3344] bg-[#1E2430]">
            <div className="flex items-center justify-between border-b border-[#2B3344] bg-[#171C26] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E85D3F]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
                <span className="ml-1.5 font-mono text-xs font-semibold text-[#E2E8F0]">
                  receta.coci
                </span>
              </div>
              <span className="text-xs text-[#94A3B8]">
                {lineCount} líneas • Ctrl+Enter para ejecutar
              </span>
            </div>

            <CociCodeEditor
              ref={editorRef}
              value={code}
              onChange={setCode}
              onRun={handleRun}
              ariaLabel="Editor de código SlapChop"
              minHeightClass="min-h-[380px] h-[380px]"
            />
          </div>

          <div className="soft-card-shadow overflow-hidden rounded-2xl border border-[#EFE6DD] bg-white">
            <div className="flex items-center justify-between border-b border-[#F4ECE3] bg-[#FFF9F4] px-4 py-2.5">
              <label htmlFor="entrada-datos" className="text-xs font-bold text-[#1E1B18]">
                Entrada de Datos (para{' '}
                <code className="font-mono text-[#E85D3F]">ponsarten()</code>)
              </label>
              <span className="text-xs text-[#756A60]">Opcional • Un valor por línea</span>
            </div>
            <textarea
              id="entrada-datos"
              rows={3}
              value={stdin}
              onChange={(e) => setStdin(e.target.value)}
              spellCheck={false}
              placeholder="Escribe aquí los valores que leerá tu receta (por ejemplo: 21)"
              className="w-full resize-y bg-white p-3.5 font-mono text-xs text-[#1E1B18] placeholder-[#9E9286] focus:outline-none sm:text-sm"
            />
          </div>
        </div>

        {/* Consola de Resultados luminosa y clara */}
        <div className="lg:col-span-5">
          <div className="soft-card-shadow flex h-full min-h-[480px] flex-col overflow-hidden rounded-2xl border border-[#EFE6DD] bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFE6DD] bg-[#FFF9F4] px-4 py-3">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-[#E85D3F]" />
                <span className="font-display text-sm font-bold text-[#1E1B18]">
                  Consola de Resultados
                </span>
              </div>

              <div className="flex items-center gap-2">
                {result.durationMs !== null && (
                  <span className="font-mono text-xs text-[#756A60]">
                    {result.durationMs} ms
                  </span>
                )}

                {isRunning ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-bold text-[#B45309]">
                    <Loader2 className="h-3 w-3 animate-spin" />
                    Cocinando
                  </span>
                ) : hasError ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-bold text-red-700">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {result.networkError ? 'Sin conexión' : 'Revisemos un error'}
                  </span>
                ) : isSuccess ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-bold text-[#15803D]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    ¡Ejecución exitosa!
                  </span>
                ) : (
                  <span className="rounded-full bg-[#F5EDE4] px-2.5 py-0.5 text-xs font-semibold text-[#5C534A]">
                    Listo para ejecutar
                  </span>
                )}
              </div>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              {!result.hasRun && !isRunning && (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center text-[#756A60]">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF5F2] text-[#E85D3F]">
                    <Play className="h-5 w-5 fill-current" />
                  </div>
                  <p className="text-sm font-bold text-[#1E1B18]">
                    ¡Tu consola está lista!
                  </p>
                  <p className="mt-1 max-w-xs text-xs leading-relaxed">
                    Haz clic en <strong>Ejecutar Código</strong> para enviar tu receta al
                    intérprete en Java y ver aquí el resultado.
                  </p>
                </div>
              )}

              {(result.output.length > 0 || isSuccess) && (
                <section aria-label="Salida del programa" className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#16A34A]">
                    <CheckCircle2 className="h-4 w-4" />
                    Salida del programa
                  </div>
                  <pre className="max-h-[320px] overflow-auto whitespace-pre-wrap break-words rounded-xl border border-[#DCFCE7] bg-[#F0FDF4] p-3.5 font-mono text-xs leading-relaxed text-[#14532D]">
                    {result.output.length > 0
                      ? result.output
                      : '(Tu programa terminó correctamente sin imprimir líneas en pantalla)'}
                  </pre>
                </section>
              )}

              {hasError && (
                <section
                  aria-label="Detalle del error"
                  role="alert"
                  className="space-y-2 rounded-xl border border-red-200 bg-red-50 p-4"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-red-700">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    {result.networkError
                      ? 'No pudimos conectar con el servidor Java'
                      : 'Encontramos un error al analizar o ejecutar tu receta'}
                  </div>
                  <p className="text-xs text-red-700/90">
                    {result.networkError
                      ? 'Revisa que el backend siga encendido en http://localhost:8080.'
                      : 'Revisa la línea indicada (por ejemplo, si falta un $ al final de una instrucción):'}
                  </p>
                  <pre className="whitespace-pre-wrap break-words rounded-lg border border-red-200 bg-white p-3 font-mono text-xs leading-relaxed text-red-800">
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
