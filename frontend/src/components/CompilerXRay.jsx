import { useMemo, useState } from 'react';
import { Code2, Cpu, GitBranch, Layers } from 'lucide-react';
import { XRAY_EXAMPLES } from '../data/slapchopData.js';

const TOKEN_BADGE_STYLES = {
  type: 'border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8]',
  keyword: 'border-[#FF551A]/40 bg-[#FF551A]/10 text-[#FF551A]',
  relop: 'border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8]',
  operator: 'border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8]',
  number: 'border-[#F59E0B]/40 bg-[#F59E0B]/10 text-[#F59E0B]',
  terminator: 'border-[#F59E0B]/50 bg-[#F59E0B]/15 text-[#F59E0B]',
  delimiter: 'border-[#F472B6]/40 bg-[#F472B6]/10 text-[#F472B6]',
  identifier: 'border-[#4B5563]/60 bg-[#181B22] text-[#F4F3EF]',
};

export default function CompilerXRay({ onOpenInIde }) {
  const [selectedExampleId, setSelectedExampleId] = useState(XRAY_EXAMPLES[0].id);
  const [selectedTokenId, setSelectedTokenId] = useState(XRAY_EXAMPLES[0].tokens[0].id);
  const [selectedNodeId, setSelectedNodeId] = useState(XRAY_EXAMPLES[0].tokens[0].astNodeId);

  const example = useMemo(
    () => XRAY_EXAMPLES.find((item) => item.id === selectedExampleId) || XRAY_EXAMPLES[0],
    [selectedExampleId]
  );

  const nodeMap = useMemo(() => {
    const map = new Map();
    for (const node of example.ast.nodes) {
      map.set(node.id, node);
    }
    return map;
  }, [example]);

  const activePathIds = useMemo(() => {
    const set = new Set();
    let curr = nodeMap.get(selectedNodeId);
    while (curr) {
      set.add(curr.id);
      curr = curr.parentId ? nodeMap.get(curr.parentId) : null;
    }
    return set;
  }, [nodeMap, selectedNodeId]);

  const activeToken = useMemo(
    () => example.tokens.find((tok) => tok.id === selectedTokenId) || null,
    [example, selectedTokenId]
  );

  const activeNode = useMemo(
    () => nodeMap.get(selectedNodeId) || example.ast.nodes[0],
    [nodeMap, selectedNodeId, example]
  );

  const handleSelectExample = (nextId) => {
    const next = XRAY_EXAMPLES.find((item) => item.id === nextId) || XRAY_EXAMPLES[0];
    setSelectedExampleId(next.id);
    setSelectedTokenId(next.tokens[0].id);
    setSelectedNodeId(next.tokens[0].astNodeId);
  };

  const handleSelectToken = (tok) => {
    setSelectedTokenId(tok.id);
    setSelectedNodeId(tok.astNodeId);
  };

  const handleSelectNode = (node) => {
    setSelectedNodeId(node.id);
    const matchingTok = example.tokens.find((tok) => tok.astNodeId === node.id);
    setSelectedTokenId(matchingTok ? matchingTok.id : null);
  };

  return (
    <section className="mx-auto max-w-[1600px] px-4 py-12 sm:px-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#232730] pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-xs font-semibold tracking-widest text-[#FF551A] uppercase">
            01 // RAYOS X DEL COMPILADOR (LEXER → TOKENS → AST)
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F4F3EF] sm:text-3xl">
            Anatomía interna de <span className="font-mono text-[#38BDF8]">slapchop.g4</span>
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#9CA3AF]">
            Selecciona una sentencia real de SlapChop y haz clic en cualquier token léxico o nodo
            del árbol sintáctico para rastrear cómo la evalúa{' '}
            <code className="font-mono text-[#F4F3EF]">slapchopCustomVisitor</code>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap border border-[#232730] bg-[#121419]" role="tablist" aria-label="Sentencias para analizar">
            {XRAY_EXAMPLES.map((item) => {
              const active = item.id === example.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectExample(item.id)}
                  className={`border-r border-[#232730] px-3.5 py-2 text-xs font-semibold transition-colors last:border-r-0 ${
                    active
                      ? 'bg-[#FF551A] text-[#0B0C0E]'
                      : 'text-[#9CA3AF] hover:bg-[#181B22] hover:text-[#F4F3EF]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onOpenInIde(example.runnableCode, '')}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#232730] bg-[#121419] px-3 py-2 font-mono text-xs font-semibold text-[#F4F3EF] transition-colors hover:border-[#FF551A] hover:text-[#FF551A]"
          >
            <Code2 className="h-3.5 w-3.5" />
            Abrir en IDE
          </button>
        </div>
      </div>

      {/* Sentencia fuente + Flujo de Tokens */}
      <div className="border-x border-b border-[#232730] bg-[#121419]">
        <div className="flex flex-col justify-between gap-2 border-b border-[#232730] bg-[#0E1014] px-4 py-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="rounded-sm border border-[#FF551A]/40 bg-[#FF551A]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#FF551A]">
              regla: {example.tag}
            </span>
            <code className="font-mono text-xs text-[#F4F3EF] sm:text-sm">
              {example.statement}
            </code>
          </div>
          <span className="font-mono text-[11px] text-[#6B7280]">
            {example.tokens.length} tokens emitidos
          </span>
        </div>

        <div className="p-4">
          <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
            <Layers className="h-3.5 w-3.5 text-[#38BDF8]" />
            Flujo de Tokens (<code className="text-[#F4F3EF]">CommonTokenStream</code>) — haz clic
            para resaltar en el AST
          </div>

          <div className="flex flex-wrap gap-2">
            {example.tokens.map((tok) => {
              const isSelected = tok.id === selectedTokenId;
              const style = TOKEN_BADGE_STYLES[tok.category] || TOKEN_BADGE_STYLES.identifier;
              return (
                <button
                  key={tok.id}
                  type="button"
                  onClick={() => handleSelectToken(tok)}
                  className={`flex items-center gap-2 rounded-sm border px-2.5 py-1.5 font-mono text-xs transition-all ${style} ${
                    isSelected
                      ? 'ring-2 ring-[#FF551A] ring-offset-1 ring-offset-[#121419]'
                      : 'opacity-85 hover:opacity-100'
                  }`}
                >
                  <span className="text-[10px] font-bold tracking-wider uppercase opacity-80">
                    {tok.tokenType}
                  </span>
                  <span className="h-3 w-px bg-current opacity-30" />
                  <span className="font-semibold text-[#F4F3EF]">{tok.lexeme}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* AST SVG + Inspector en español */}
      <div className="grid grid-cols-1 border-x border-b border-[#232730] bg-[#0D0F13] lg:grid-cols-12">
        <div className="border-b border-[#232730] p-4 lg:col-span-7 lg:border-r lg:border-b-0">
          <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-[#9CA3AF]">
            <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider">
              <GitBranch className="h-3.5 w-3.5 text-[#FF551A]" />
              Árbol Sintáctico (AST) — <code className="text-[#F4F3EF]">slapchopParser</code>
            </span>
            <span>Haz clic en un nodo</span>
          </div>

          <div className="ide-scroll overflow-x-auto border border-[#232730] bg-[#0B0C0E] p-2">
            <svg
              viewBox={example.ast.viewBox}
              className="h-[290px] w-full min-w-[540px]"
              role="img"
              aria-label={`Árbol sintáctico de ${example.label}`}
            >
              {example.ast.nodes.map((node) => {
                if (!node.parentId) return null;
                const parent = nodeMap.get(node.parentId);
                if (!parent) return null;
                const isActiveEdge =
                  activePathIds.has(node.id) && activePathIds.has(parent.id);
                return (
                  <line
                    key={`${parent.id}-${node.id}`}
                    x1={parent.x}
                    y1={parent.y + 18}
                    x2={node.x}
                    y2={node.y - 18}
                    stroke={isActiveEdge ? '#FF551A' : '#262B36'}
                    strokeWidth={isActiveEdge ? 2 : 1.25}
                  />
                );
              })}

              {example.ast.nodes.map((node) => {
                const isSelected = node.id === selectedNodeId;
                const isOnPath = activePathIds.has(node.id);
                const boxWidth = Math.max(94, Math.min(132, node.label.length * 8.2 + 26));
                const boxHeight = 36;
                const isToken = node.kind === 'token';

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => handleSelectNode(node)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={-boxWidth / 2}
                      y={-boxHeight / 2}
                      width={boxWidth}
                      height={boxHeight}
                      rx={3}
                      fill={isSelected ? '#FF551A' : isOnPath ? '#1A1F29' : '#121419'}
                      stroke={
                        isSelected
                          ? '#FF551A'
                          : isOnPath
                          ? '#FF551A'
                          : isToken
                          ? '#38BDF8'
                          : '#2E3440'
                      }
                      strokeWidth={isSelected ? 2 : 1}
                      strokeOpacity={isSelected || isOnPath ? 1 : 0.6}
                    />
                    <text
                      textAnchor="middle"
                      y={-2}
                      fill={isSelected ? '#0B0C0E' : '#F4F3EF'}
                      fontSize="10.5"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {node.label}
                    </text>
                    <text
                      textAnchor="middle"
                      y={11}
                      fill={isSelected ? '#1C1917' : isToken ? '#10B981' : '#8B949E'}
                      fontSize="9.2"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {node.sublabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        <div className="flex flex-col justify-between bg-[#121419] p-5 lg:col-span-5">
          <div key={`${example.id}-${activeNode.id}-${activeToken?.id || 'none'}`} className="animate-panel-in space-y-4">
            <div className="flex items-center justify-between border-b border-[#232730] pb-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#F4F3EF]">
                <Cpu className="h-4 w-4 text-[#FF551A]" />
                Inspector del Nodo / Token
              </span>
              <span className="rounded-sm border border-[#232730] bg-[#0B0C0E] px-2 py-0.5 font-mono text-[11px] text-[#10B981]">
                {activeNode.kind === 'rule' ? 'Regla del Parser' : 'Hoja Terminal'}
              </span>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="border border-[#232730] bg-[#0B0C0E] p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#6B7280]">
                    Nodo AST activo
                  </p>
                  <p className="mt-1 font-mono text-sm font-bold text-[#FF551A]">
                    {activeNode.label}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-[#9CA3AF]">
                    {activeNode.sublabel}
                  </p>
                </div>

                <div className="border border-[#232730] bg-[#0B0C0E] p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#6B7280]">
                    Método Visitor
                  </p>
                  <p className="mt-1 font-mono text-xs font-semibold text-[#38BDF8] break-all">
                    {activeNode.visitorMethod}
                  </p>
                </div>
              </div>

              <div className="border border-[#232730] bg-[#0B0C0E] p-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#6B7280]">
                  Regla en slapchop.g4
                </p>
                <p className="mt-1 font-mono text-xs text-[#10B981] break-words">
                  {activeToken ? activeToken.lexerRule : activeNode.grammarRule}
                </p>
              </div>

              <div className="border border-[#232730] bg-[#0B0C0E] p-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#6B7280]">
                  Evaluación Semántica
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#D1D5DB]">
                  {activeToken ? activeToken.explanation : activeNode.explanation}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-4 border-t border-[#232730] pt-3 text-xs text-[#6B7280]">
            {example.summary}
          </p>
        </div>
      </div>
    </section>
  );
}
