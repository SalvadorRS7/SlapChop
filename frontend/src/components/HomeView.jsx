import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Play,
  Terminal,
} from 'lucide-react';
import {
  API_URL,
  HERO_RECIPES,
  LANGUAGE_PILLARS,
  PIPELINE_RUNNABLE_CODE,
  PIPELINE_STEPS,
} from '../data/slapchopData.js';
import CociCodeEditor, { CociHighlightedPre } from './CociCodeEditor.jsx';

export default function HomeView({ onNavigate, onTryInEditor }) {
  const [selectedRecipeId, setSelectedRecipeId] = useState(HERO_RECIPES[0].id);
  const [heroCodes, setHeroCodes] = useState(() =>
    Object.fromEntries(HERO_RECIPES.map((r) => [r.id, r.code]))
  );
  const [heroRun, setHeroRun] = useState({
    loading: false,
    recipeId: null,
    output: '',
    error: '',
    durationMs: null,
  });

  const [selectedPillarId, setSelectedPillarId] = useState(LANGUAGE_PILLARS[0].id);
  const [selectedStepId, setSelectedStepId] = useState(PIPELINE_STEPS[0].id);

  const activeRecipe =
    HERO_RECIPES.find((r) => r.id === selectedRecipeId) || HERO_RECIPES[0];
  const currentCode = heroCodes[activeRecipe.id] ?? activeRecipe.code;
  const activePillar =
    LANGUAGE_PILLARS.find((p) => p.id === selectedPillarId) || LANGUAGE_PILLARS[0];
  const activeStep =
    PIPELINE_STEPS.find((s) => s.id === selectedStepId) || PIPELINE_STEPS[0];

  const handleSelectRecipe = (id) => {
    setSelectedRecipeId(id);
    setHeroRun({ loading: false, recipeId: null, output: '', error: '', durationMs: null });
  };

  const handleRunHero = async () => {
    if (runLoading()) return;
    const targetId = activeRecipe.id;
    setHeroRun({
      loading: true,
      recipeId: targetId,
      output: '',
      error: '',
      durationMs: null,
    });
    const started = performance.now();

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: currentCode, input: '' }),
      });
      const payload = await response.json();
      setHeroRun({
        loading: false,
        recipeId: targetId,
        output: typeof payload.output === 'string' ? payload.output : '',
        error: typeof payload.error === 'string' ? payload.error : '',
        durationMs: Math.round(performance.now() - started),
      });
    } catch (err) {
      setHeroRun({
        loading: false,
        recipeId: targetId,
        output: '',
        error: `No se pudo conectar con ${API_URL}. (${err.message})`,
        durationMs: Math.round(performance.now() - started),
      });
    }
  };

  function runLoading() {
    return heroRun.loading;
  }

  const showHeroResult = heroRun.recipeId === activeRecipe.id && !heroRun.loading;

  return (
    <div>
      {/* Sección 1: Hero alineado arriba estilo Stripe × Linear */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5 lg:pt-2">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0A2540] sm:text-[2.75rem] sm:leading-[1.08]">
              Escribe código que se lee{' '}
              <span className="text-[#E85D3F]">como una receta.</span>
            </h1>

            <p className="text-base leading-relaxed text-[#425466] sm:text-lg">
              SlapChop combina palabras clave culinarias en español con un compilador real
              construido sobre ANTLR4 y Java para analizar y ejecutar programas{' '}
              <code className="font-mono text-sm font-semibold text-[#0284C7]">.coci</code> en
              tiempo real.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('editor')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#E85D3F] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#D14A2D]"
              >
                Probar en el Editor
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('tutorial')}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E6EBF1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0A2540] transition-colors hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
              >
                Explorar Tutorial
              </button>
            </div>

            <div className="grid grid-cols-3 divide-x divide-[#E6EBF1] border-t border-[#E6EBF1] pt-5 font-mono text-xs">
              <div className="pr-3">
                <p className="text-[11px] text-[#64748B]">Analizador</p>
                <p className="mt-0.5 font-semibold text-[#0A2540]">ANTLR4.9.2</p>
              </div>
              <div className="px-3">
                <p className="text-[11px] text-[#64748B]">Motor</p>
                <p className="mt-0.5 font-semibold text-[#0284C7]">Intérprete Java</p>
              </div>
              <div className="pl-3">
                <p className="text-[11px] text-[#64748B]">Formato</p>
                <p className="mt-0.5 font-semibold text-[#0A2540]">Extensión .coci</p>
              </div>
            </div>
          </div>

          {/* Ejecutor Interactivo de Recetas estilo Stripe */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-[#0A2540]/15 bg-[#0A2540] shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#071A2E] px-4 py-2.5">
                <div
                  className="flex flex-wrap items-center gap-1"
                  role="tablist"
                  aria-label="Recetas interactivas"
                >
                  {HERO_RECIPES.map((recipe) => {
                    const selected = recipe.id === activeRecipe.id;
                    return (
                      <button
                        key={recipe.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => handleSelectRecipe(recipe.id)}
                        className={`rounded-md px-3 py-1 font-mono text-xs font-medium transition-colors ${
                          selected
                            ? 'bg-white/12 text-white'
                            : 'text-[#94A3B8] hover:text-white'
                        }`}
                      >
                        {recipe.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleRunHero}
                  disabled={heroRun.loading}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#E85D3F] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#D14A2D] disabled:opacity-60"
                >
                  {heroRun.loading ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Ejecutando...
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3 fill-current" />
                      Ejecutar en Java
                    </>
                  )}
                </button>
              </div>

              <CociCodeEditor
                value={currentCode}
                onChange={(next) =>
                  setHeroCodes((prev) => ({ ...prev, [activeRecipe.id]: next }))
                }
                onRun={handleRunHero}
                ariaLabel="Ejecutor interactivo de recetas .coci"
                minHeightClass="min-h-[210px] h-[210px]"
              />

              <div className="border-t border-white/10 bg-[#0F172A] px-4 py-3">
                <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-[#94A3B8]">
                    <Terminal className="h-3.5 w-3.5 text-[#38BDF8]" />
                    <span>POST /api/execute</span>
                    <span className="text-[#64748B]">• {activeRecipe.filename}</span>
                  </span>

                  <div className="flex items-center gap-2">
                    {heroRun.durationMs !== null && (
                      <span className="text-[#64748B]">{heroRun.durationMs} ms</span>
                    )}
                    {heroRun.loading ? (
                      <span className="text-[#FBBF24]">Procesando...</span>
                    ) : showHeroResult && heroRun.error ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-red-400">
                        <AlertCircle className="h-3 w-3" />
                        Error
                      </span>
                    ) : showHeroResult ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#16A34A]">
                        <CheckCircle2 className="h-3 w-3" />
                        200 OK
                      </span>
                    ) : (
                      <span className="text-[#64748B]">Listo</span>
                    )}
                  </div>
                </div>

                {!showHeroResult && !heroRun.loading && (
                  <p className="font-mono text-xs text-[#64748B]">
                    Pulsa &laquo;Ejecutar en Java&raquo; o Ctrl+Enter para ver la salida real de{' '}
                    {activeRecipe.filename}.
                  </p>
                )}
                {showHeroResult && heroRun.output && (
                  <pre className="navy-scroll max-h-36 overflow-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#34D399]">
                    {heroRun.output}
                  </pre>
                )}
                {showHeroResult && heroRun.error && (
                  <pre className="mt-1.5 whitespace-pre-wrap rounded border border-red-500/30 bg-red-950/40 p-2 font-mono text-xs text-red-300">
                    {heroRun.error}
                  </pre>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección 2: Explorador Interactivo "El Lenguaje en 5 Ingredientes" */}
      <section className="border-t border-[#E6EBF1] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0A2540] sm:text-3xl">
              El Lenguaje en 5 Ingredientes
            </h2>
            <p className="mt-2 text-base text-[#425466]">
              Explora cómo se estructura un programa <code className="font-mono text-[#0284C7]">.coci</code>{' '}
              desde la declaración de variables hasta su ejecución en Java.
            </p>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#E6EBF1] bg-white lg:grid-cols-12">
            {/* Columna izquierda: 5 pilares */}
            <div className="divide-y divide-[#E6EBF1] border-b border-[#E6EBF1] lg:col-span-5 lg:border-r lg:border-b-0">
              {LANGUAGE_PILLARS.map((pillar) => {
                const selected = pillar.id === activePillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setSelectedPillarId(pillar.id)}
                    className={`flex w-full items-center justify-between border-l-2 px-5 py-4 text-left transition-colors ${
                      selected
                        ? 'border-l-[#E85D3F] bg-[#F6F9FC]'
                        : 'border-l-transparent bg-white hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-xs font-bold ${
                          selected ? 'text-[#E85D3F]' : 'text-[#64748B]'
                        }`}
                      >
                        {pillar.number}.
                      </span>
                      <span className="text-sm font-bold text-[#0A2540]">{pillar.title}</span>
                    </div>
                    <span className="hidden font-mono text-[11px] text-[#0284C7] sm:inline">
                      {pillar.shortTag}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Columna derecha: explicación + comparativa + ejemplo */}
            <div
              key={activePillar.id}
              className="animate-fade-in flex flex-col justify-between p-6 sm:p-8 lg:col-span-7"
            >
              <div className="space-y-5">
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-[#0A2540]">
                    {activePillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#425466]">
                    {activePillar.explanation}
                  </p>
                </div>

                <div className="overflow-hidden rounded-lg border border-[#E6EBF1]">
                  <div className="grid grid-cols-2 border-b border-[#E6EBF1] bg-[#F6F9FC] px-4 py-2 font-mono text-[11px] font-semibold text-[#425466]">
                    <span>Sintaxis .coci</span>
                    <span>Equivalente estándar</span>
                  </div>
                  <div className="divide-y divide-[#E6EBF1]">
                    {activePillar.comparisons.map((row) => (
                      <div
                        key={row.coci}
                        className="grid grid-cols-1 gap-1 px-4 py-2.5 font-mono text-xs sm:grid-cols-2 sm:gap-3"
                      >
                        <code className="font-semibold text-[#0284C7]">{row.coci}</code>
                        <code className="text-[#425466]">{row.standard}</code>
                      </div>
                    ))}
                  </div>
                </div>

                <CociHighlightedPre code={activePillar.code} showLineNumbers={false} />
              </div>

              <div className="mt-6 flex justify-end border-t border-[#E6EBF1] pt-4">
                <button
                  type="button"
                  onClick={() =>
                    onTryInEditor(activePillar.code, activePillar.sampleInput || '')
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E85D3F] hover:underline"
                >
                  Cargar en el Editor
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección 3: Banda oscura estilo Stripe "De la Receta al Resultado" */}
      <section className="bg-[#0A2540] py-20 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
                Arquitectura del Compilador
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                De la Receta al Resultado
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                Sigue paso a paso cómo el servidor Java procesa la instrucción{' '}
                <code className="font-mono text-[#FF785A]">porcion total --&gt; 10 + 5 $</code>.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onTryInEditor(PIPELINE_RUNNABLE_CODE, '')}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
            >
              Probar en el Editor
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PIPELINE_STEPS.map((item) => {
              const selected = item.id === activeStep.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedStepId(item.id)}
                  className={`rounded-lg border p-4 text-left transition-all ${
                    selected
                      ? 'border-[#E85D3F] bg-[#0F172A]'
                      : 'border-white/10 bg-white/5 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className={selected ? 'font-bold text-[#E85D3F]' : 'text-[#94A3B8]'}>
                      0{item.step}
                    </span>
                    <span className="text-[11px] text-[#38BDF8]">{item.subtitle}</span>
                  </div>
                  <p className="mt-2 text-sm font-bold text-white">{item.title}</p>
                </button>
              );
            })}
          </div>

          <div
            key={activeStep.id}
            className="animate-fade-in mt-6 rounded-xl border border-white/10 bg-[#0F172A] p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div>
                <h3 className="text-base font-bold text-white">
                  {activeStep.step}. {activeStep.title}
                </h3>
                <p className="mt-1 text-sm text-[#CBD5E1]">{activeStep.explanation}</p>
              </div>
              <span className="rounded border border-white/15 bg-[#0A2540] px-2.5 py-1 font-mono text-xs text-[#38BDF8]">
                {activeStep.badge}
              </span>
            </div>

            <div className="mt-4">
              {activeStep.tokens ? (
                <div className="flex flex-wrap gap-2">
                  {activeStep.tokens.map((tok, idx) => (
                    <div
                      key={`${tok.lexeme}-${idx}`}
                      className="flex items-center gap-2 rounded-md border border-white/10 bg-[#0A2540] px-3 py-1.5 font-mono text-xs"
                    >
                      <span className="font-semibold text-[#FF785A]">{tok.lexeme}</span>
                      <span className="text-[#64748B]">|</span>
                      <span className="text-[#38BDF8]">{tok.type}</span>
                    </div>
                  ))}
                </div>
              ) : activeStep.codeView ? (
                <pre className="rounded-lg border border-white/10 bg-[#0A2540] p-4 font-mono text-xs text-[#34D399]">
                  {activeStep.codeView}
                </pre>
              ) : (
                <pre className="navy-scroll overflow-x-auto rounded-lg border border-white/10 bg-[#0A2540] p-4 font-mono text-xs leading-relaxed text-[#E2E8F0]">
                  {activeStep.lines.join('\n')}
                </pre>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
