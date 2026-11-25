import { forwardRef, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { highlightCoci, TOKEN_CLASS_MAP } from '../utils/cociHighlighter.js';

const NO_LIGATURES_STYLE = {
  fontVariantLigatures: 'none',
  fontFeatureSettings: '"liga" 0, "calt" 0',
};

export function CociHighlightedPre({
  code,
  filename,
  sampleInput = '',
  onTryInEditor,
  showLineNumbers = true,
  className = '',
}) {
  const [copied, setCopied] = useState(false);
  const lines = useMemo(() => highlightCoci(code), [code]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className={`overflow-hidden rounded-lg border border-white/[0.08] bg-[#0B0C0E] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] ${className}`}
    >
      {(filename || onTryInEditor) && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] bg-[#0E0F12] px-4 py-2">
          <span className="font-mono text-xs font-medium text-[#8A8F98]">
            {filename || 'receta.coci'}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] font-medium text-[#D0D6E0] transition-colors active:scale-[0.98] hover:bg-white/[0.07]"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-[#10B981]" />
                  ¡Copiado!
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  Copiar
                </>
              )}
            </button>

            {onTryInEditor && (
              <button
                type="button"
                onClick={() => onTryInEditor(code, sampleInput)}
                className="inline-flex items-center gap-1 rounded-md bg-[#E85D3F] px-2.5 py-1 text-[11px] font-medium text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)] transition-colors active:scale-[0.98] hover:bg-[#F97316]"
              >
                Probar en el Editor
                <ArrowRight className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>
      )}

      <div className="obsidian-scroll flex overflow-x-auto font-mono text-[13px] leading-6">
        {showLineNumbers && (
          <div
            aria-hidden="true"
            className="select-none border-r border-white/[0.06] bg-[#090A0C] px-3.5 py-3.5 text-right text-[#4E535C]"
          >
            {lines.map((_, idx) => (
              <div key={idx + 1}>{idx + 1}</div>
            ))}
          </div>
        )}
        <pre className="flex-1 p-3.5 whitespace-pre" style={NO_LIGATURES_STYLE}>
          <code style={NO_LIGATURES_STYLE}>
            {lines.map((tokens, lineIdx) => (
              <div key={lineIdx} className="min-h-6">
                {tokens.length === 0 ? (
                  ' '
                ) : (
                  tokens.map((tok, tokIdx) => (
                    <span key={tokIdx} className={TOKEN_CLASS_MAP[tok.type] || 'text-[#F7F8F8]'}>
                      {tok.value}
                    </span>
                  ))
                )}
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}

const CociCodeEditor = forwardRef(function CociCodeEditor(
  {
    value,
    onChange,
    onRun,
    errorLine = null,
    ariaLabel = 'Editor de código .coci',
    placeholder = 'Escribe tu código .coci aquí...',
    className = '',
    minHeightClass = 'min-h-[240px]',
  },
  forwardedRef
) {
  const internalRef = useRef(null);
  const preRef = useRef(null);
  const gutterRef = useRef(null);

  const setTextareaRef = (node) => {
    internalRef.current = node;
    if (typeof forwardedRef === 'function') {
      forwardedRef(node);
    } else if (forwardedRef) {
      forwardedRef.current = node;
    }
  };

  const lines = useMemo(() => highlightCoci(value), [value]);
  const lineCount = Math.max(1, lines.length);

  const handleScroll = (event) => {
    const { scrollTop, scrollLeft } = event.currentTarget;
    if (preRef.current) {
      preRef.current.scrollTop = scrollTop;
      preRef.current.scrollLeft = scrollLeft;
    }
    if (gutterRef.current) {
      gutterRef.current.scrollTop = scrollTop;
    }
  };

  const handleKeyDown = (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter' && onRun) {
      event.preventDefault();
      onRun();
      return;
    }

    if (event.key === 'Tab') {
      event.preventDefault();
      const target = event.target;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = `${value.slice(0, start)}  ${value.slice(end)}`;
      onChange(updated);
      requestAnimationFrame(() => {
        target.selectionStart = start + 2;
        target.selectionEnd = start + 2;
      });
    }
  };

  return (
    <div className={`relative flex bg-[#0B0C0E] ${minHeightClass} ${className}`}>
      <div
        ref={gutterRef}
        aria-hidden="true"
        className="w-11 shrink-0 select-none overflow-hidden border-r border-white/[0.06] bg-[#090A0C] py-4 text-right font-mono text-[13px] leading-6 text-[#4E535C]"
        style={NO_LIGATURES_STYLE}
      >
        {Array.from({ length: lineCount }, (_, idx) => {
          const lineNum = idx + 1;
          const isError = errorLine === lineNum;
          return (
            <div
              key={lineNum}
              data-error-line={isError ? 'true' : undefined}
              className={`pr-3 ${
                isError
                  ? 'border-r-2 border-[#F97316] bg-red-500/20 font-semibold text-red-400'
                  : ''
              }`}
            >
              {lineNum}
            </div>
          );
        })}
      </div>

      <div className="relative flex-1 overflow-hidden">
        <pre
          ref={preRef}
          aria-hidden="true"
          style={NO_LIGATURES_STYLE}
          className="pointer-events-none absolute inset-0 overflow-hidden p-4 font-mono text-[13px] leading-6 whitespace-pre"
        >
          {lines.map((tokens, lineIdx) => {
            const isError = errorLine === lineIdx + 1;
            return (
              <div
                key={lineIdx}
                className={`min-h-6 ${isError ? '-mx-4 bg-red-500/[0.12] px-4' : ''}`}
              >
                {tokens.length === 0 ? (
                  ' '
                ) : (
                  tokens.map((tok, tokIdx) => (
                    <span key={tokIdx} className={TOKEN_CLASS_MAP[tok.type] || 'text-[#F7F8F8]'}>
                      {tok.value}
                    </span>
                  ))
                )}
              </div>
            );
          })}
          {value.endsWith('\n') ? '\n' : ''}
        </pre>

        <textarea
          ref={setTextareaRef}
          aria-label={ariaLabel}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          wrap="off"
          placeholder={placeholder}
          style={NO_LIGATURES_STYLE}
          className="obsidian-scroll relative z-10 h-full w-full resize-none overflow-auto bg-transparent p-4 font-mono text-[13px] leading-6 text-transparent caret-[#F97316] whitespace-pre placeholder:text-[#4E535C] selection:bg-[#F97316]/25 focus:outline-none"
        />
      </div>
    </div>
  );
});

export default CociCodeEditor;
