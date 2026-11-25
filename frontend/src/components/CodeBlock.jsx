import { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';

export default function CodeBlock({
  code,
  filename = 'receta.coci',
  sampleInput = '',
  onTryInEditor,
  showLineNumbers = false,
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const lines = code.split('\n');

  return (
    <div className="overflow-hidden rounded-xl border border-[#352E29] bg-[#1A1715] shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2D2621] bg-[#241F1B] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#C2410C]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D97706]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#2F7D4E]" />
          <span className="ml-1.5 font-mono text-xs font-medium text-[#E5DDD3]">
            {filename}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#473E37] bg-[#2D2621] px-2.5 py-1 text-xs font-semibold text-[#EDE6DD] transition-colors hover:bg-[#3A312B]"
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

          {onTryInEditor && (
            <button
              type="button"
              onClick={() => onTryInEditor(code, sampleInput)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C2410C] px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#9A3412]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Probar en el Editor
            </button>
          )}
        </div>
      </div>

      {showLineNumbers ? (
        <div className="dark-scroll flex overflow-x-auto p-3.5 font-mono text-xs leading-6 text-[#F5EFE6] sm:text-sm">
          <div
            aria-hidden="true"
            className="mr-3.5 select-none border-r border-[#2D2621] pr-3 text-right text-[#786B61]"
          >
            {lines.map((_, idx) => (
              <div key={idx + 1}>{idx + 1}</div>
            ))}
          </div>
          <pre className="flex-1">
            <code>{code}</code>
          </pre>
        </div>
      ) : (
        <pre className="dark-scroll overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#F5EFE6] sm:text-sm">
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
}
