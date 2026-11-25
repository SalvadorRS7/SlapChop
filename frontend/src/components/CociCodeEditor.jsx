import { forwardRef, useMemo, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { highlightCoci, TOKEN_CLASS_MAP } from '../utils/cociHighlighter.js';

export function CociHighlightedPre({
  code,
  filename,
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
    <div className={`overflow-hidden rounded-xl border border-[#2B3344] bg-[#1E2430] shadow-sm ${className}`}>
      {filename && (
        <div className="flex items-center justify-between border-b border-[#2B3344] bg-[#171C26] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E85D3F]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
            <span className="ml-1.5 font-mono text-xs font-medium text-[#CBD5E1]">
              {filename}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#3B4659] bg-[#252D3D] px-2.5 py-1 text-xs font-semibold text-[#E2E8F0] transition-colors hover:bg-[#313B4F]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#4ADE80]" />
                ¡Copiado!
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copiar
              </>
            )}
          </button>
        </div>
      )}

      <div className="slate-scroll flex overflow-x-auto font-mono text-[13px] leading-6">
        {showLineNumbers && (
          <div
            aria-hidden="true"
            className="select-none border-r border-[#2B3344] bg-[#171C26] px-3.5 py-3.5 text-right text-[#64748B]"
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
    placeholder = 'Escribe tu receta .coci aquí...',
    className = '',
    minHeightClass = 'min-h-[260px]',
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
    <div className={`relative flex bg-[#1E2430] ${minHeightClass} ${className}`}>
      <div
        ref={gutterRef}
        aria-hidden="true"
        className="w-12 shrink-0 select-none overflow-hidden border-r border-[#2B3344] bg-[#171C26] py-4 pr-3 text-right font-mono text-[13px] leading-6 text-[#64748B]"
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
          className="slate-scroll relative z-10 h-full w-full resize-none overflow-auto bg-transparent p-4 font-mono text-[13px] leading-6 text-transparent caret-[#E85D3F] whitespace-pre placeholder:text-[#64748B] selection:bg-[#E85D3F]/30 focus:outline-none"
        />
      </div>
    </div>
  );
});

export default CociCodeEditor;
