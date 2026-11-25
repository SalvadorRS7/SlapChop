import { forwardRef, useMemo, useRef } from 'react';
import { highlightCoci, TOKEN_CLASS_MAP } from '../utils/cociHighlighter.js';

export function CociHighlightedPre({ code, showLineNumbers = false, className = '' }) {
  const lines = useMemo(() => highlightCoci(code), [code]);

  return (
    <div
      className={`ide-scroll flex overflow-x-auto bg-[#0B0C0E] font-mono text-[13px] leading-6 ${className}`}
    >
      {showLineNumbers && (
        <div
          aria-hidden="true"
          className="select-none border-r border-[#232730] bg-[#0D0F13] px-3 py-3 text-right text-[#4B5563]"
        >
          {lines.map((_, idx) => (
            <div key={idx + 1}>{idx + 1}</div>
          ))}
        </div>
      )}
      <pre className="flex-1 p-3 whitespace-pre">
        <code>
          {lines.map((tokens, lineIdx) => (
            <div key={lineIdx} className="min-h-6">
              {tokens.length === 0 ? (
                ' '
              ) : (
                tokens.map((tok, tokIdx) => (
                  <span key={tokIdx} className={TOKEN_CLASS_MAP[tok.type] || 'text-[#F4F3EF]'}>
                    {tok.value}
                  </span>
                ))
              )}
            </div>
          ))}
        </code>
      </pre>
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
    <div className={`relative flex bg-[#0B0C0E] ${minHeightClass} ${className}`}>
      <div
        ref={gutterRef}
        aria-hidden="true"
        className="w-12 shrink-0 select-none overflow-hidden border-r border-[#232730] bg-[#0E1014] py-4 pr-3 text-right font-mono text-[13px] leading-6 text-[#4B5563]"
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
                  <span key={tokIdx} className={TOKEN_CLASS_MAP[tok.type] || 'text-[#F4F3EF]'}>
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
          className="ide-scroll relative z-10 h-full w-full resize-none overflow-auto bg-transparent p-4 font-mono text-[13px] leading-6 text-transparent caret-[#FF551A] whitespace-pre placeholder:text-[#4B5563] selection:bg-[#FF551A]/30 focus:outline-none"
        />
      </div>
    </div>
  );
});

export default CociCodeEditor;
