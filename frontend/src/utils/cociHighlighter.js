const TYPE_WORDS = new Set(['porcion', 'gramo', 'cebolla', 'charal', 'receta']);
const KEYWORD_WORDS = new Set([
  'servilleta',
  'trapo',
  'mancha',
  'microondas',
  'guisar',
  'servir',
  'ponsarten',
  'horno',
  'añadir',
  'quitamos',
]);
const BOOLEAN_WORDS = new Set(['tambien', 'tamal']);
const RELOP_WORDS = new Set([
  'trigliceridos',
  'colesterol',
  'fideo',
  'pepino',
  'aceituna',
]);

export const TOKEN_CLASS_MAP = {
  comment: 'text-[#525866] italic',
  string: 'text-[#10B981]',
  type: 'text-[#7DD3FC]',
  keyword: 'text-[#F97316] font-medium',
  boolean: 'text-[#C4B5FD]',
  relop: 'text-[#93C5FD]',
  operator: 'text-[#93C5FD]',
  terminator: 'text-[#FBBF24] font-semibold',
  delimiter: 'text-[#9CA3AF]',
  number: 'text-[#FBBF24]',
  identifier: 'text-[#F7F8F8]',
  plain: 'text-[#F7F8F8]',
};

const LINE_TOKEN_REGEX =
  /(---E[^\r\n]*|"[^"\r\n]*"|<-->|-->|#>|<#|\+\+|\*\/|\b\d+(?:\.\d+)?\b|[a-zA-Z_ñÑáéíóúÁÉÍÓÚ][a-zA-Z0-9_ñÑáéíóúÁÉÍÓÚ]*|\$|[#!{}()]|[+\-*/^]|\s+|.)/g;

/**
 * Tokenizes a single line of .coci source code according to slapchop.g4 lexical rules.
 */
export function tokenizeCociLine(line) {
  if (!line) return [];
  const tokens = [];
  const matches = line.match(LINE_TOKEN_REGEX);
  if (!matches) return tokens;

  for (const raw of matches) {
    if (raw.startsWith('---E')) {
      tokens.push({ type: 'comment', value: raw });
    } else if (raw.startsWith('"')) {
      tokens.push({ type: 'string', value: raw });
    } else if (
      raw === '<-->' ||
      raw === '-->' ||
      raw === '#>' ||
      raw === '<#' ||
      raw === '++' ||
      raw === '*/' ||
      raw === '+' ||
      raw === '-' ||
      raw === '*' ||
      raw === '/' ||
      raw === '^'
    ) {
      tokens.push({ type: 'operator', value: raw });
    } else if (raw === '$') {
      tokens.push({ type: 'terminator', value: raw });
    } else if (
      raw === '#' ||
      raw === '!' ||
      raw === '{' ||
      raw === '}' ||
      raw === '(' ||
      raw === ')'
    ) {
      tokens.push({ type: 'delimiter', value: raw });
    } else if (/^\d+(?:\.\d+)?$/.test(raw)) {
      tokens.push({ type: 'number', value: raw });
    } else if (TYPE_WORDS.has(raw)) {
      tokens.push({ type: 'type', value: raw });
    } else if (KEYWORD_WORDS.has(raw)) {
      tokens.push({ type: 'keyword', value: raw });
    } else if (BOOLEAN_WORDS.has(raw)) {
      tokens.push({ type: 'boolean', value: raw });
    } else if (RELOP_WORDS.has(raw)) {
      tokens.push({ type: 'relop', value: raw });
    } else if (/^[a-zA-Z_ñÑáéíóúÁÉÍÓÚ]/.test(raw)) {
      tokens.push({ type: 'identifier', value: raw });
    } else {
      tokens.push({ type: 'plain', value: raw });
    }
  }

  return tokens;
}

/**
 * Tokenizes multi-line .coci code line-by-line for highlighted rendering.
 */
export function highlightCoci(code) {
  const lines = String(code ?? '').split('\n');
  return lines.map((line) => tokenizeCociLine(line));
}

/**
 * Extracts a 1-based line number from ANTLR4 error messages like "line 2:16 ...".
 */
export function parseErrorLine(errorMessage) {
  if (!errorMessage) return null;
  const match = String(errorMessage).match(/\bline\s+(\d+):\d+/i);
  if (!match) return null;
  const parsed = Number.parseInt(match[1], 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}
