import { ArrowRight, BookOpen, ChefHat, Code2, Cpu, Terminal, Utensils } from 'lucide-react';
import CodeBlock from './CodeBlock.jsx';
import { HOME_SNIPPET, KITCHEN_GLOSSARY } from '../data/slapchopData.js';

const FEATURES = [
  {
    icon: Cpu,
    title: 'Real ANTLR4 + Java Engine',
    description:
      'Your .coci code is tokenized, parsed by slapchop.g4, and executed by slapchopCustomVisitor on the live Java backend.',
    accent: 'bg-[#D94826]/10 text-[#D94826]',
  },
  {
    icon: Utensils,
    title: 'Culinary Syntax (.coci)',
    description:
      'Variables, conditionals, and loops read like a kitchen recipe: porcion, cebolla, servilleta, microondas, and guisar.',
    accent: 'bg-[#2F7D4E]/10 text-[#2F7D4E]',
  },
  {
    icon: Terminal,
    title: 'Interactive Input & Console',
    description:
      'Supply Standard Input lines for ponsarten() and inspect captured stdout separately from syntax or runtime errors.',
    accent: 'bg-[#D97706]/10 text-[#B45309]',
  },
  {
    icon: BookOpen,
    title: 'Guided Week 1 Tutorial',
    description:
      'Step-by-step documentation with verified grammar examples you can load directly into the playground with one click.',
    accent: 'bg-[#1C1917]/10 text-[#1C1917]',
  },
];

export default function HomeView({ onNavigate, onTryInEditor }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <section className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E7DFD5] bg-[#FFFDF9] px-3.5 py-1.5 text-xs font-semibold text-[#6B625B] shadow-xs">
            <ChefHat className="h-4 w-4 text-[#D94826]" />
            <span>ANTLR4 Culinary Programming Language • .coci</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-[#1C1917] sm:text-5xl">
            Write code like a <span className="text-[#D94826]">recipe</span>, compile it for real.
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[#57534E] sm:text-lg">
            <strong>SlapChop</strong> turns compiler concepts into kitchen-inspired Spanish
            keywords. Declare <code className="rounded bg-[#EFE8DE] px-1.5 py-0.5 text-sm font-semibold text-[#1C1917]">porcion</code> variables,
            branch with <code className="rounded bg-[#EFE8DE] px-1.5 py-0.5 text-sm font-semibold text-[#1C1917]">servilleta</code>,
            loop with <code className="rounded bg-[#EFE8DE] px-1.5 py-0.5 text-sm font-semibold text-[#1C1917]">guisar</code>,
            and serve results straight from the Java interpreter.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('editor')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#D94826] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#B8391B]"
            >
              <Code2 className="h-4 w-4" />
              Open Editor
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('tutorial')}
              className="inline-flex items-center gap-2 rounded-xl border border-[#D6CEC3] bg-[#FFFDF9] px-5 py-3 text-sm font-bold text-[#1C1917] transition-colors hover:bg-[#F3ECE2]"
            >
              <BookOpen className="h-4 w-4 text-[#2F7D4E]" />
              Read Tutorial
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-[#E7DFD5] bg-[#FFFDF9] p-3 shadow-sm">
            <CodeBlock
              code={HOME_SNIPPET}
              filename="bienvenida.coci"
              onTryInEditor={onTryInEditor}
            />
            <p className="mt-2.5 px-1 text-xs text-[#6B625B]">
              Valid syntax from <code className="font-mono font-medium">slapchop.g4</code> and{' '}
              <code className="font-mono font-medium">test.coci</code>. Click{' '}
              <strong>Try in Editor</strong> to execute it on the backend.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#1C1917]">
              Why SlapChop?
            </h2>
            <p className="text-sm text-[#6B625B]">
              Built to make lexical analysis, parsing, and AST interpretation tangible and fun.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, description, accent }) => (
            <div
              key={title}
              className="rounded-2xl border border-[#E7DFD5] bg-[#FFFDF9] p-5 shadow-xs transition-shadow hover:shadow-md"
            >
              <div className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl ${accent}`}>
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-[#1C1917]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-2xl border border-[#E7DFD5] bg-[#FFFDF9] p-6 shadow-xs sm:p-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-[#1C1917]">Kitchen-to-Code Glossary</h2>
            <p className="text-sm text-[#6B625B]">
              Core SlapChop tokens defined in <code className="font-mono">slapchop.g4</code>.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('tutorial')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D94826] hover:underline"
          >
            Full language guide
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {KITCHEN_GLOSSARY.map((item) => (
            <div
              key={item.token}
              className="rounded-xl border border-[#EFE8DE] bg-[#FAF7F2] p-3.5"
            >
              <span className="inline-block rounded bg-[#1C1917] px-2 py-0.5 font-mono text-xs font-semibold text-[#F5EFE6]">
                {item.token}
              </span>
              <p className="mt-2 text-xs font-medium text-[#44403C]">{item.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
