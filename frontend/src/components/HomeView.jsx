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
import { parseErrorLine } from '../utils/cociHighlighter.js';
import CociCodeEditor, { CociHighlightedPre } from './CociCodeEditor.jsx';
import SpotlightCard from './SpotlightCard.jsx';

function DataFlowBeam({ active, beamId }) {
  return (
    <div className="hidden items-center justify-center lg:flex" aria-hidden="true">
      <svg viewBox="0 0 64 24" className="h-6 w-full overflow-visible">
        <defs>
          <linearGradient id={`beam-grad-${beamId}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F97316" stopOpacity="0" />
            <stop offset="50%" stopColor={active ? '#F97316' : '#E2E8F0'} stopOpacity="0.95" />
            <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line
          x1="2"
          y1="12"
          x2="62"
          y2="12"
          stroke={active ? 'rgba(249, 115, 22, 0.45)' : 'rgba(255, 255, 255, 0.1)'}
          strokeWidth="1.25"
        />
        <motion.line
          x1="-18"
          y1="12"
          x2="18"
          y2="12"
          stroke={`url(#beam-grad-${beamId})`}
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ x: 0 }}
          animate={{ x: [0, 64] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: 'linear',
            delay: beamId * 0.35,
          }}
        />
        <motion.circle
          cy="12"
          r="2.2"
          fill={active ? '#F97316' : '#F7F8F8'}
          initial={{ cx: 2, opacity: 0 }}
          animate={{ cx: [2, 62], opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 1.8,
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
      {/* Sección 1: Hero con iluminación cenital estilo Linear */}
      <section className="linear-overhead-glow relative overflow-hidden border-b border-white/[0.06]">
        <div className="mx-auto w-full max-w-[1440px] px-6 pt-12 pb-16 lg:px-10 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 xl:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: 'easeOut' }}
              className="space-y-6 lg:col-span-5 lg:pt-3"
            >
              <h1 className="text-4xl font-medium tracking-[-0.03em] text-[#F7F8F8] sm:text-5xl xl:text-[3.25rem] xl:leading-[1.06]">
                Un lenguaje de cocina{' '}
                <span className="text-[#8A8F98]">diseñado para compilarse de verdad.</span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#8A8F98] sm:text-lg">
                SlapChop combina instrucciones en español inspiradas en la cocina con un analizador
                real en ANTLR4 y un visitante en Java para ejecutar recetas{' '}
                <code className="font-mono text-sm text-[#F97316]">.coci</code> con precisión.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('editor')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#E85D3F] px-5 py-2.5 text-sm font-medium text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.22)] transition-all active:scale-[0.98] hover:bg-[#F97316]"
                >
                  Abrir Editor
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('tutorial')}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-[#F7F8F8] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all active:scale-[0.98] hover:bg-white/[0.08]"
                >
                  Explorar Tutorial
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-5 font-mono text-[11px] text-[#8A8F98]">
                <span className="rounded border border-white/[0.08] bg-white/[0.02] px-2.5 py-1">
                  ANTLR4.9.2
                </span>
                <span className="rounded border border-white/[0.08] bg-white/[0.02] px-2.5 py-1">
                  Visitor Java
                </span>
                <span className="rounded border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-[#F97316]">
                  .coci
                </span>
              </div>
            </motion.div>

            {/* Ventana elevada estilo Linear para ejecución en vivo */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: 0.05, ease: 'easeOut' }}
              className="lg:col-span-7"
            >
              <SpotlightCard className="overflow-hidden rounded-xl border border-white/[0.09] bg-[#0F1012] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.09),0_24px_64px_-16px_rgba(0,0,0,0.85)]">
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] bg-[#0B0C0E] px-4 py-2.5">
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
                            selected ? 'text-[#F7F8F8]' : 'text-[#8A8F98] hover:text-[#F7F8F8]'
                          }`}
                        >
                          {selected && (
                            <motion.span
                              layoutId="hero-recipe-tab"
                              transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                              className="absolute inset-0 rounded-md bg-white/[0.08] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]"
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
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#E85D3F] px-3.5 py-1.5 text-xs font-medium text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)] transition-all active:scale-[0.98] hover:bg-[#F97316] disabled:opacity-60"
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
                    errorLine={
                      showHeroResult && heroRun.error ? parseErrorLine(heroRun.error) : null
                    }
                    ariaLabel="Ejecutor interactivo de recetas .coci"
                    minHeightClass="min-h-[220px] h-[220px]"
                  />
                </div>

                <div className="relative z-10 border-t border-white/[0.06] bg-[#0B0C0E] px-4 py-3">
                  {showHeroResult && (
                    <motion.div
                      key={`hero-glow-${activeRecipe.id}-${heroRun.durationMs}`}
                      initial={{ opacity: 0, scaleX: 0.4 }}
                      animate={{ opacity: [0, 1, 0.5], scaleX: 1 }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                      className={`pointer-events-none absolute top-0 right-0 left-0 h-[2px] ${
                        heroRun.error
                          ? 'bg-gradient-to-r from-transparent via-[#F97316] to-transparent shadow-[0_0_14px_2px_rgba(249,115,22,0.5)]'
                          : 'bg-gradient-to-r from-transparent via-[#10B981] to-transparent shadow-[0_0_14px_2px_rgba(16,185,129,0.5)]'
                      }`}
                    />
                  )}
                  <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
                    <span className="inline-flex items-center gap-1.5 text-[#8A8F98]">
                      <Terminal className="h-3.5 w-3.5 text-[#F97316]" />
                      <span>POST /api/execute</span>
                      <span className="text-[#525866]">• {activeRecipe.filename}</span>
                    </span>

                    <div className="flex items-center gap-2">
                      {heroRun.durationMs !== null && (
                        <span className="text-[#525866]">{heroRun.durationMs} ms</span>
                      )}
                      {heroRun.loading ? (
                        <span className="text-[#FBBF24]">Procesando...</span>
                      ) : showHeroResult && heroRun.error ? (
                        <span className="inline-flex items-center gap-1 font-medium text-red-400">
                          <AlertCircle className="h-3 w-3" />
                          Error
                        </span>
                      ) : showHeroResult ? (
                        <span className="inline-flex items-center gap-1 font-medium text-[#10B981]">
                          <CheckCircle2 className="h-3 w-3" />
                          200 OK
                        </span>
                      ) : (
                        <span className="text-[#525866]">Listo</span>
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
                        className="font-mono text-xs text-[#525866]"
                      >
                        Pulsa &laquo;Ejecutar en Java&raquo; o Ctrl+Enter para compilar y correr{' '}
                        {activeRecipe.filename}.
                      </motion.p>
                    )}

                    {showHeroResult && (
                      <motion.div
                        key={`hero-res-${activeRecipe.id}-${heroRun.durationMs}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                      >
                        {heroRun.output && (
                          <pre className="obsidian-scroll max-h-36 overflow-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#10B981]">
                            {heroRun.output}
                          </pre>
                        )}
                        {heroRun.error && (
                          <pre className="mt-1.5 whitespace-pre-wrap rounded border border-red-500/30 bg-red-950/30 p-2 font-mono text-xs text-red-300">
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

      {/* Sección 2: Split Bento con bordes 1px "El Lenguaje en 5 Ingredientes" */}
      <section className="mx-auto w-full max-w-[1440px] px-6 py-18 lg:px-10">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl font-medium tracking-[-0.03em] text-[#F7F8F8] sm:text-3xl">
            El Lenguaje en 5 Ingredientes
          </h2>
          <p className="mt-2 text-base text-[#8A8F98]">
            Cada estructura de <code className="font-mono text-[#F97316]">.coci</code> mapeada
            directamente a su equivalente de programación y lista para ejecutarse.
          </p>
        </div>

        <SpotlightCard className="grid grid-cols-1 overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.015] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.09)] lg:grid-cols-12">
          <div className="relative z-10 divide-y divide-white/[0.06] border-b border-white/[0.06] lg:col-span-4 lg:border-r lg:border-b-0">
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
                        className="absolute inset-0 bg-white/[0.04]"
                      />
                      <motion.span
                        layoutId="pillar-active-bar"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute top-0 bottom-0 left-0 w-0.5 bg-[#F97316]"
                      />
                    </>
                  )}
                  <div className="relative z-10 flex items-center gap-3">
                    <span
                      className={`font-mono text-xs ${
                        selected ? 'font-semibold text-[#F97316]' : 'text-[#525866]'
                      }`}
                    >
                      0{pillar.number}
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        selected ? 'text-[#F7F8F8]' : 'text-[#8A8F98]'
                      }`}
                    >
                      {pillar.title}
                    </span>
                  </div>
                  <span className="relative z-10 hidden font-mono text-[11px] text-[#525866] sm:inline">
                    {pillar.shortTag}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative z-10 bg-[#0F1012]/60 p-6 sm:p-8 lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.16 }}
                className="flex h-full flex-col justify-between space-y-6"
              >
                <div className="space-y-5">
                  <div>
                    <h3 className="text-lg font-medium tracking-[-0.02em] text-[#F7F8F8]">
                      {activePillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#8A8F98] sm:text-base">
                      {activePillar.explanation}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                    <div className="overflow-hidden rounded-lg border border-white/[0.07] bg-[#0B0C0E]">
                      <div className="grid grid-cols-2 border-b border-white/[0.06] bg-white/[0.02] px-4 py-2 font-mono text-[11px] text-[#8A8F98]">
                        <span>Sintaxis .coci</span>
                        <span>Equivalente</span>
                      </div>
                      <div className="divide-y divide-white/[0.06]">
                        {activePillar.comparisons.map((row) => (
                          <div
                            key={row.coci}
                            className="grid grid-cols-1 gap-1 px-4 py-2.5 font-mono text-xs sm:grid-cols-2 sm:gap-3"
                          >
                            <code className="text-[#F97316]">{row.coci}</code>
                            <code className="text-[#8A8F98]">{row.standard}</code>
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
                        className="overflow-hidden rounded-lg border border-white/[0.08] bg-[#0B0C0E] p-3.5 font-mono text-xs"
                      >
                        <div className="mb-1 flex items-center justify-between text-[11px]">
                          <span className="font-medium text-[#10B981]">
                            Salida JVM ({pillarRun.durationMs} ms)
                          </span>
                          {activePillar.sampleInput && (
                            <span className="text-[#8A8F98]">
                              stdin: {activePillar.sampleInput.trim()}
                            </span>
                          )}
                        </div>
                        <pre className="max-h-28 overflow-auto whitespace-pre-wrap text-[#D0D6E0]">
                          {pillarRun.error || pillarRun.output}
                        </pre>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                  <button
                    type="button"
                    onClick={handleRunPillar}
                    disabled={pillarRun.loading}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#F7F8F8] transition-all active:scale-[0.98] hover:bg-white/[0.08] disabled:opacity-60"
                  >
                    {pillarRun.loading ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        Ejecutando...
                      </>
                    ) : (
                      <>
                        <Play className="h-3 w-3 fill-current text-[#F97316]" />
                        Ejecutar ejemplo
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onTryInEditor(activePillar.code, activePillar.sampleInput || '')
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F97316] transition-transform active:scale-[0.98] hover:text-[#FB923C]"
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

      {/* Sección 3: Pipeline animado "De la Receta al Resultado" */}
      <section className="w-full border-t border-white/[0.06] bg-[#0B0C0E] py-20">
        <div className="mx-auto w-full max-w-[1440px] px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium tracking-wider text-[#F97316] uppercase">
                Pipeline ANTLR4 + JVM
              </p>
              <h2 className="mt-2 text-2xl font-medium tracking-[-0.03em] text-[#F7F8F8] sm:text-3xl">
                De la Receta al Resultado
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#8A8F98] sm:text-base">
                Inspecciona en tiempo real cómo se transforma{' '}
                <code className="font-mono text-[#F7F8F8]">porcion total --&gt; 10 + 5 $</code> a
                través de las cuatro etapas del compilador.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onTryInEditor(PIPELINE_RUNNABLE_CODE, '')}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#F7F8F8] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all active:scale-[0.98] hover:bg-white/[0.08]"
            >
              Probar en el Editor
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 lg:grid-cols-[1fr_64px_1fr_64px_1fr_64px_1fr] lg:items-center lg:gap-0">
            {PIPELINE_STEPS.map((item, idx) => {
              const selected = item.id === activeStep.id;
              return (
                <div key={item.id} className="contents">
                  <button
                    type="button"
                    onClick={() => setSelectedStepId(item.id)}
                    className={`rounded-xl border p-4 text-left transition-all active:scale-[0.98] ${
                      selected
                        ? 'border-[#F97316]/60 bg-[#0F1012] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)]'
                        : 'border-white/[0.07] bg-white/[0.02] hover:border-white/[0.14]'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className={selected ? 'font-semibold text-[#F97316]' : 'text-[#525866]'}>
                        0{item.step}
                      </span>
                      <span className="text-[11px] text-[#8A8F98]">{item.subtitle}</span>
                    </div>
                    <p className="mt-2 text-sm font-medium text-[#F7F8F8]">{item.title}</p>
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

          <SpotlightCard className="mt-6 overflow-hidden rounded-xl border border-white/[0.08] bg-[#0F1012] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.09)] lg:p-8">
            <div className="relative z-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.18 }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-4">
                    <div>
                      <h3 className="text-base font-medium text-[#F7F8F8]">
                        {activeStep.step}. {activeStep.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#8A8F98]">{activeStep.explanation}</p>
                    </div>
                    <span className="rounded border border-white/[0.08] bg-[#08090A] px-2.5 py-1 font-mono text-xs text-[#7DD3FC]">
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
                          visible: { transition: { staggerChildren: 0.04 } },
                        }}
                        className="flex flex-wrap gap-2"
                      >
                        {activeStep.tokens.map((tok, idx) => (
                          <motion.div
                            key={`${tok.lexeme}-${idx}`}
                            variants={{
                              hidden: { opacity: 0, scale: 0.92, y: 5 },
                              visible: { opacity: 1, scale: 1, y: 0 },
                            }}
                            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                            className="flex items-center gap-2 rounded-md border border-white/[0.08] bg-[#08090A] px-3 py-1.5 font-mono text-xs"
                          >
                            <span className="font-medium text-[#F97316]">{tok.lexeme}</span>
                            <span className="text-[#525866]">|</span>
                            <span className="text-[#7DD3FC]">{tok.type}</span>
                          </motion.div>
                        ))}
                      </motion.div>
                    ) : activeStep.codeView ? (
                      <pre className="rounded-lg border border-white/[0.07] bg-[#08090A] p-4 font-mono text-xs text-[#10B981]">
                        {activeStep.codeView}
                      </pre>
                    ) : (
                      <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={{
                          hidden: {},
                          visible: { transition: { staggerChildren: 0.04 } },
                        }}
                        className="rounded-lg border border-white/[0.07] bg-[#08090A] p-4 font-mono text-xs leading-relaxed text-[#D0D6E0]"
                      >
                        {activeStep.lines.map((line, i) => (
                          <motion.div
                            key={i}
                            variants={{
                              hidden: { opacity: 0, x: -5 },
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

      {/* Sección 4: CTA de cierre con iluminación superior estilo Linear */}
      <section className="w-full border-t border-white/[0.06] bg-[#08090A] py-20">
        <div className="mx-auto w-full max-w-[1440px] px-6 lg:px-10">
          <SpotlightCard className="linear-overhead-glow overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0F1012] px-6 py-14 text-center shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] sm:px-12">
            <div className="relative z-10 mx-auto max-w-2xl space-y-5">
              <h2 className="text-3xl font-medium tracking-[-0.03em] text-[#F7F8F8] sm:text-4xl">
                Empieza a compilar tus propias recetas{' '}
                <code className="font-mono text-[#F97316]">.coci</code>.
              </h2>
              <p className="text-base leading-relaxed text-[#8A8F98]">
                Importa archivos locales, experimenta en el editor en vivo o recorre la
                referencia oficial paso a paso.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('editor')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#E85D3F] px-6 py-2.5 text-sm font-medium text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.22)] transition-all active:scale-[0.98] hover:bg-[#F97316]"
                >
                  Abrir Editor
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('tutorial')}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.04] px-6 py-2.5 text-sm font-medium text-[#F7F8F8] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all active:scale-[0.98] hover:bg-white/[0.08]"
                >
                  Explorar Tutorial
                </button>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>
    </div>
  );
}
