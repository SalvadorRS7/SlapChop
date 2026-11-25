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
  comment: 'text-[#64748B] italic',
  string: 'text-[#10B981]',
  type: 'text-[#38BDF8] font-medium',
  keyword: 'text-[#FF551A] font-semibold',
  boolean: 'text-[#C084FC] font-medium',
  relop: 'text-[#38BDF8]',
  operator: 'text-[#38BDF8]',
  terminator: 'text-[#F59E0B] font-bold',
  delimiter: 'text-[#F472B6]',
  number: 'text-[#F59E0B]',
  identifier: 'text-[#F4F3EF]',
  plain: 'text-[#F4F3EF]',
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
