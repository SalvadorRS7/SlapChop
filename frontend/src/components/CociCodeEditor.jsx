import { forwardRef, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { highlightCoci, TOKEN_CLASS_MAP } from '../utils/cociHighlighter.js';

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
    <div className={`overflow-hidden rounded-lg border border-white/10 bg-[#0A2540] ${className}`}>
      {(filename || onTryInEditor) && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#071A2E] px-4 py-2.5">
          <span className="font-mono text-xs font-medium text-[#94A3B8]">
            {filename || 'receta.coci'}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] font-medium text-[#E2E8F0] transition-colors hover:bg-white/10"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-[#34D399]" />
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
                className="inline-flex items-center gap-1 rounded-md bg-[#E85D3F] px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#D14A2D]"
              >
                Probar en el Editor
                <ArrowRight className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>
      )}

      <div className="navy-scroll flex overflow-x-auto font-mono text-[13px] leading-6">
        {showLineNumbers && (
          <div
            aria-hidden="true"
            className="select-none border-r border-white/10 bg-[#071A2E] px-3.5 py-3.5 text-right text-[#64748B]"
          >
            {lines.map((_, idx) => (
              <div key={idx + 1}>{idx + 1}</div>
            ))}
          </div>
        )}
        <pre className="flex-1 p-3.5 whitespace-pre">
          <code>
            {lines.map((tokens, lineIdx) => (
              <div key={lineIdx} className="min-h-6">
                {tokens.length === 0 ? (
                  ' '
                ) : (
                  tokens.map((tok, tokIdx) => (
                    <span key={tokIdx} className={TOKEN_CLASS_MAP[tok.type] || 'text-[#F8FAFC]'}>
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
    <div className={`relative flex bg-[#0A2540] ${minHeightClass} ${className}`}>
      <div
        ref={gutterRef}
        aria-hidden="true"
        className="w-11 shrink-0 select-none overflow-hidden border-r border-white/10 bg-[#071A2E] py-4 pr-3 text-right font-mono text-[13px] leading-6 text-[#64748B]"
      >
        {Array.from({ length: lineCount }, (_, idx) => (
          <div key={idx + 1}>{idx + 1}</div>
        ))}
      </div>

      <div className="relative flex-1 overflow-hidden">
        <pre
          ref={preRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden p-4 font-mono text-[13px] leading-6 whitespace-pre"
        >
          {lines.map((tokens, lineIdx) => (
            <div key={lineIdx} className="min-h-6">
              {tokens.length === 0 ? (
                ' '
              ) : (
                tokens.map((tok, tokIdx) => (
                  <span key={tokIdx} className={TOKEN_CLASS_MAP[tok.type] || 'text-[#F8FAFC]'}>
                    {tok.value}
                  </span>
                ))
              )}
            </div>
          ))}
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
          className="navy-scroll relative z-10 h-full w-full resize-none overflow-auto bg-transparent p-4 font-mono text-[13px] leading-6 text-transparent caret-[#E85D3F] whitespace-pre placeholder:text-[#64748B] selection:bg-[#E85D3F]/30 focus:outline-none"
        />
      </div>
    </div>
  );
});

export default CociCodeEditor;
