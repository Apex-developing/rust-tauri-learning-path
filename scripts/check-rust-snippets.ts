import fs from 'fs';
import os from 'os';
import path from 'path';
import { spawnSync } from 'child_process';

const MODULES_DIR = path.join(process.cwd(), 'content', 'modules');

interface Snippet {
  code: string;
  locations: string[];
}

function lessonPart(markdown: string): string {
  const quizStart = markdown.indexOf('```quiz');
  return quizStart === -1 ? markdown : markdown.slice(0, quizStart);
}

function collectSnippets(): Map<string, Snippet> {
  const snippets = new Map<string, Snippet>();
  const files = [
    ...fs.readdirSync(MODULES_DIR).filter((f) => f.endsWith('.md')),
    ...fs.readdirSync(path.join(MODULES_DIR, 'uk')).filter((f) => f.endsWith('.md')).map((f) => `uk/${f}`)
  ].sort();

  for (const file of files) {
    const lines = lessonPart(fs.readFileSync(path.join(MODULES_DIR, file), 'utf-8')).split('\n');
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].trim() !== '```rust') continue;
      const start = i + 1;
      let end = start;
      while (end < lines.length && lines[end].trim() !== '```') end++;
      const code = lines.slice(start, end).join('\n');
      const location = `${file}:${start}`;
      const existing = snippets.get(code);
      if (existing) existing.locations.push(location);
      else snippets.set(code, { code, locations: [location] });
      i = end;
    }
  }
  return snippets;
}

function compiles(source: string, dir: string, asTest: boolean): { ok: boolean; error: string } {
  const file = path.join(dir, 'snippet.rs');
  fs.writeFileSync(file, source);
  const args = ['--edition', '2021', '--emit=metadata', '-A', 'warnings', '--out-dir', dir, file];
  if (asTest) args.unshift('--test');
  const result = spawnSync('rustc', args, { encoding: 'utf-8' });
  if (result.error) throw result.error;
  return { ok: result.status === 0, error: result.stderr };
}

// Snippets are fragments: try them as written, as crate-level items, and wrapped in `fn main`.
function check(code: string, dir: string): { ok: boolean; error: string } {
  if (/\bfn main\s*\(/.test(code)) return compiles(code, dir, false);
  const asTest = code.includes('#[cfg(test)]') || code.includes('#[test]');
  const asItems = compiles(asTest ? code : `${code}\nfn main() {}\n`, dir, asTest);
  if (asItems.ok) return asItems;
  const asBody = compiles(`fn main() {\n${code}\n}\n`, dir, false);
  return asBody.ok ? asBody : { ok: false, error: asBody.error };
}

function firstError(stderr: string): string {
  const lines = stderr.split('\n');
  const index = lines.findIndex((line) => line.startsWith('error'));
  return index === -1 ? stderr.trim() : lines.slice(index, index + 12).join('\n');
}

const version = spawnSync('rustc', ['--version'], { encoding: 'utf-8' });
if (version.error || version.status !== 0) {
  console.error('rustc was not found. Install Rust with rustup to run this check.');
  process.exit(1);
}
console.log(`Using ${version.stdout.trim()}`);

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rust-snippets-'));
let passed = 0;
let skipped = 0;
const failures: string[] = [];

for (const snippet of collectSnippets().values()) {
  const where = snippet.locations.join(', ');
  if (/\btauri\b/.test(snippet.code)) {
    skipped++;
    console.log(`SKIP  ${where} (uses the tauri crate)`);
    continue;
  }
  const result = check(snippet.code, dir);
  if (result.ok) {
    passed++;
    console.log(`OK    ${where}`);
  } else {
    failures.push(`${where}\n${firstError(result.error)}`);
    console.log(`FAIL  ${where}`);
  }
}

fs.rmSync(dir, { recursive: true, force: true });
console.log(`\n${passed} compiled, ${skipped} skipped, ${failures.length} failed`);
if (failures.length > 0) {
  console.error(`\nSnippets that do not compile:\n\n${failures.join('\n\n')}`);
  process.exit(1);
}
