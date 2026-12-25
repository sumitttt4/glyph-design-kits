#!/usr/bin/env node
// glyph-lint: Claude Code PostToolUse hook from Glyph (https://glyph.software).
// Checks the lines an edit wrote against glyph.brand.json. On a violation it prints fixes to stderr
// and exits 2, so Claude Code hands them back to Claude. Add "glyph-lint-ignore" to a line to skip it.
import { readFileSync, existsSync } from 'node:fs';
import { join, resolve, relative, extname, sep } from 'node:path';

const EXTENSIONS = new Set(['.tsx', '.jsx', '.ts', '.js', '.css', '.scss', '.html', '.vue', '.svelte', '.astro']);
const TAILWIND_HUES = 'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose';
const CLASS_RE = new RegExp('\\b(?:[a-z]+:)*(bg|text|border|from|via|to|ring|fill|stroke|outline|decoration|divide|shadow|accent|caret|placeholder)-(' + TAILWIND_HUES + ')-(50|[1-9]00|950)\\b', 'g');
const HEX_RE = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/g;

function readStdin() {
  try { return readFileSync(0, 'utf8'); } catch { return ''; }
}

function globToRegExp(glob) {
  let out = '';
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i];
    if (c === '*' && glob[i + 1] === '*') { out += '.*'; i++; if (glob[i + 1] === '/') i++; }
    else if (c === '*') out += '[^/]*';
    else if ('.+?^$()[]{}|\\'.includes(c)) out += '\\' + c;
    else out += c;
  }
  return new RegExp('^' + out + '$');
}

function hex6(value) {
  let h = value.slice(1).toUpperCase();
  if (h.length === 3 || h.length === 4) h = h.slice(0, 3).split('').map(c => c + c).join('');
  return '#' + h.slice(0, 6);
}

function rgb(hex) {
  const n = parseInt(hex.slice(1, 7), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function nearest(hex, palette) {
  const [r, g, b] = rgb(hex);
  let best = null, bestDistance = Infinity;
  // Suggest from the core brand colors (the ones with a Tailwind class), not hover or status shades.
  const core = Object.entries(palette).filter(([, info]) => info.tailwind);
  for (const [value, info] of (core.length ? core : Object.entries(palette))) {
    const [r2, g2, b2] = rgb(value);
    // Weighted RGB distance: close enough to rank, no dependencies.
    const d = 2 * (r - r2) ** 2 + 4 * (g - g2) ** 2 + 3 * (b - b2) ** 2;
    if (d < bestDistance) { bestDistance = d; best = { value, ...info }; }
  }
  return best;
}

function fix(info) {
  if (!info) return 'a token from DESIGN.md';
  return 'var(' + info.variable + ')' + (info.tailwind ? ' (Tailwind: ' + info.tailwind + ')' : '');
}

const NEUTRALS = new Set(['slate', 'gray', 'zinc', 'neutral', 'stone']);

/** The brand class that does the same job as a Tailwind default color class. */
function classFix(prefix, hue, step) {
  if (prefix === 'from' || prefix === 'via' || prefix === 'to') return 'Remove the gradient stop; use one flat brand color.';
  if (prefix === 'text' || prefix === 'placeholder' || prefix === 'caret' || prefix === 'decoration') {
    return 'Use ' + prefix + '-brand-' + (NEUTRALS.has(hue) && step < 600 ? 'muted' : NEUTRALS.has(hue) ? 'ink' : 'primary') + (NEUTRALS.has(hue) ? '.' : ' only for links and emphasis; body text is ' + prefix + '-brand-ink.');
  }
  if (prefix === 'border' || prefix === 'divide' || prefix === 'outline') return 'Use ' + prefix + '-brand-border.';
  if (prefix === 'ring') return 'Use ring-[var(--ds-focus-ring)].';
  if (prefix === 'bg') return 'Use ' + (NEUTRALS.has(hue) ? (step <= 200 ? 'bg-brand-surface or bg-brand-background' : 'bg-brand-ink') : 'bg-brand-primary for the one main action, or bg-brand-surface') + '.';
  return 'Use a brand token from DESIGN.md.';
}

/** The text this tool call wrote, so old lines elsewhere in the file are not reported. */
function writtenText(input) {
  if (!input) return null;
  if (typeof input.content === 'string') return input.content;
  if (typeof input.new_string === 'string') return input.new_string;
  if (Array.isArray(input.edits)) return input.edits.map(e => (e && typeof e.new_string === 'string' ? e.new_string : '')).join('\n');
  return null;
}

function main() {
  const raw = readStdin();
  let payload = {};
  try { payload = JSON.parse(raw || '{}'); } catch { return 0; }
  const input = payload.tool_input || {};
  const filePath = input.file_path || input.path;
  if (!filePath || !EXTENSIONS.has(extname(filePath).toLowerCase())) return 0;

  const root = payload.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd();
  const configPath = join(root, 'glyph.brand.json');
  if (!existsSync(configPath)) return 0;
  let brand;
  try { brand = JSON.parse(readFileSync(configPath, 'utf8')); } catch { return 0; }

  const abs = resolve(root, filePath);
  const rel = relative(root, abs).split(sep).join('/');
  if ((brand.ignore || []).some(g => globToRegExp(g).test(rel))) return 0;
  if (!existsSync(abs)) return 0;

  const palette = brand.palette || {};
  const fonts = (brand.fonts || []).map(f => f.toLowerCase());
  const allowHues = new Set((brand.allowTailwindColors || []).map(h => h.toLowerCase()));
  const file = readFileSync(abs, 'utf8').split('\n');
  const written = writtenText(input);
  // A line counts as written if it is a whole line of the edit, or holds a fragment the edit wrote
  // (an Edit often replaces part of a line). Fragments under 4 characters, such as "}", match too much.
  const writtenLines = written === null ? null : written.split('\n').map(l => l.trim()).filter(Boolean);
  const isWritten = trimmed => writtenLines.some(w => w === trimmed || (w.length >= 4 && trimmed.includes(w)));

  const problems = [];
  file.forEach((line, i) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.includes('glyph-lint-ignore')) return;
    if (writtenLines && !isWritten(trimmed)) return;
    const at = rel + ':' + (i + 1);

    for (const m of line.matchAll(HEX_RE)) {
      // Skip things that only look like hex: URL fragments and HTML entities.
      const before = line[m.index - 1] || '';
      if (before === '&' || /[\w/]/.test(before)) continue;
      const value = hex6(m[0]);
      const known = palette[value];
      if (known) problems.push(at + '  ' + m[0] + ' is a brand color written raw. Use ' + fix(known) + '.');
      else problems.push(at + '  ' + m[0] + ' is not in the brand palette. Closest: ' + fix(nearest(value, palette)) + '.');
    }

    for (const m of line.matchAll(CLASS_RE)) {
      if (allowHues.has(m[2])) continue;
      problems.push(at + '  ' + m[0] + ' is a Tailwind default color. ' + classFix(m[1], m[2], Number(m[3])));
    }
    if (/\bbg-(gradient|linear|radial|conic)-|linear-gradient\(/.test(line)) {
      problems.push(at + '  gradient found. DESIGN.md allows a flat bg-brand-primary or bg-brand-background instead.');
    }

    const googleFont = line.match(/fonts\.googleapis\.com\/css2?\?family=([^&:"')]+)/);
    if (googleFont) {
      const family = decodeURIComponent(googleFont[1]).replace(/\+/g, ' ');
      if (!fonts.includes(family.toLowerCase())) problems.push(at + '  Google Font "' + family + '" is not a brand font. Use ' + (brand.fonts || []).join(' or ') + '.');
    }
    const nextFont = line.match(/import\s*\{([^}]+)\}\s*from\s*['"]next\/font\/google['"]/);
    if (nextFont) {
      for (const name of nextFont[1].split(',').map(n => n.trim().split(/\s+as\s+/)[0]).filter(Boolean)) {
        if (!fonts.includes(name.replace(/_/g, ' ').toLowerCase())) problems.push(at + '  next/font "' + name + '" is not a brand font. Use ' + (brand.fonts || []).join(' or ') + '.');
      }
    }
    const family = line.match(/font-?family\s*:\s*['"]?([^'",;}]+)/i) || line.match(/fontFamily\s*:\s*['"]([^'",]+)/);
    if (family) {
      const first = family[1].trim();
      if (!first.startsWith('var(') && !/^(inherit|initial|unset|ui-monospace|monospace|system-ui|sans-serif|serif)$/i.test(first) && !fonts.includes(first.toLowerCase())) {
        problems.push(at + '  font "' + first + '" is not a brand font. Use var(--font-display) or var(--font-body).');
      }
    }
  });

  if (!problems.length) return 0;
  const shown = problems.slice(0, 20);
  process.stderr.write(
    'glyph-lint: ' + problems.length + ' off-brand value' + (problems.length === 1 ? '' : 's') + ' in ' + rel + '. Fix them now, following DESIGN.md:\n' +
    shown.map(p => '- ' + p).join('\n') +
    (problems.length > shown.length ? '\n- and ' + (problems.length - shown.length) + ' more' : '') +
    '\nIf a value is intentional, add "glyph-lint-ignore" in a comment on that line.\n'
  );
  return 2;
}

process.exitCode = main();
