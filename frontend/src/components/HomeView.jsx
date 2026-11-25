import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChefHat,
  Code2,
  Cpu,
  Flame,
  Loader2,
  Play,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  API_URL,
  COMPILER_PIPELINE,
  HERO_RECIPES,
  KITCHEN_DICTIONARY,
} from '../data/slapchopData.js';

export default function HomeView({ onNavigate, onTryInEditor }) {
  const [selectedRecipeId, setSelectedRecipeId] = useState(HERO_RECIPES[0].id);
  const [heroRunState, setHeroRunState] = useState({
    loading: false,
    recipeId: null,
    output: '',
    error: '',
    durationMs: null,
  });

  const [activeStageId, setActiveStageId] = useState(COMPILER_PIPELINE[0].id);
  const [activeKeywordId, setActiveKeywordId] = useState(KITCHEN_DICTIONARY[0].id);

  const activeRecipe =
    HERO_RECIPES.find((item) => item.id === selectedRecipeId) || HERO_RECIPES[0];
  const activeStage =
    COMPILER_PIPELINE.find((item) => item.id === activeStageId) || COMPILER_PIPELINE[0];
  const activeKeyword =
    KITCHEN_DICTIONARY.find((item) => item.id === activeKeywordId) || KITCHEN_DICTIONARY[0];

  const handleSelectRecipe = (id) => {
    setSelectedRecipeId(id);
    setHeroRunState({
      loading: false,
      recipeId: null,
      output: '',
      error: '',
      durationMs: null,
    });
  };

  const handleRunHeroRecipe = async () => {
    if (heroRunState.loading) return;
    const recipeToRun = activeRecipe;
    setHeroRunState({
      loading: true,
      recipeId: recipeToRun.id,
      output: '',
      error: '',
      durationMs: null,
    });
    const startedAt = performance.now();

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: recipeToRun.code, input: '' }),
      });
      const payload = await response.json();
      const elapsed = Math.round(performance.now() - startedAt);
      setHeroRunState({
        loading: false,
        recipeId: recipeToRun.id,
        output: typeof payload.output === 'string' ? payload.output : '',
        error: typeof payload.error === 'string' ? payload.error : '',
        durationMs: elapsed,
      });
    } catch (err) {
      const elapsed = Math.round(performance.now() - startedAt);
      setHeroRunState({
        loading: false,
        recipeId: recipeToRun.id,
        output: '',
        error: `No se pudo conectar con el servidor Java en ${API_URL}. (${err.message})`,
        durationMs: elapsed,
      });
    }
  };

  const showHeroResult = heroRunState.recipeId === activeRecipe.id && !heroRunState.loading;
  const heroLines = activeRecipe.code.split('\n');

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Módulo 1: Hero dividido con selector de recetas en vivo */}
      <section className="grid items-start gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6 lg:pt-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D9CBB8] bg-[#FCF8F2] px-3.5 py-1.5 text-xs font-semibold text-[#5E5249] shadow-xs">
            <ChefHat className="h-4 w-4 text-[#C2410C]" />
            <span>Taller Culinario de Código • Extensión .coci</span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-[#1C1815] sm:text-5xl lg:leading-[1.12]">
            Cocina algoritmos con <span className="italic text-[#C2410C]">sabor a compilador</span>.
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[#4A413A] sm:text-lg">
            <strong>SlapChop</strong> transforma el diseño de compiladores en un taller de cocina
            interactivo. Declara variables con{' '}
            <code className="rounded bg-[#EAE0D0] px-1.5 py-0.5 font-mono text-sm font-semibold text-[#1C1815]">
              porcion
            </code>
            , decide con{' '}
            <code className="rounded bg-[#EAE0D0] px-1.5 py-0.5 font-mono text-sm font-semibold text-[#1C1815]">
              servilleta
            </code>
            , repite con{' '}
            <code className="rounded bg-[#EAE0D0] px-1.5 py-0.5 font-mono text-sm font-semibold text-[#1C1815]">
              guisar
            </code>{' '}
            y ejecuta tus recetas reales mediante ANTLR4 y Java.
          </p>

          <div className="grid gap-3 pt-1 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E3D8C8] bg-[#FCF8F2] p-3.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                <Cpu className="h-4 w-4" />
                Propósito Académico
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5E5249]">
                Hacer visible cada etapa de <code className="font-mono">slapchop.g4</code>: desde
                el análisis léxico hasta la ejecución en{' '}
                <code className="font-mono">slapchopCustomVisitor</code>.
              </p>
            </div>
            <div className="rounded-xl border border-[#E3D8C8] bg-[#FCF8F2] p-3.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2F7D4E]">
                <Terminal className="h-4 w-4" />
                Motor Real en Vivo
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5E5249]">
                Cada botón de ejecución envía tu código al servidor Java en el puerto 8080 con
                soporte para <code className="font-mono">ponsarten()</code>.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('editor')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#C2410C] px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#9A3412]"
            >
              <Code2 className="h-4 w-4" />
              Abrir Estación de Editor
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('tutorial')}
              className="inline-flex items-center gap-2 rounded-xl border border-[#D4C6B3] bg-[#FCF8F2] px-5 py-3 text-sm font-bold text-[#1C1815] transition-colors hover:bg-[#EFE6D8]"
            >
              <BookOpen className="h-4 w-4 text-[#2F7D4E]" />
              Ver Recetario de Sintaxis
            </button>
          </div>
        </div>

        {/* Tarjeta interactiva de recetas en vivo */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-[#352E29] bg-[#1A1715] shadow-xl">
            <div className="border-b border-[#2D2621] bg-[#241F1B] px-4 py-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Flame className="h-4 w-4 text-[#EA580C]" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#F5EFE6]">
                    Cocina en Vivo
                  </span>
                </div>
                <span className="rounded-md bg-[#2F7D4E]/20 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#6EE7B7]">
                  {activeRecipe.tag}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Recetas de ejemplo en vivo">
                {HERO_RECIPES.map((recipe) => {
                  const selected = recipe.id === activeRecipe.id;
                  return (
                    <button
                      key={recipe.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => handleSelectRecipe(recipe.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                        selected
                          ? 'bg-[#C2410C] text-white shadow-xs'
                          : 'border border-[#3D342D] bg-[#1A1715] text-[#D6CEC3] hover:bg-[#2D2621]'
                      }`}
                    >
                      {recipe.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div key={activeRecipe.id} className="animate-fade-slide">
              <div className="border-b border-[#2D2621] bg-[#1E1A17] px-4 py-2 text-xs text-[#C7BDB1]">
                <span className="font-mono font-semibold text-[#F59E0B]">
                  {activeRecipe.filename}
                </span>{' '}
                — {activeRecipe.description}
              </div>

              <div className="dark-scroll flex max-h-[250px] overflow-auto p-3.5 font-mono text-xs leading-6 text-[#F5EFE6] sm:text-sm">
                <div
                  aria-hidden="true"
                  className="mr-3.5 select-none border-r border-[#2D2621] pr-3 text-right text-[#786B61]"
                >
                  {heroLines.map((_, idx) => (
                    <div key={idx + 1}>{idx + 1}</div>
                  ))}
                </div>
                <pre className="flex-1">
                  <code>{activeRecipe.code}</code>
                </pre>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#2D2621] bg-[#241F1B] px-4 py-3">
                <button
                  type="button"
                  onClick={handleRunHeroRecipe}
                  disabled={heroRunState.loading}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#C2410C] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#9A3412] disabled:opacity-60"
                >
                  {heroRunState.loading ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Ejecutando...
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Ejecutar aquí
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onTryInEditor(activeRecipe.code, '')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#473E37] bg-[#1A1715] px-3.5 py-2 text-xs font-semibold text-[#F5EFE6] transition-colors hover:bg-[#2D2621]"
                >
                  <Code2 className="h-3.5 w-3.5 text-[#F59E0B]" />
                  Abrir en el Editor
                </button>
              </div>

              {(heroRunState.loading || showHeroResult) && (
                <div className="border-t border-[#2D2621] bg-[#14110F] p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#A89B8E]">
                      Resultado del Intérprete Java
                    </span>
                    <div className="flex items-center gap-2">
                      {heroRunState.durationMs !== null && (
                        <span className="font-mono text-[11px] text-[#A89B8E]">
                          {heroRunState.durationMs} ms
                        </span>
                      )}
                      {heroRunState.loading ? (
                        <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
                          Procesando
                        </span>
                      ) : heroRunState.error ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-red-500/20 px-2 py-0.5 text-[11px] font-semibold text-red-300">
                          <AlertTriangle className="h-3 w-3" />
                          Error
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          Éxito
                        </span>
                      )}
                    </div>
                  </div>

                  {heroRunState.error ? (
                    <pre className="whitespace-pre-wrap break-words rounded-lg border border-red-500/40 bg-red-950/50 p-3 font-mono text-xs text-red-200">
                      {heroRunState.error}
                    </pre>
                  ) : (
                    <pre className="dark-scroll max-h-40 overflow-auto whitespace-pre-wrap break-words rounded-lg border border-[#2D2621] bg-[#1A1715] p-3 font-mono text-xs leading-relaxed text-[#E7E5E4]">
                      {heroRunState.output || '(Sin salida impresa)'}
                    </pre>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Pipeline visual interactivo del compilador */}
      <section className="mt-16 rounded-2xl border border-[#DFD2C0] bg-[#FCF8F2] p-6 shadow-xs sm:p-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C2410C]">
              <Sparkles className="h-3.5 w-3.5" />
              Arquitectura Real en Java + ANTLR4
            </div>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#1C1815] sm:text-3xl">
              De la Receta al Platillo
            </h2>
            <p className="mt-1 text-sm text-[#5E5249]">
              Haz clic en cada etapa para inspeccionar cómo viaja una instrucción de{' '}
              <code className="font-mono font-semibold">slapchop.g4</code> hasta la consola.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {COMPILER_PIPELINE.map((stage, idx) => {
            const isSelected = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStageId(stage.id)}
                className={`group relative flex flex-col items-start rounded-xl border p-3.5 text-left transition-all ${
                  isSelected
                    ? 'border-[#C2410C] bg-[#C2410C] text-white shadow-md'
                    : 'border-[#E3D8C8] bg-white text-[#1C1815] hover:border-[#C2410C]/50 hover:bg-[#FAF4EA]'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`font-mono text-xs font-bold ${
                      isSelected ? 'text-amber-200' : 'text-[#C2410C]'
                    }`}
                  >
                    ETAPA {stage.step}
                  </span>
                  {idx < COMPILER_PIPELINE.length - 1 && (
                    <ArrowRight
                      className={`hidden h-4 w-4 lg:block ${
                        isSelected ? 'text-white/80' : 'text-[#A89B8E]'
                      }`}
                    />
                  )}
                </div>
                <span className="mt-1.5 text-sm font-bold">{stage.title}</span>
                <span
                  className={`mt-0.5 font-mono text-[11px] ${
                    isSelected ? 'text-orange-100' : 'text-[#706459]'
                  }`}
                >
                  {stage.subtitle}
                </span>
              </button>
            );
          })}
        </div>

        <div
          key={activeStage.id}
          className="animate-fade-slide mt-6 grid gap-5 rounded-xl border border-[#352E29] bg-[#1A1715] p-5 text-[#F5EFE6] lg:grid-cols-12"
        >
          <div className="space-y-3 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[#C2410C] px-2 py-0.5 font-mono text-xs font-bold text-white">
                {activeStage.step}
              </span>
              <h3 className="text-lg font-bold text-white">{activeStage.title}</h3>
              <span className="rounded-md border border-[#473E37] bg-[#241F1B] px-2 py-0.5 font-mono text-xs text-[#F59E0B]">
                {activeStage.ruleRef}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#D6CEC3]">{activeStage.explanation}</p>

            <div>
              <p className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A89B8E]">
                {activeStage.sourceLabel}
              </p>
              <pre className="dark-scroll overflow-x-auto rounded-lg border border-[#2D2621] bg-[#14110F] p-3.5 font-mono text-xs leading-relaxed text-[#F5EFE6]">
                <code>{activeStage.sourceCode}</code>
              </pre>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#2D2621] bg-[#241F1B] p-4 lg:col-span-6">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6EE7B7]">
                {activeStage.detailLabel}
              </p>

              {activeStage.tokens ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeStage.tokens.map((tok, i) => (
                    <div
                      key={`${tok.text}-${i}`}
                      className="rounded-lg border border-[#473E37] bg-[#1A1715] px-2.5 py-1.5 font-mono text-xs"
                    >
                      <span className="font-bold text-[#F59E0B]">{tok.text}</span>
                      <span className="mx-1.5 text-[#786B61]">|</span>
                      <span className="text-[#6EE7B7]">{tok.type}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#E7E5E4] sm:text-sm">
                  {activeStage.detailItems.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2 rounded-lg border border-[#352E29] bg-[#1A1715] p-2.5 font-mono text-xs"
                    >
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C2410C]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => onTryInEditor(`porcion a --> 10 $\nservir #> a $`, '')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F59E0B] hover:underline"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Probar este ejemplo en el Editor
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Diccionario interactivo de cocina */}
      <section className="mt-16">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#1C1815] sm:text-3xl">
              Diccionario de Cocina
            </h2>
            <p className="mt-1 text-sm text-[#5E5249]">
              Pasa el cursor o haz clic sobre cualquier palabra clave para descubrir su equivalente
              en programación y un ejemplo listo para ejecutar.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('tutorial')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C2410C] hover:underline"
          >
            Explorar el recetario completo
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
            {KITCHEN_DICTIONARY.map((entry) => {
              const selected = entry.id === activeKeyword.id;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onMouseEnter={() => setActiveKeywordId(entry.id)}
                  onFocus={() => setActiveKeywordId(entry.id)}
                  onClick={() => setActiveKeywordId(entry.id)}
                  className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                    selected
                      ? 'border-[#C2410C] bg-[#C2410C] text-white shadow-md'
                      : 'border-[#DFD2C0] bg-[#FCF8F2] text-[#1C1815] hover:border-[#C2410C]/50 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md px-2 py-0.5 font-mono text-xs font-bold ${
                        selected
                          ? 'bg-black/25 text-amber-200'
                          : 'bg-[#1A1715] text-[#F5EFE6]'
                      }`}
                    >
                      {entry.keyword}
                    </span>
                    <span
                      className={`text-[11px] font-semibold ${
                        selected ? 'text-orange-100' : 'text-[#706459]'
                      }`}
                    >
                      {entry.category}
                    </span>
                  </div>
                  <p
                    className={`mt-3 text-xs font-semibold ${
                      selected ? 'text-white' : 'text-[#4A413A]'
                    }`}
                  >
                    {entry.equivalent}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <div
              key={activeKeyword.id}
              className="animate-fade-slide flex h-full flex-col justify-between rounded-2xl border border-[#352E29] bg-[#1A1715] p-5 text-[#F5EFE6] shadow-lg"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2D2621] pb-3">
                  <div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F59E0B]">
                      {activeKeyword.category}
                    </span>
                    <h3 className="mt-0.5 font-mono text-xl font-bold text-white">
                      {activeKeyword.keyword}
                    </h3>
                  </div>
                  <span className="rounded-lg border border-[#2F7D4E]/40 bg-[#2F7D4E]/20 px-2.5 py-1 font-mono text-xs font-semibold text-[#6EE7B7]">
                    ≈ {activeKeyword.equivalent}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#D6CEC3]">
                  {activeKeyword.description}
                </p>

                <div className="mt-4">
                  <p className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A89B8E]">
                    Ejemplo vivo en .coci
                    {activeKeyword.sampleInput ? ` (entrada: ${activeKeyword.sampleInput.trim()})` : ''}
                  </p>
                  <pre className="dark-scroll overflow-x-auto rounded-xl border border-[#2D2621] bg-[#14110F] p-3.5 font-mono text-xs leading-relaxed text-[#F5EFE6]">
                    <code>{activeKeyword.snippet}</code>
                  </pre>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#2D2621] pt-4">
                <span className="text-xs text-[#A89B8E]">
                  Listo para probar en la estación
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onTryInEditor(activeKeyword.snippet, activeKeyword.sampleInput || '')
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#C2410C] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#9A3412]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Probar en el Editor
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
