import { prepareProgram } from './rust-program';

const EXECUTE_URL = 'https://play.rust-lang.org/execute';
const TIMEOUT_MS = 25_000;

export type PlaygroundFailure = 'network' | 'timeout' | 'busy' | 'unexpected';

export class PlaygroundError extends Error {
  readonly reason: PlaygroundFailure;

  constructor(reason: PlaygroundFailure) {
    super(reason);
    this.reason = reason;
  }
}

export interface RunResult {
  success: boolean;
  stdout: string;
  messages: string;
}

interface ExecuteResponse {
  success: boolean;
  stdout: string;
  stderr: string;
}

// Cargo's progress lines are noise for a learner; warnings and errors are kept.
function cleanMessages(stderr: string): string {
  return stderr
    .split('\n')
    .filter((line) => !/^\s+(Compiling|Finished|Running|Doc-tests)\b/.test(line))
    .join('\n')
    .trim();
}

export async function runRust(code: string): Promise<RunResult> {
  const { source, tests } = prepareProgram(code);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(EXECUTE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        channel: 'stable',
        mode: 'debug',
        edition: '2021',
        crateType: 'bin',
        tests,
        code: source,
        backtrace: false
      }),
      signal: controller.signal
    });

    if (response.status === 429 || response.status === 503) throw new PlaygroundError('busy');
    if (!response.ok) throw new PlaygroundError('unexpected');

    const data = (await response.json()) as ExecuteResponse;
    if (typeof data.success !== 'boolean') throw new PlaygroundError('unexpected');

    return { success: data.success, stdout: data.stdout ?? '', messages: cleanMessages(data.stderr ?? '') };
  } catch (error) {
    if (error instanceof PlaygroundError) throw error;
    if (error instanceof DOMException && error.name === 'AbortError') throw new PlaygroundError('timeout');
    if (error instanceof SyntaxError) throw new PlaygroundError('unexpected');
    throw new PlaygroundError('network');
  } finally {
    clearTimeout(timer);
  }
}
