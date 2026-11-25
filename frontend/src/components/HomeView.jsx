import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Loader2,
  Play,
  Terminal,
} from 'lucide-react';
import { API_URL, HERO_RECIPES } from '../data/slapchopData.js';
import CociCodeEditor from './CociCodeEditor.jsx';
import CompilerXRay from './CompilerXRay.jsx';
import PeriodicMatrix from './PeriodicMatrix.jsx';

export default function HomeView({ onNavigate, onTryInEditor }) {
  const [selectedRecipeId, setSelectedRecipeId] = useState(HERO_RECIPES[0].id);
  const [heroCodeMap, setHeroCodeMap] = useState(() =>
    Object.fromEntries(HERO_RECIPES.map((r) => [r.id, r.code]))
  );
  const [heroRun, setHeroRun] = useState({
    loading: false,
    recipeId: null,
    output: '',
    error: '',
    durationMs: null,
  });

  const activeRecipe =
    HERO_RECIPES.find((item) => item.id === selectedRecipeId) || HERO_RECIPES[0];
  const activeCode = heroCodeMap[activeRecipe.id] ?? activeRecipe.code;

  const handleSelectRecipe = (id) => {
    setSelectedRecipeId(id);
    setHeroRun({
      loading: false,
      recipeId: null,
      output: '',
      error: '',
      durationMs: null,
    });
  };

  const handleRunHero = async () => {
    if (heroRun.loading) return;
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
        body: JSON.stringify({ code: activeCode, input: '' }),
      });
      const data = await response.json();
      setHeroRun({
        loading: false,
        recipeId: targetId,
        output: typeof data.output === 'string' ? data.output : '',
        error: typeof data.error === 'string' ? data.error : '',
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

  const showResult = heroRun.recipeId === activeRecipe.id && !heroRun.loading;

  return (
    <div>
      {/* Hero asimétrico */}
      <section className="mx-auto max-w-[1600px] px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-sm border border-[#232730] bg-[#121419] px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#38BDF8] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF551A]" />
                ANTLR4 4.9.2 • JVM COMPILER WORKBENCH • .COCI
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-[#F4F3EF] sm:text-5xl lg:leading-[1.08]">
                Sintaxis de cocina.{' '}
                <span className="text-[#FF551A]">Compilación real en Java.</span>
              </h1>

              <p className="text-base leading-relaxed text-[#9CA3AF]">
                <strong className="text-[#F4F3EF]">SlapChop</strong> convierte el diseño de
                analizadores léxicos, sintácticos y visitantes AST en un laboratorio técnico.
                Escribe código <code className="font-mono text-[#38BDF8]">.coci</code> con{' '}
                <code className="font-mono text-[#FF551A]">porcion</code>,{' '}
                <code className="font-mono text-[#FF551A]">servilleta</code> y{' '}
                <code className="font-mono text-[#FF551A]">guisar</code>, e inspecciona su
                ejecución directa en{' '}
                <code className="font-mono text-[#F4F3EF]">slapchopCustomVisitor</code>.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('editor')}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#FF551A] px-5 py-2.5 text-sm font-bold text-[#0B0C0E] transition-colors hover:bg-[#FF6E3D]"
                >
                  <Code2 className="h-4 w-4" />
                  Abrir IDE Completo
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('tutorial')}
                  className="inline-flex items-center gap-2 rounded-sm border border-[#232730] bg-[#121419] px-5 py-2.5 text-sm font-semibold text-[#F4F3EF] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
                >
                  <BookOpen className="h-4 w-4" />
                  Documentación Interactiva
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 border border-[#232730] bg-[#121419] divide-x divide-[#232730] font-mono">
              <div className="p-3">
                <p className="text-[10px] uppercase tracking-wider text-[#6B7280]">Gramática</p>
                <p className="mt-1 text-xs font-bold text-[#F4F3EF]">slapchop.g4</p>
              </div>
              <div className="p-3">
                <p className="text-[10px] uppercase tracking-wider text-[#6B7280]">Intérprete</p>
                <p className="mt-1 text-xs font-bold text-[#38BDF8]">CustomVisitor</p>
              </div>
              <div className="p-3">
                <p className="text-[10px] uppercase tracking-wider text-[#6B7280]">Endpoint</p>
                <p className="mt-1 text-xs font-bold text-[#10B981]">:8080/api/execute</p>
              </div>
            </div>
          </div>

          {/* Ejecutor en vivo del Hero */}
          <div className="border border-[#232730] bg-[#121419] lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#232730] bg-[#0E1014] px-3 py-2">
              <div className="flex flex-wrap items-center" role="tablist" aria-label="Recetas en vivo">
                {HERO_RECIPES.map((recipe) => {
                  const selected = recipe.id === activeRecipe.id;
                  return (
                    <button
                      key={recipe.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => handleSelectRecipe(recipe.id)}
                      className={`border-b-2 px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                        selected
                          ? 'border-[#FF551A] text-[#F4F3EF]'
                          : 'border-transparent text-[#6B7280] hover:text-[#D1D5DB]'
                      }`}
                    >
                      {recipe.filename}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onTryInEditor(activeCode, '')}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#232730] bg-[#121419] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#9CA3AF] hover:border-[#38BDF8] hover:text-[#38BDF8]"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  Abrir en IDE
                </button>
                <button
                  type="button"
                  onClick={handleRunHero}
                  disabled={heroRun.loading}
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[#FF551A] px-3 py-1.5 font-mono text-xs font-bold text-[#0B0C0E] transition-colors hover:bg-[#FF6E3D] disabled:opacity-60"
                >
                  {heroRun.loading ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Ejecutando...
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Ejecutar en Java
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="border-b border-[#232730] bg-[#121419] px-4 py-2 font-mono text-[11px] text-[#8B949E]">
              // {activeRecipe.summary}
            </div>

            <CociCodeEditor
              value={activeCode}
              onChange={(next) =>
                setHeroCodeMap((prev) => ({ ...prev, [activeRecipe.id]: next }))
              }
              onRun={handleRunHero}
              ariaLabel="Editor interactivo de portada .coci"
              minHeightClass="min-h-[210px] h-[210px]"
            />

            <div className="border-t border-[#232730] bg-[#0D0F13]">
              <div className="flex items-center justify-between border-b border-[#232730] px-4 py-2 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#9CA3AF]">
                  <Terminal className="h-3.5 w-3.5 text-[#10B981]" />
                  SALIDA JVM (POST /api/execute)
                </span>
                <div className="flex items-center gap-2">
                  {heroRun.durationMs !== null && (
                    <span className="text-[#6B7280]">{heroRun.durationMs} ms</span>
                  )}
                  {heroRun.loading ? (
                    <span className="text-[#F59E0B]">EJECUTANDO</span>
                  ) : showResult && heroRun.error ? (
                    <span className="inline-flex items-center gap-1 text-red-400">
                      <AlertTriangle className="h-3 w-3" />
                      ERROR
                    </span>
                  ) : showResult ? (
                    <span className="inline-flex items-center gap-1 text-[#10B981]">
                      <CheckCircle2 className="h-3 w-3" />
                      HTTP 200 • OK
                    </span>
                  ) : (
                    <span className="text-[#6B7280]">LISTO</span>
                  )}
                </div>
              </div>

              <div className="ide-scroll max-h-40 overflow-y-auto p-3 font-mono text-xs">
                {!showResult && !heroRun.loading && (
                  <p className="text-[#6B7280]">
                    Presiona &laquo;Ejecutar en Java&raquo; o Ctrl+Enter para compilar y correr{' '}
                    {activeRecipe.filename}.
                  </p>
                )}
                {showResult && heroRun.output && (
                  <pre className="whitespace-pre-wrap leading-relaxed text-[#10B981]">
                    {heroRun.output}
                  </pre>
                )}
                {showResult && heroRun.error && (
                  <pre className="mt-2 whitespace-pre-wrap border border-red-500/40 bg-red-950/30 p-2 text-red-300">
                    {heroRun.error}
                  </pre>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-[#232730]">
        <CompilerXRay onOpenInIde={onTryInEditor} />
      </div>

      <div className="border-t border-[#232730]">
        <PeriodicMatrix onOpenInIde={onTryInEditor} />
      </div>
    </div>
  );
}
