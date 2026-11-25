import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Flame,
  Loader2,
  Play,
  Soup,
  Sparkles,
  Utensils,
} from 'lucide-react';
import {
  API_URL,
  CHEF_GLOSSARY,
  HERO_RECIPES,
  WHY_PILLARS,
} from '../data/slapchopData.js';
import CociCodeEditor from './CociCodeEditor.jsx';

function PillarIcon({ tone }) {
  if (tone === 'coral') {
    return (
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E85D3F]/12 text-[#E85D3F]">
        <Utensils className="h-5 w-5" />
      </div>
    );
  }
  if (tone === 'saffron') {
    return (
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F59E0B]/15 text-[#D97706]">
        <Flame className="h-5 w-5" />
      </div>
    );
  }
  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#16A34A]/12 text-[#16A34A]">
      <Sparkles className="h-5 w-5" />
    </div>
  );
}

function GlossaryIcon({ type }) {
  if (type === 'bowl' || type === 'pot') {
    return <Soup className="h-4 w-4 text-[#E85D3F]" />;
  }
  if (type === 'flame') {
    return <Flame className="h-4 w-4 text-[#F59E0B]" />;
  }
  if (type === 'leaf') {
    return <Sparkles className="h-4 w-4 text-[#16A34A]" />;
  }
  return <Utensils className="h-4 w-4 text-[#E85D3F]" />;
}

export default function HomeView({ onNavigate, onTryInEditor }) {
  const [selectedRecipeId, setSelectedRecipeId] = useState(HERO_RECIPES[0].id);
  const [heroCodes, setHeroCodes] = useState(() =>
    Object.fromEntries(HERO_RECIPES.map((r) => [r.id, r.code]))
  );
  const [runState, setRunState] = useState({
    loading: false,
    recipeId: null,
    output: '',
    error: '',
    durationMs: null,
  });

  const activeRecipe =
    HERO_RECIPES.find((r) => r.id === selectedRecipeId) || HERO_RECIPES[0];
  const currentCode = heroCodes[activeRecipe.id] ?? activeRecipe.code;

  const handleSelectTab = (id) => {
    setSelectedRecipeId(id);
    setRunState({
      loading: false,
      recipeId: null,
      output: '',
      error: '',
      durationMs: null,
    });
  };

  const handleRunHero = async () => {
    if (runState.loading) return;
    const targetId = activeRecipe.id;
    setRunState({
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
      setRunState({
        loading: false,
        recipeId: targetId,
        output: typeof payload.output === 'string' ? payload.output : '',
        error: typeof payload.error === 'string' ? payload.error : '',
        durationMs: Math.round(performance.now() - started),
      });
    } catch (err) {
      setRunState({
        loading: false,
        recipeId: targetId,
        output: '',
        error: `No pudimos conectarnos con el servidor en ${API_URL}. (${err.message})`,
        durationMs: Math.round(performance.now() - started),
      });
    }
  };

  const showResult = runState.recipeId === activeRecipe.id && !runState.loading;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      {/* Sección Hero */}
      <section className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-6 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/30 bg-[#FEF3C7]/60 px-3.5 py-1.5 text-xs font-semibold text-[#92400E]">
            <Soup className="h-4 w-4 text-[#E85D3F]" />
            <span>Tu lenguaje de programación con sabor a cocina • .coci</span>
          </div>

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#1E1B18] sm:text-5xl lg:leading-[1.12]">
            Aprende a programar{' '}
            <span className="text-[#E85D3F]">como si siguieras una receta.</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[#5C534A] sm:text-lg">
            <strong>SlapChop</strong> convierte la programación en algo cercano y divertido.
            Declara ingredientes con{' '}
            <code className="rounded-md bg-[#F5EDE4] px-1.5 py-0.5 font-mono text-sm font-semibold text-[#E85D3F]">
              porcion
            </code>
            , toma decisiones con{' '}
            <code className="rounded-md bg-[#F5EDE4] px-1.5 py-0.5 font-mono text-sm font-semibold text-[#E85D3F]">
              servilleta
            </code>{' '}
            y repite pasos con{' '}
            <code className="rounded-md bg-[#F5EDE4] px-1.5 py-0.5 font-mono text-sm font-semibold text-[#E85D3F]">
              guisar
            </code>
            , mientras un compilador real en Java ejecuta tus ideas al instante.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('editor')}
              className="inline-flex items-center gap-2 rounded-full bg-[#E85D3F] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#D14A2D] hover:shadow-md"
            >
              <Code2 className="h-4 w-4" />
              Empezar a Programar
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('tutorial')}
              className="inline-flex items-center gap-2 rounded-full border border-[#E3D7CB] bg-white px-6 py-3 text-sm font-bold text-[#1E1B18] shadow-xs transition-colors hover:bg-[#F9F3EC]"
            >
              <BookOpen className="h-4 w-4 text-[#16A34A]" />
              Aprender en el Tutorial
            </button>
          </div>
        </div>

        {/* Tarjeta interactiva: Prueba una Receta en Vivo */}
        <div className="lg:col-span-6">
          <div className="soft-card-shadow overflow-hidden rounded-2xl border border-[#EFE6DD] bg-white">
            <div className="border-b border-[#EFE6DD] bg-[#FFF9F4] px-5 py-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E85D3F]/12 text-[#E85D3F]">
                    <Flame className="h-4 w-4" />
                  </span>
                  <h2 className="font-display text-base font-bold text-[#1E1B18]">
                    Prueba una Receta en Vivo
                  </h2>
                </div>
                <span className="font-mono text-xs text-[#756A60]">{activeRecipe.filename}</span>
              </div>

              <div
                className="mt-3 flex flex-wrap gap-1.5"
                role="tablist"
                aria-label="Recetas de demostración"
              >
                {HERO_RECIPES.map((recipe) => {
                  const isSelected = recipe.id === activeRecipe.id;
                  return (
                    <button
                      key={recipe.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleSelectTab(recipe.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                        isSelected
                          ? 'bg-[#E85D3F] text-white shadow-xs'
                          : 'border border-[#EFE6DD] bg-white text-[#5C534A] hover:bg-[#F5EDE4]'
                      }`}
                    >
                      {recipe.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-4">
              <div className="overflow-hidden rounded-xl border border-[#2B3344]">
                <CociCodeEditor
                  value={currentCode}
                  onChange={(next) =>
                    setHeroCodes((prev) => ({ ...prev, [activeRecipe.id]: next }))
                  }
                  onRun={handleRunHero}
                  ariaLabel="Editor de prueba en vivo"
                  minHeightClass="min-h-[200px] h-[200px]"
                />
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleRunHero}
                  disabled={runState.loading}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E85D3F] px-5 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#D14A2D] disabled:opacity-60 sm:text-sm"
                >
                  {runState.loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Cocinando...
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 fill-current" />
                      Ejecutar Receta
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onTryInEditor(currentCode, '')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#EFE6DD] bg-[#FFFDF9] px-4 py-2 text-xs font-semibold text-[#5C534A] transition-colors hover:border-[#E85D3F]/40 hover:text-[#E85D3F]"
                >
                  Abrir en el Editor
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {(runState.loading || showResult) && (
                <div className="animate-gentle-in mt-4 rounded-xl border border-[#EFE6DD] bg-[#FFFDF9] p-3.5">
                  <div className="mb-2 flex items-center justify-between">
                    {runState.loading ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D97706]">
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        Ejecutando tu receta en Java...
                      </span>
                    ) : runState.error ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#DC2626]">
                        <AlertCircle className="h-4 w-4" />
                        ¡Ups! Hubo un detalle en la receta
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16A34A]">
                        <CheckCircle2 className="h-4 w-4" />
                        ¡Receta lista!
                      </span>
                    )}

                    {runState.durationMs !== null && (
                      <span className="font-mono text-[11px] text-[#756A60]">
                        {runState.durationMs} ms
                      </span>
                    )}
                  </div>

                  {runState.error ? (
                    <pre className="whitespace-pre-wrap rounded-lg border border-red-200 bg-red-50 p-3 font-mono text-xs text-red-800">
                      {runState.error}
                    </pre>
                  ) : (
                    <pre className="slate-scroll max-h-36 overflow-auto whitespace-pre-wrap rounded-lg border border-[#DCFCE7] bg-[#F0FDF4] p-3 font-mono text-xs leading-relaxed text-[#14532D]">
                      {runState.output || '(La receta terminó sin imprimir texto)'}
                    </pre>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ¿Por qué SlapChop? (3 pilares amigables) */}
      <section className="mt-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#F59E0B]/15 px-3 py-1 text-xs font-bold text-[#B45309]">
            Simple, visual y real
          </span>
          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#1E1B18]">
            ¿Por qué SlapChop?
          </h2>
          <p className="mt-2 text-base text-[#5C534A]">
            Diseñado para disfrutar aprendiendo cómo funciona un lenguaje de programación desde
            cero.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {WHY_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="soft-card-shadow rounded-2xl border border-[#EFE6DD] bg-white p-6 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <PillarIcon tone={pillar.tone} />
              <h3 className="font-display mt-4 text-lg font-bold text-[#1E1B18]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C534A]">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Glosario del Chef */}
      <section className="mt-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded-full bg-[#16A34A]/12 px-3 py-1 text-xs font-bold text-[#15803D]">
              Diccionario rápido
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#1E1B18]">
              Glosario del Chef
            </h2>
            <p className="mt-1 text-base text-[#5C534A]">
              Traduce al instante los ingredientes de SlapChop a conceptos de programación y
              pruébalos con un clic.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('tutorial')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E85D3F] hover:underline"
          >
            Ver todas las lecciones
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CHEF_GLOSSARY.map((item) => (
            <div
              key={item.id}
              className="soft-card-shadow flex flex-col justify-between rounded-2xl border border-[#EFE6DD] bg-white p-5 transition-all hover:border-[#E85D3F]/35"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF5F2]">
                      <GlossaryIcon type={item.iconType} />
                    </span>
                    <code className="font-mono text-sm font-bold text-[#E85D3F]">
                      {item.keyword}
                    </code>
                  </div>
                  <span className="rounded-full bg-[#F5EDE4] px-2.5 py-0.5 text-xs font-semibold text-[#5C534A]">
                    → {item.meaning}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#5C534A]">{item.description}</p>

                <div className="mt-3.5 rounded-xl bg-[#1E2430] px-3.5 py-2.5 font-mono text-xs text-[#F8FAFC]">
                  <code>{item.exampleLine}</code>
                </div>
              </div>

              <div className="mt-4 flex justify-end border-t border-[#F4ECE3] pt-3">
                <button
                  type="button"
                  onClick={() => onTryInEditor(item.snippet, item.sampleInput || '')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF5F2] px-3.5 py-1.5 text-xs font-bold text-[#E85D3F] transition-colors hover:bg-[#E85D3F] hover:text-white"
                >
                  <Play className="h-3 w-3 fill-current" />
                  Probar en el Editor
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
