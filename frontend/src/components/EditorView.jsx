import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Play,
  RotateCcw,
  Terminal,
  Trash2,
} from 'lucide-react';
import { API_URL, EDITOR_PRESETS } from '../data/slapchopData.js';

export default function EditorView({ code, setCode, stdin, setStdin, onResetDemo }) {
  const [selectedPreset, setSelectedPreset] = useState('demo-test');
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState({
    hasRun: false,
    output: '',
    error: '',
    durationMs: null,
    networkError: false,
  });

  const lineCount = useMemo(() => Math.max(1, code.split('\n').length), [code]);

  const handlePresetChange = (event) => {
    const presetId = event.target.value;
    setSelectedPreset(presetId);
    const preset = EDITOR_PRESETS.find((item) => item.id === presetId);
    if (preset) {
      setCode(preset.code);
      setStdin(preset.input);
    }
  };

  const handleClearConsole = () => {
    setResult({
      hasRun: false,
      output: '',
      error: '',
      durationMs: null,
      networkError: false,
    });
  };

  const handleReset = () => {
    setSelectedPreset('demo-test');
    onResetDemo();
    handleClearConsole();
  };

  const handleRun = async () => {
    if (isRunning) return;
    setIsRunning(true);
    const startedAt = performance.now();

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code,
          input: stdin,
        }),
      });

      const payload = await response.json();
      const elapsed = Math.round(performance.now() - startedAt);

      setResult({
        hasRun: true,
        output: typeof payload.output === 'string' ? payload.output : '',
        error: typeof payload.error === 'string' ? payload.error : '',
        durationMs: elapsed,
        networkError: false,
      });
    } catch (err) {
      const elapsed = Math.round(performance.now() - startedAt);
      setResult({
        hasRun: true,
        output: '',
        error: `Could not reach SlapChop backend at ${API_URL}. Make sure SlapChopServer is running. (${err.message})`,
        durationMs: elapsed,
        networkError: true,
      });
    } finally {
      setIsRunning(false);
    }
  };

  const handleEditorKeyDown = (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      handleRun();
      return;
    }

    if (event.key === 'Tab') {
      event.preventDefault();
      const target = event.target;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = `${code.slice(0, start)}  ${code.slice(end)}`;
      setCode(updated);
      requestAnimationFrame(() => {
        target.selectionStart = start + 2;
        target.selectionEnd = start + 2;
      });
    }
  };

  const hasError = result.hasRun && result.error.length > 0;
  const isSuccess = result.hasRun && result.error.length === 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-4 flex flex-col justify-between gap-3 rounded-2xl border border-[#E7DFD5] bg-[#FFFDF9] p-4 shadow-xs sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-[#1C1917] px-2.5 py-1 font-mono text-xs font-semibold text-[#F5EFE6]">
              recipe.coci
            </span>
            <span className="text-xs text-[#6B625B]">POST /api/execute</span>
          </div>

          <select
            aria-label="Load preset recipe"
            value={selectedPreset}
            onChange={handlePresetChange}
            className="rounded-lg border border-[#D6CEC3] bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1917] focus:border-[#D94826] focus:outline-none sm:text-sm"
          >
            {EDITOR_PRESETS.map((preset) => (
              <option key={preset.id} value={preset.id}>
                {preset.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D6CEC3] bg-white px-3 py-2 text-xs font-semibold text-[#44403C] transition-colors hover:bg-[#F3ECE2] sm:text-sm"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Demo
          </button>

          <button
            type="button"
            onClick={handleClearConsole}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D6CEC3] bg-white px-3 py-2 text-xs font-semibold text-[#44403C] transition-colors hover:bg-[#F3ECE2] sm:text-sm"
          >
            <Trash2 className="h-4 w-4" />
            Clear
          </button>

          <button
            type="button"
            onClick={handleRun}
            disabled={isRunning}
            className="inline-flex items-center gap-2 rounded-lg bg-[#D94826] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#B8391B] disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
          >
            {isRunning ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Running...
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" />
                Run
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-7">
          <div className="flex flex-col overflow-hidden rounded-2xl border border-[#292524] bg-[#1C1917] shadow-md">
            <div className="flex items-center justify-between border-b border-[#292524] bg-[#24201E] px-4 py-2.5">
              <span className="font-mono text-xs font-semibold text-[#E7E5E4]">
                Code Editor (.coci)
              </span>
              <span className="text-[11px] text-[#A8A29E]">
                Ctrl+Enter to Run • {lineCount} lines
              </span>
            </div>

            <div className="flex min-h-[360px] flex-1">
              <div
                aria-hidden="true"
                className="select-none border-r border-[#292524] bg-[#181513] px-3 py-3 text-right font-mono text-xs leading-6 text-[#78716C]"
              >
                {Array.from({ length: lineCount }, (_, idx) => (
                  <div key={idx + 1}>{idx + 1}</div>
                ))}
              </div>

              <textarea
                aria-label="SlapChop code editor"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onKeyDown={handleEditorKeyDown}
                spellCheck={false}
                className="dark-scroll min-h-[360px] w-full flex-1 resize-y bg-[#1C1917] p-3 font-mono text-xs leading-6 text-[#F5EFE6] placeholder-[#78716C] focus:outline-none sm:text-sm"
                placeholder="Write your .coci recipe here..."
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E7DFD5] bg-[#FFFDF9] shadow-xs">
            <div className="flex items-center justify-between border-b border-[#EFE8DE] bg-[#FAF7F2] px-4 py-2">
              <label htmlFor="slapchop-stdin" className="text-xs font-bold text-[#1C1917]">
                Standard Input (<code className="font-mono text-[#D94826]">input</code> for{' '}
                <code className="font-mono">ponsarten()</code>)
              </label>
              <span className="text-[11px] text-[#6B625B]">Optional • One value per line</span>
            </div>
            <textarea
              id="slapchop-stdin"
              rows={3}
              value={stdin}
              onChange={(e) => setStdin(e.target.value)}
              spellCheck={false}
              placeholder="Example: 42"
              className="w-full resize-y bg-white p-3 font-mono text-xs text-[#1C1917] placeholder-[#A8A29E] focus:outline-none sm:text-sm"
            />
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="flex h-full min-h-[460px] flex-col overflow-hidden rounded-2xl border border-[#292524] bg-[#161412] shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#292524] bg-[#24201E] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-[#A8A29E]" />
                <span className="font-mono text-xs font-semibold text-[#E7E5E4]">Console</span>
              </div>

              <div className="flex items-center gap-2">
                {result.durationMs !== null && (
                  <span className="font-mono text-[11px] text-[#A8A29E]">
                    {result.durationMs} ms
                  </span>
                )}

                {isRunning ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                    <Loader2 className="h-3 w-3 animate-spin" />
                    Running
                  </span>
                ) : hasError ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-red-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-red-300">
                    <AlertTriangle className="h-3 w-3" />
                    {result.networkError ? 'Connection Error' : 'Error'}
                  </span>
                ) : isSuccess ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                    <CheckCircle2 className="h-3 w-3" />
                    Success
                  </span>
                ) : (
                  <span className="rounded-full bg-[#292524] px-2.5 py-0.5 text-[11px] font-semibold text-[#A8A29E]">
                    Ready
                  </span>
                )}
              </div>
            </div>

            <div className="dark-scroll flex-1 space-y-4 overflow-y-auto p-4">
              {!result.hasRun && !isRunning && (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center text-[#78716C]">
                  <Terminal className="mb-3 h-8 w-8 opacity-50" />
                  <p className="text-sm font-medium text-[#A8A29E]">
                    Click <strong>Run</strong> to execute your <code className="font-mono">.coci</code> recipe.
                  </p>
                  <p className="mt-1 max-w-xs text-xs">
                    Standard output and ANTLR4 / runtime errors will appear in separate sections here.
                  </p>
                </div>
              )}

              {(result.output.length > 0 || isSuccess) && (
                <section aria-label="Standard Output" className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                      Standard Output
                    </span>
                  </div>
                  <pre className="dark-scroll max-h-[320px] overflow-auto whitespace-pre-wrap break-words rounded-xl border border-[#292524] bg-[#1C1917] p-3.5 font-mono text-xs leading-relaxed text-[#E7E5E4]">
                    {result.output.length > 0
                      ? result.output
                      : '(Program finished with no output printed to System.out)'}
                  </pre>
                </section>
              )}

              {hasError && (
                <section
                  aria-label="Error Output"
                  role="alert"
                  className="space-y-1.5 rounded-xl border border-red-500/50 bg-red-950/50 p-3.5"
                >
                  <div className="flex items-center gap-2 text-red-300">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider">
                      {result.networkError ? 'Backend Connection Error' : 'Execution Error'}
                    </span>
                  </div>
                  <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-red-200">
                    {result.error}
                  </pre>
                </section>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
