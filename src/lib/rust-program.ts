export interface RustProgram {
  source: string;
  tests: boolean;
}

// Lines that may start at column 0 in a snippet made only of items (no statements to run).
const ITEM_START = /^(pub\b|fn\b|struct\b|enum\b|impl\b|trait\b|mod\b|use\b|const\b|static\b|type\b|extern\b|unsafe\b|async\b|#\[|#!\[|\/\/|\/\*|\*|[})\]])/;

// Lesson snippets are fragments. Turn one into a complete program: use it as written when it
// has `fn main`, add an empty `main` when it only declares items (so `use crate::...` paths
// keep working), and wrap it in `main` when it contains statements. The wrapper opens on the
// snippet's first line so compiler messages show the same line numbers as the lesson.
export function prepareProgram(code: string): RustProgram {
  const tests = /#\[test\]/.test(code);
  if (/\bfn\s+main\s*\(/.test(code)) {
    return { source: code, tests };
  }

  const topLevel = code.split('\n').filter((line) => line.trim() !== '' && !/^\s/.test(line));
  const onlyItems = topLevel.every((line) => ITEM_START.test(line));
  return {
    source: onlyItems ? `${code}\n\nfn main() {}\n` : `fn main() { ${code}\n}\n`,
    tests
  };
}
