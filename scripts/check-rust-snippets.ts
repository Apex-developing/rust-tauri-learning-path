import fs from 'fs';
import os from 'os';
import path from 'path';
import { spawnSync } from 'child_process';
import { prepareProgram } from '../src/lib/rust-program.ts';

const MODULES_DIR = path.join(process.cwd(), 'content', 'modules');
const TAURI_CRATE_DIR = path.join(process.cwd(), 'scripts', 'tauri-snippets');
const TAURI_MODE = process.argv.includes('--tauri');

interface Snippet {
  code: string;
  location: string;
  runnable: boolean;
}

interface Result {
  ok: boolean;
  error: string;
}

function lessonPart(markdown: string): string {
  const quizStart = markdown.indexOf('```quiz');
  return quizStart === -1 ? markdown : markdown.slice(0, quizStart);
}

function snippetsByFile(): Map<string, Snippet[]> {
  const files = [
    ...fs.readdirSync(MODULES_DIR).filter((f) => f.endsWith('.md')),
    ...fs.readdirSync(path.join(MODULES_DIR, 'uk')).filter((f) => f.endsWith('.md')).map((f) => `uk/${f}`)
  ].sort();

  const result = new Map<string, Snippet[]>();
  for (const file of files) {
    const lines = lessonPart(fs.readFileSync(path.join(MODULES_DIR, file), 'utf-8')).split('\n');
    const snippets: Snippet[] = [];
    for (let i = 0; i < lines.length; i++) {
      const fence = /^```rust(\s+run)?\s*$/.exec(lines[i].trim());
      if (!fence) continue;
      const start = i + 1;
      let end = start;
      while (end < lines.length && lines[end].trim() !== '```') end++;
      snippets.push({ code: lines.slice(start, end).join('\n'), location: `${file}:${start}`, runnable: Boolean(fence[1]) });
      i = end;
    }
    result.set(file, snippets);
  }
  return result;
}

function usesTauri(code: string): boolean {
  return /\btauri\b/.test(code);
}

function run(command: string, args: string[], cwd?: string): Result {
  const result = spawnSync(command, args, { encoding: 'utf-8', cwd });
  if (result.error) throw result.error;
  return { ok: result.status === 0, error: result.stderr };
}

function firstError(stderr: string): string {
  const lines = stderr.split('\n');
  const index = lines.findIndex((line) => /^(\S+: )?error/.test(line));
  return index === -1 ? stderr.trim() : lines.slice(index, index + 12).join('\n');
}

// Plain std snippets: try them as written, as crate-level items, and wrapped in `fn main`.
function checkStd(code: string, dir: string): Result {
  const rustc = (source: string, asTest: boolean): Result => {
    const file = path.join(dir, 'snippet.rs');
    fs.writeFileSync(file, source);
    const args = ['--edition', '2021', '--emit=metadata', '-A', 'warnings', '--out-dir', dir, file];
    return run('rustc', asTest ? ['--test', ...args] : args);
  };
  if (/\bfn main\s*\(/.test(code)) return rustc(code, false);
  const asTest = code.includes('#[cfg(test)]') || code.includes('#[test]');
  const asItems = rustc(asTest ? code : `${code}\nfn main() {}\n`, asTest);
  if (asItems.ok) return asItems;
  return rustc(`fn main() {\n${code}\n}\n`, false);
}

// Snippets marked `rust run` get a Run button in the app, so they must build as the exact
// program the app sends to Rust Playground, run successfully, and print something.
function checkRunnable(code: string, dir: string): Result {
  const { source, tests } = prepareProgram(code);
  const file = path.join(dir, 'runnable.rs');
  const binary = path.join(dir, 'runnable-bin');
  fs.writeFileSync(file, source);
  const build = run('rustc', [...(tests ? ['--test'] : []), '--edition', '2021', '-A', 'warnings', '-o', binary, file]);
  if (!build.ok) return build;
  const executed = spawnSync(binary, [], { encoding: 'utf-8', timeout: 10_000 });
  if (executed.error || executed.status !== 0) {
    return { ok: false, error: `error: the program exited with ${executed.status ?? executed.error?.message}\n${executed.stdout}${executed.stderr}` };
  }
  if (!executed.stdout.trim()) return { ok: false, error: 'error: a runnable snippet must print something' };
  return { ok: true, error: '' };
}

// Tauri snippets often build on earlier ones in the same lesson (a state struct, then the
// builder that registers it), so each one is tried alone and after the snippets before it.
function checkTauri(snippets: Snippet[], cache: Map<string, Result>, report: (s: Snippet, r: Result) => void) {
  const cargoCheck = (body: string): Result => {
    const cached = cache.get(body);
    if (cached) return cached;
    fs.mkdirSync(path.join(TAURI_CRATE_DIR, 'src'), { recursive: true });
    fs.writeFileSync(path.join(TAURI_CRATE_DIR, 'src', 'lib.rs'), `#![allow(unused, dead_code)]\n${body}\n`);
    const result = run('cargo', ['check', '--locked', '--quiet', '--message-format', 'short'], TAURI_CRATE_DIR);
    cache.set(body, result);
    return result;
  };

  let context = '';
  for (const snippet of snippets) {
    // generate_context!() needs a full tauri.conf.json and icons, which a snippet check has no use for.
    const code = snippet.code.replace(/tauri::generate_context!\(\)/g, 'todo!()');
    let last: Result = { ok: false, error: '' };
    for (const candidate of context ? [code, `${context}\n${code}`] : [code]) {
      for (const body of [`mod snippet {\n${candidate}\n}`, `mod snippet {\npub fn body() {\n${candidate}\n;}\n}`]) {
        last = cargoCheck(body);
        if (last.ok) break;
      }
      if (last.ok) break;
    }
    if (last.ok) context = `${context}\n${code}`;
    report(snippet, last);
  }
}

const tool = TAURI_MODE ? spawnSync('cargo', ['--version'], { encoding: 'utf-8' }) : spawnSync('rustc', ['--version'], { encoding: 'utf-8' });
if (tool.error || tool.status !== 0) {
  console.error('Rust was not found. Install it with rustup to run this check.');
  process.exit(1);
}
console.log(`Using ${tool.stdout.trim()}${TAURI_MODE ? ' with the tauri crate' : ''}`);

let passed = 0;
let skipped = 0;
const failures: string[] = [];
const report = (snippet: Snippet, result: Result) => {
  if (result.ok) {
    passed++;
    console.log(`OK    ${snippet.location}`);
  } else {
    failures.push(`${snippet.location}\n${firstError(result.error)}`);
    console.log(`FAIL  ${snippet.location}`);
  }
};

const files = snippetsByFile();
if (TAURI_MODE) {
  const cache = new Map<string, Result>();
  for (const snippets of files.values()) {
    const tauriSnippets = snippets.filter((s) => usesTauri(s.code));
    skipped += snippets.length - tauriSnippets.length;
    checkTauri(tauriSnippets, cache, report);
  }
} else {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rust-snippets-'));
  const seen = new Map<string, Result>();
  for (const snippet of [...files.values()].flat()) {
    if (usesTauri(snippet.code)) {
      skipped++;
      continue;
    }
    const key = `${snippet.runnable ? 'run:' : ''}${snippet.code}`;
    const result = seen.get(key) ?? (snippet.runnable ? checkRunnable(snippet.code, dir) : checkStd(snippet.code, dir));
    seen.set(key, result);
    report(snippet, result);
  }
  fs.rmSync(dir, { recursive: true, force: true });
}

const skipReason = TAURI_MODE ? 'without tauri, checked by check:rust' : 'using tauri, checked by check:tauri';
console.log(`\n${passed} compiled, ${skipped} skipped (${skipReason}), ${failures.length} failed`);
if (failures.length > 0) {
  console.error(`\nSnippets that do not compile:\n\n${failures.join('\n\n')}`);
  process.exit(1);
}
