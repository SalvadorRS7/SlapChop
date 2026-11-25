import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Code2, Loader2, Play } from 'lucide-react';
import { API_URL, PERIODIC_ELEMENTS } from '../data/slapchopData.js';
import { CociHighlightedPre } from './CociCodeEditor.jsx';

export default function PeriodicMatrix({ onOpenInIde }) {
  const [selectedKeyword, setSelectedKeyword] = useState(PERIODIC_ELEMENTS[0].keyword);
  const [execState, setExecState] = useState({
    loading: false,
    keyword: null,
    output: '',
    error: '',
    durationMs: null,
  });

  const activeItem =
    PERIODIC_ELEMENTS.find((item) => item.keyword === selectedKeyword) || PERIODIC_ELEMENTS[0];

  const handleSelect = (keyword) => {
    setSelectedKeyword(keyword);
    setExecState({
      loading: false,
      keyword: null,
      output: '',
      error: '',
      durationMs: null,
    });
  };

  const handleRunMicro = async () => {
    if (execState.loading) return;
    const itemToRun = activeItem;
    setExecState({
      loading: true,
      keyword: itemToRun.keyword,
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
          code: itemToRun.snippet,
          input: itemToRun.sampleInput || '',
        }),
      });
      const data = await response.json();
      setExecState({
        loading: false,
        keyword: itemToRun.keyword,
        output: typeof data.output === 'string' ? data.output : '',
        error: typeof data.error === 'string' ? data.error : '',
        durationMs: Math.round(performance.now() - started),
      });
    } catch (err) {
      setExecState({
        loading: false,
        keyword: itemToRun.keyword,
        output: '',
        error: `No se pudo conectar con ${API_URL}. (${err.message})`,
        durationMs: Math.round(performance.now() - started),
      });
    }
  };

  const showOutput = execState.keyword === activeItem.keyword && !execState.loading;

  return (
    <section className="mx-auto max-w-[1600px] px-4 py-12 sm:px-6">
      <div className="border-b border-[#232730] pb-6">
        <p className="font-mono text-xs font-semibold tracking-widest text-[#FF551A] uppercase">
          02 // TABLA PERIÓDICA DE INGREDIENTES (.COCI)
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F4F3EF] sm:text-3xl">
          Matriz de Palabras Clave y Reglas BNF
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm text-[#9CA3AF]">
          Cada celda representa un símbolo reservado del lenguaje. Haz clic en cualquiera para
          inspeccionar su regla ANTLR4 y ejecutar un micro-ejemplo contra la JVM.
        </p>
      </div>

      <div className="grid grid-cols-1 border-x border-b border-[#232730] bg-[#0D0F13] lg:grid-cols-12">
        {/* Matriz táctil 3x3 dividida por líneas de 1px */}
        <div className="grid grid-cols-1 gap-px border-b border-[#232730] bg-[#232730] sm:grid-cols-3 lg:col-span-7 lg:border-r lg:border-b-0">
          {PERIODIC_ELEMENTS.map((item) => {
            const isSelected = item.keyword === activeItem.keyword;
            return (
              <button
                key={item.keyword}
                type="button"
                onClick={() => handleSelect(item.keyword)}
                className={`group flex flex-col justify-between p-4 text-left transition-colors ${
                  isSelected
                    ? 'bg-[#181B22] ring-1 ring-inset ring-[#FF551A]'
                    : 'bg-[#121419] hover:bg-[#161920]'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className={isSelected ? 'font-bold text-[#FF551A]' : 'text-[#6B7280]'}>
                    {item.number}
                  </span>
                  <span
                    className={`rounded-sm border px-1.5 py-0.5 text-[10px] font-semibold ${
                      isSelected
                        ? 'border-[#38BDF8]/50 bg-[#38BDF8]/10 text-[#38BDF8]'
                        : 'border-[#232730] bg-[#0B0C0E] text-[#8B949E]'
                    }`}
                  >
                    {item.symbol}
                  </span>
                </div>

                <div className="my-4">
                  <p
                    className={`font-mono text-lg font-bold tracking-tight ${
                      isSelected ? 'text-[#FF551A]' : 'text-[#F4F3EF] group-hover:text-white'
                    }`}
                  >
                    {item.keyword}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#38BDF8]">{item.equivalent}</p>
                </div>

                <div className="flex items-center justify-between border-t border-[#232730]/80 pt-2 font-mono text-[11px] text-[#6B7280]">
                  <span>{item.category}</span>
                  <span className={isSelected ? 'text-[#FF551A]' : 'opacity-0 group-hover:opacity-100'}>
                    →
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Inspector lateral */}
        <div className="flex flex-col justify-between bg-[#121419] p-5 lg:col-span-5">
          <div key={activeItem.keyword} className="animate-panel-in space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#232730] pb-3">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#38BDF8]">
                  {activeItem.number} // {activeItem.category}
                </span>
                <h3 className="mt-0.5 font-mono text-2xl font-bold text-[#FF551A]">
                  {activeItem.keyword}
                </h3>
              </div>
              <span className="rounded-sm border border-[#232730] bg-[#0B0C0E] px-2.5 py-1 font-mono text-xs font-semibold text-[#10B981]">
                {activeItem.equivalent}
              </span>
            </div>

            <div className="border border-[#232730] bg-[#0B0C0E] p-3">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#6B7280]">
                Patrón BNF / ANTLR4 (slapchop.g4)
              </p>
              <p className="mt-1 font-mono text-xs text-[#38BDF8] break-words">
                {activeItem.bnfRule}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[#D1D5DB]">{activeItem.visitorNote}</p>

            <div className="border border-[#232730]">
              <div className="flex items-center justify-between border-b border-[#232730] bg-[#0E1014] px-3 py-1.5 font-mono text-[11px] text-[#9CA3AF]">
                <span>Micro-ejemplo ejecutable</span>
                {activeItem.sampleInput && (
                  <span className="text-[#F59E0B]">
                    stdin: {activeItem.sampleInput.trim()}
                  </span>
                )}
              </div>
              <CociHighlightedPre code={activeItem.snippet} />
            </div>

            {showOutput && (
              <div className="border border-[#232730] bg-[#0B0C0E] p-3">
                <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
                  <span
                    className={`inline-flex items-center gap-1.5 font-semibold ${
                      execState.error ? 'text-red-400' : 'text-[#10B981]'
                    }`}
                  >
                    {execState.error ? (
                      <>
                        <AlertTriangle className="h-3.5 w-3.5" />
                        Error en ejecución
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Salida Java
                      </>
                    )}
                  </span>
                  {execState.durationMs !== null && (
                    <span className="text-[#6B7280]">{execState.durationMs} ms</span>
                  )}
                </div>
                <pre className="ide-scroll max-h-32 overflow-auto whitespace-pre-wrap font-mono text-xs text-[#E5E7EB]">
                  {execState.error || execState.output || '(Sin salida)'}
                </pre>
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#232730] pt-4">
            <button
              type="button"
              onClick={handleRunMicro}
              disabled={execState.loading}
              className="inline-flex items-center gap-2 rounded-sm bg-[#FF551A] px-3.5 py-2 text-xs font-bold text-[#0B0C0E] transition-colors hover:bg-[#FF6E3D] disabled:opacity-60"
            >
              {execState.loading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Ejecutando...
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Ejecutar micro-ejemplo
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onOpenInIde(activeItem.snippet, activeItem.sampleInput || '')}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#232730] bg-[#0B0C0E] px-3 py-2 font-mono text-xs font-semibold text-[#F4F3EF] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
            >
              <Code2 className="h-3.5 w-3.5" />
              Abrir en IDE
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
