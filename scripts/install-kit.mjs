#!/usr/bin/env node
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..');
const [slug, targetArg = '.'] = process.argv.slice(2);

if (!slug) {
  console.error('Usage: node scripts/install-kit.mjs <kit-slug> [target-project-dir]');
  console.error('Example: node scripts/install-kit.mjs fintech-dark ../my-app');
  process.exit(1);
}

const kitDir = join(repoRoot, 'kits', slug);
if (!existsSync(kitDir)) {
  console.error('Unknown kit "' + slug + '". Check ./kits for available slugs.');
  process.exit(1);
}

const targetDir = resolve(targetArg);
const files = [
  'DESIGN.md',
  'glyph.brand.json',
  'brand/tokens.css',
  '.claude/skills/glyph-brand/SKILL.md',
  '.claude/skills/glyph-audit/SKILL.md',
  '.claude/hooks/glyph-lint.mjs',
  'public/brand/logo.svg',
  'public/brand/logo-mark.svg',
  'public/brand/favicon.svg',
];

for (const rel of files) {
  const src = join(kitDir, rel);
  const dst = join(targetDir, rel);
  if (!existsSync(src)) continue;
  mkdirSync(dirname(dst), { recursive: true });
  cpSync(src, dst);
}

// Merge CLAUDE.md safely without overwriting user rules
const start = '<!-- GLYPH-BRAND:START -->';
const end = '<!-- GLYPH-BRAND:END -->';
const block = readFileSync(join(kitDir, 'CLAUDE.md'), 'utf8').trim();
const claudePath = join(targetDir, 'CLAUDE.md');
const current = existsSync(claudePath) ? readFileSync(claudePath, 'utf8') : '';
const sIdx = current.indexOf(start);
const eIdx = current.indexOf(end);
const nextClaude = sIdx !== -1 && eIdx > sIdx
  ? current.slice(0, sIdx) + block + current.slice(eIdx + end.length)
  : current.trim()
    ? current.replace(/\s*$/, '') + '\n\n' + block + '\n'
    : block + '\n';
writeFileSync(claudePath, nextClaude, 'utf8');

// Merge .claude/settings.json PostToolUse hook safely
const settingsSrc = JSON.parse(readFileSync(join(kitDir, '.claude/settings.json'), 'utf8'));
const hookCommand = settingsSrc.hooks.PostToolUse[0].hooks[0].command;
const settingsPath = join(targetDir, '.claude/settings.json');
mkdirSync(dirname(settingsPath), { recursive: true });
let existingSettings = {};
if (existsSync(settingsPath)) {
  try { existingSettings = JSON.parse(readFileSync(settingsPath, 'utf8')); } catch { existingSettings = {}; }
}
const existingHooks = existingSettings.hooks && typeof existingSettings.hooks === 'object' ? existingSettings.hooks : {};
const postList = Array.isArray(existingHooks.PostToolUse) ? [...existingHooks.PostToolUse] : [];
if (!postList.some((entry) => Array.isArray(entry?.hooks) && entry.hooks.some((h) => h?.command === hookCommand))) {
  postList.push(settingsSrc.hooks.PostToolUse[0]);
}
writeFileSync(settingsPath, JSON.stringify({ ...existingSettings, hooks: { ...existingHooks, PostToolUse: postList } }, null, 2) + '\n', 'utf8');

console.log('Installed Glyph starter kit "' + slug + '" into ' + targetDir);
console.log('Next: import "./brand/tokens.css" in your root layout.');
console.log('Need a custom brand for your own product? https://glyph.software');
