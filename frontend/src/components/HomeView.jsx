import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
import SpotlightCard from './SpotlightCard.jsx';

function DataFlowBeam({ active, beamId }) {
  return (
    <div className="hidden items-center justify-center lg:flex" aria-hidden="true">
      <svg viewBox="0 0 64 24" className="h-6 w-full overflow-visible">
        <defs>
          <linearGradient id={`beam-grad-${beamId}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="50%" stopColor={active ? '#FF785A' : '#38BDF8'} stopOpacity="1" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line
          x1="2"
          y1="12"
          x2="62"
          y2="12"
          stroke={active ? 'rgba(255, 120, 90, 0.45)' : 'rgba(255, 255, 255, 0.16)'}
          strokeWidth="1.5"
        />
        <motion.line
          x1="-18"
          y1="12"
          x2="18"
          y2="12"
          stroke={`url(#beam-grad-${beamId})`}
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ x: 0 }}
          animate={{ x: [0, 64] }}
          transition={{
            duration: 1.7,
            repeat: Infinity,
            ease: 'linear',
            delay: beamId * 0.35,
          }}
        />
        <motion.circle
          cy="12"
          r="2.5"
          fill={active ? '#FF785A' : '#38BDF8'}
          initial={{ cx: 2, opacity: 0 }}
          animate={{ cx: [2, 62], opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 1.7,
            repeat: Infinity,
            ease: 'linear',
            delay: beamId * 0.35,
          }}
        />
      </svg>
    </div>
  );
}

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
  const [pillarRun, setPillarRun] = useState({
    loading: false,
    pillarId: null,
    output: '',
    error: '',
    durationMs: null,
  });

  const [selectedStepId, setSelectedStepId] = useState(PIPELINE_STEPS[0].id);

  const activeRecipe =
    HERO_RECIPES.find((r) => r.id === selectedRecipeId) || HERO_RECIPES[0];
  const currentCode = heroCodes[activeRecipe.id] ?? activeRecipe.code;

  const activePillar =
    LANGUAGE_PILLARS.find((p) => p.id === selectedPillarId) || LANGUAGE_PILLARS[0];

  const activeStepIndex = Math.max(
    0,
    PIPELINE_STEPS.findIndex((s) => s.id === selectedStepId)
  );
  const activeStep = PIPELINE_STEPS[activeStepIndex] || PIPELINE_STEPS[0];

  const handleSelectRecipe = (id) => {
    setSelectedRecipeId(id);
    setHeroRun({ loading: false, recipeId: null, output: '', error: '', durationMs: null });
  };

  const handleSelectPillar = (id) => {
    setSelectedPillarId(id);
    setPillarRun({ loading: false, pillarId: null, output: '', error: '', durationMs: null });
  };

  const handleRunHero = async () => {
    if (heroRun.loading) return;
    const targetId = activeRecipe.id;
    setHeroRun({ loading: true, recipeId: targetId, output: '', error: '', durationMs: null });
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

  const handleRunPillar = async () => {
    if (pillarRun.loading) return;
    const targetPillar = activePillar;
    setPillarRun({
      loading: true,
      pillarId: targetPillar.id,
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
          code: targetPillar.code,
          input: targetPillar.sampleInput || '',
        }),
      });
      const payload = await response.json();
      setPillarRun({
        loading: false,
        pillarId: targetPillar.id,
        output: typeof payload.output === 'string' ? payload.output : '',
        error: typeof payload.error === 'string' ? payload.error : '',
        durationMs: Math.round(performance.now() - started),
      });
    } catch (err) {
      setPillarRun({
        loading: false,
        pillarId: targetPillar.id,
        output: '',
        error: `No se pudo conectar con ${API_URL}. (${err.message})`,
        durationMs: Math.round(performance.now() - started),
      });
    }
  };

  const showHeroResult = heroRun.recipeId === activeRecipe.id && !heroRun.loading;
  const showPillarResult = pillarRun.pillarId === activePillar.id && !pillarRun.loading;

  return (
    <div>
      {/* Sección 1: Hero Full-Width con Mesh Gradient animado estilo Stripe */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F6F9FC]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="stripe-mesh-orb absolute -top-36 -left-24 h-[460px] w-[580px] rounded-full bg-gradient-to-br from-[#FF7A59]/22 via-[#FBBF24]/18 to-transparent blur-3xl" />
          <div className="stripe-mesh-orb-delayed absolute -top-24 right-0 h-[440px] w-[540px] rounded-full bg-gradient-to-bl from-[#38BDF8]/20 via-[#0284C7]/10 to-transparent blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-10 pb-14 lg:px-10 lg:pt-14 lg:pb-18">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 xl:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="space-y-6 lg:col-span-5 lg:pt-3"
            >
              <h1 className="text-4xl font-extrabold tracking-tight text-[#0A2540] sm:text-5xl xl:text-[3.25rem] xl:leading-[1.06]">
                Escribe código que se lee{' '}
                <span className="text-[#E85D3F]">como una receta.</span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#425466] sm:text-lg">
                SlapChop combina palabras clave culinarias en español con un compilador real
                construido sobre ANTLR4 y Java para analizar y ejecutar programas{' '}
                <code className="font-mono text-sm font-semibold text-[#0284C7]">.coci</code> en
                tiempo real.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('editor')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#E85D3F] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all active:scale-[0.98] hover:bg-[#D14A2D]"
                >
                  Probar en el Editor
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('tutorial')}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-5 py-2.5 text-sm font-semibold text-[#0A2540] transition-all active:scale-[0.98] hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
                >
                  Explorar Tutorial
                </button>
              </div>

              <div className="grid grid-cols-3 divide-x divide-[#E2E8F0] border-t border-[#E2E8F0] pt-5 font-mono text-xs">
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
            </motion.div>

            {/* Ejecutor interactivo en vivo (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.06, ease: 'easeOut' }}
              className="lg:col-span-7"
            >
              <SpotlightCard
                variant="dark"
                className="overflow-hidden rounded-xl border border-[#0A2540]/20 bg-[#0A2540] shadow-xl"
              >
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#071A2E] px-4 py-2.5">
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
                          className={`relative rounded-md px-3 py-1 font-mono text-xs font-medium transition-colors active:scale-[0.98] ${
                            selected ? 'text-white' : 'text-[#94A3B8] hover:text-white'
                          }`}
                        >
                          {selected && (
                            <motion.span
                              layoutId="hero-recipe-tab"
                              transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                              className="absolute inset-0 rounded-md bg-white/14"
                            />
                          )}
                          <span className="relative z-10">{recipe.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={handleRunHero}
                    disabled={heroRun.loading}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#E85D3F] px-3.5 py-1.5 text-xs font-semibold text-white transition-all active:scale-[0.98] hover:bg-[#D14A2D] disabled:opacity-60"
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

                <div className="relative z-10">
                  <CociCodeEditor
                    value={currentCode}
                    onChange={(next) =>
                      setHeroCodes((prev) => ({ ...prev, [activeRecipe.id]: next }))
                    }
                    onRun={handleRunHero}
                    ariaLabel="Ejecutor interactivo de recetas .coci"
                    minHeightClass="min-h-[220px] h-[220px]"
                  />
                </div>

                <div className="relative z-10 border-t border-white/10 bg-[#0F172A] px-4 py-3">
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

                  <AnimatePresence mode="wait">
                    {!showHeroResult && !heroRun.loading && (
                      <motion.p
                        key="hero-idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="font-mono text-xs text-[#64748B]"
                      >
                        Pulsa &laquo;Ejecutar en Java&raquo; o Ctrl+Enter para ver la salida real
                        de {activeRecipe.filename}.
                      </motion.p>
                    )}

                    {showHeroResult && (
                      <motion.div
                        key={`hero-res-${activeRecipe.id}-${heroRun.durationMs}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                      >
                        {heroRun.output && (
                          <pre className="navy-scroll max-h-36 overflow-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#34D399]">
                            {heroRun.output}
                          </pre>
                        )}
                        {heroRun.error && (
                          <pre className="mt-1.5 whitespace-pre-wrap rounded border border-red-500/30 bg-red-950/40 p-2 font-mono text-xs text-red-300">
                            {heroRun.error}
                          </pre>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </SpotlightCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sección 2: Explorador Interactivo Full-Width "El Lenguaje en 5 Ingredientes" */}
      <section className="mx-auto w-full max-w-[1440px] px-6 py-16 lg:px-10">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0A2540] sm:text-3xl">
              El Lenguaje en 5 Ingredientes
            </h2>
            <p className="mt-2 max-w-2xl text-base text-[#425466]">
              Explora cada pilar de <code className="font-mono text-[#0284C7]">.coci</code>,
              compara su sintaxis y ejecútalo en vivo sin salir de la portada.
            </p>
          </div>
        </div>

        <SpotlightCard
          variant="light"
          className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-xs lg:grid-cols-12"
        >
          {/* Columna izquierda: 5 pilares con barra activa animada */}
          <div className="relative z-10 divide-y divide-[#E2E8F0] border-b border-[#E2E8F0] lg:col-span-4 lg:border-r lg:border-b-0">
            {LANGUAGE_PILLARS.map((pillar) => {
              const selected = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => handleSelectPillar(pillar.id)}
                  className="relative flex w-full items-center justify-between px-6 py-5 text-left transition-colors active:scale-[0.99]"
                >
                  {selected && (
                    <>
                      <motion.span
                        layoutId="pillar-active-bg"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 bg-[#F6F9FC]"
                      />
                      <motion.span
                        layoutId="pillar-active-bar"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute top-0 bottom-0 left-0 w-1 bg-[#E85D3F]"
                      />
                    </>
                  )}
                  <div className="relative z-10 flex items-center gap-3">
                    <span
                      className={`font-mono text-xs font-bold ${
                        selected ? 'text-[#E85D3F]' : 'text-[#64748B]'
                      }`}
                    >
                      {pillar.number}.
                    </span>
                    <span className="text-sm font-bold text-[#0A2540]">{pillar.title}</span>
                  </div>
                  <span className="relative z-10 hidden font-mono text-[11px] text-[#0284C7] sm:inline">
                    {pillar.shortTag}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Columna derecha: explicación, comparativa y prueba en vivo */}
          <div className="relative z-10 p-6 sm:p-8 lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="flex h-full flex-col justify-between space-y-6"
              >
                <div className="space-y-5">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-[#0A2540]">
                      {activePillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#425466] sm:text-base">
                      {activePillar.explanation}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                    <div className="overflow-hidden rounded-lg border border-[#E2E8F0]">
                      <div className="grid grid-cols-2 border-b border-[#E2E8F0] bg-[#F6F9FC] px-4 py-2 font-mono text-[11px] font-semibold text-[#425466]">
                        <span>Sintaxis .coci</span>
                        <span>Equivalente estándar</span>
                      </div>
                      <div className="divide-y divide-[#E2E8F0]">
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

                  <AnimatePresence>
                    {showPillarResult && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#0F172A] p-3.5 font-mono text-xs"
                      >
                        <div className="mb-1 flex items-center justify-between text-[11px]">
                          <span className="font-semibold text-[#34D399]">
                            Salida Java en vivo ({pillarRun.durationMs} ms)
                          </span>
                          {activePillar.sampleInput && (
                            <span className="text-[#94A3B8]">
                              stdin: {activePillar.sampleInput.trim()}
                            </span>
                          )}
                        </div>
                        <pre className="max-h-28 overflow-auto whitespace-pre-wrap text-[#E2E8F0]">
                          {pillarRun.error || pillarRun.output}
                        </pre>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
                  <button
                    type="button"
                    onClick={handleRunPillar}
                    disabled={pillarRun.loading}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F6F9FC] px-3.5 py-2 text-xs font-semibold text-[#0A2540] transition-all active:scale-[0.98] hover:border-[#0284C7] hover:text-[#0284C7] disabled:opacity-60"
                  >
                    {pillarRun.loading ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        Ejecutando...
                      </>
                    ) : (
                      <>
                        <Play className="h-3 w-3 fill-current text-[#E85D3F]" />
                        Ejecutar ejemplo
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onTryInEditor(activePillar.code, activePillar.sampleInput || '')
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E85D3F] transition-transform active:scale-[0.98] hover:underline"
                  >
                    Cargar en el Editor
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </SpotlightCard>
      </section>

      {/* Sección 3: Banda oscura de ancho completo con haces de flujo SVG animados */}
      <section className="w-full bg-[#0A2540] py-20 text-white">
        <div className="mx-auto w-full max-w-[1440px] px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
                Arquitectura del Compilador
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                De la Receta al Resultado
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                Sigue el flujo de datos animado entre etapas mientras Java procesa{' '}
                <code className="font-mono text-[#FF785A]">porcion total --&gt; 10 + 5 $</code>.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onTryInEditor(PIPELINE_RUNNABLE_CODE, '')}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-all active:scale-[0.98] hover:bg-white/10"
            >
              Probar en el Editor
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* 4 etapas conectadas con pulsos SVG animados */}
          <div className="mt-10 grid grid-cols-1 gap-3 lg:grid-cols-[1fr_64px_1fr_64px_1fr_64px_1fr] lg:items-center lg:gap-0">
            {PIPELINE_STEPS.map((item, idx) => {
              const selected = item.id === activeStep.id;
              return (
                <div key={item.id} className="contents">
                  <button
                    type="button"
                    onClick={() => setSelectedStepId(item.id)}
                    className={`relative rounded-xl border p-4 text-left transition-all active:scale-[0.98] ${
                      selected
                        ? 'border-[#E85D3F] bg-[#0F172A] shadow-lg shadow-[#E85D3F]/10'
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

                  {idx < PIPELINE_STEPS.length - 1 && (
                    <DataFlowBeam
                      beamId={idx}
                      active={idx === activeStepIndex || idx + 1 === activeStepIndex}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Tarjeta de inspección animada */}
          <SpotlightCard
            variant="dark"
            className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#0F172A] p-6 lg:p-8"
          >
            <div className="relative z-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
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
                      <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={{
                          hidden: {},
                          visible: { transition: { staggerChildren: 0.045 } },
                        }}
                        className="flex flex-wrap gap-2"
                      >
                        {activeStep.tokens.map((tok, idx) => (
                          <motion.div
                            key={`${tok.lexeme}-${idx}`}
                            variants={{
                              hidden: { opacity: 0, scale: 0.9, y: 6 },
                              visible: { opacity: 1, scale: 1, y: 0 },
                            }}
                            transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                            className="flex items-center gap-2 rounded-md border border-white/10 bg-[#0A2540] px-3 py-1.5 font-mono text-xs"
                          >
                            <span className="font-semibold text-[#FF785A]">{tok.lexeme}</span>
                            <span className="text-[#64748B]">|</span>
                            <span className="text-[#38BDF8]">{tok.type}</span>
                          </motion.div>
                        ))}
                      </motion.div>
                    ) : activeStep.codeView ? (
                      <pre className="rounded-lg border border-white/10 bg-[#0A2540] p-4 font-mono text-xs text-[#34D399]">
                        {activeStep.codeView}
                      </pre>
                    ) : (
                      <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={{
                          hidden: {},
                          visible: { transition: { staggerChildren: 0.045 } },
                        }}
                        className="rounded-lg border border-white/10 bg-[#0A2540] p-4 font-mono text-xs leading-relaxed text-[#E2E8F0]"
                      >
                        {activeStep.lines.map((line, i) => (
                          <motion.div
                            key={i}
                            variants={{
                              hidden: { opacity: 0, x: -6 },
                              visible: { opacity: 1, x: 0 },
                            }}
                          >
                            {line}
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </SpotlightCard>
        </div>
      </section>
    </div>
  );
}
