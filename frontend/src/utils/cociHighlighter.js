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
  comment: 'text-[#94A3B8] italic',
  string: 'text-[#4ADE80]',
  type: 'text-[#60C5FA] font-medium',
  keyword: 'text-[#FF8B6B] font-semibold',
  boolean: 'text-[#C4B5FD] font-medium',
  relop: 'text-[#7DD3FC]',
  operator: 'text-[#7DD3FC]',
  terminator: 'text-[#FBBF24] font-bold',
  delimiter: 'text-[#F9A8D4]',
  number: 'text-[#FBBF24]',
  identifier: 'text-[#F8FAFC]',
  plain: 'text-[#F8FAFC]',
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
