import { useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';

export default function CodeBlock({
  code,
  filename = 'recipe.coci',
  sampleInput = '',
  onTryInEditor,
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

  return (
    <div className="overflow-hidden rounded-xl border border-[#292524] bg-[#1C1917] shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#292524] bg-[#24201E] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#D94826]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D97706]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#2F7D4E]" />
          <span className="ml-1.5 font-mono text-xs font-medium text-[#D6D3D1]">
            {filename}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#44403C] bg-[#292524] px-2.5 py-1 text-xs font-medium text-[#E7E5E4] transition-colors hover:bg-[#36312F]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#4ADE80]" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy
              </>
            )}
          </button>

          {onTryInEditor && (
            <button
              type="button"
              onClick={() => onTryInEditor(code, sampleInput)}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#D94826] px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#B8391B]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Try in Editor
            </button>
          )}
        </div>
      </div>

      <pre className="dark-scroll overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#F5EFE6] sm:text-sm">
        <code>{code}</code>
      </pre>
    </div>
  );
}
