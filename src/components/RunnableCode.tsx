import { useEffect, useRef, useState } from 'react';
import { getText, type Language } from '../lib/i18n';
import { PlaygroundError, runRust, type RunResult } from '../lib/playground';

const COOLDOWN_MS = 1500;

function useOnlineStatus(): boolean {
  const [online, setOnline] = useState(() => navigator.onLine);

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);

  return online;
}

type Status = 'idle' | 'running' | 'cooldown';

interface RunnableCodeProps {
  code: string;
  language: Language;
}

export function RunnableCode({ code, language }: RunnableCodeProps) {
  const t = (key: Parameters<typeof getText>[1]) => getText(language, key);
  const online = useOnlineStatus();
  const [source, setSource] = useState(code);
  const [status, setStatus] = useState<Status>('idle');
  const [result, setResult] = useState<RunResult | null>(null);
  const [failure, setFailure] = useState<PlaygroundError['reason'] | null>(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    setSource(code);
    setResult(null);
    setFailure(null);
  }, [code]);

  const run = async () => {
    setStatus('running');
    setResult(null);
    setFailure(null);
    try {
      const outcome = await runRust(source);
      if (mounted.current) setResult(outcome);
    } catch (error) {
      if (mounted.current) setFailure(error instanceof PlaygroundError ? error.reason : 'unexpected');
    }
    if (!mounted.current) return;
    setStatus('cooldown');
    setTimeout(() => {
      if (mounted.current) setStatus('idle');
    }, COOLDOWN_MS);
  };

  const reset = () => {
    setSource(code);
    setResult(null);
    setFailure(null);
  };

  const failureText: Record<PlaygroundError['reason'], Parameters<typeof getText>[1]> = {
    network: 'runNetworkError',
    timeout: 'runTimeoutError',
    busy: 'runBusyError',
    unexpected: 'runUnexpectedError'
  };

  return (
    <div className="runnable">
      <div className="runnable-bar">
        <span className="runnable-label">Rust</span>
        <div className="runnable-actions">
          <button type="button" className="secondary-button runnable-button" onClick={reset} disabled={source === code && !result && !failure}>
            {t('resetCode')}
          </button>
          <button type="button" className="primary-button runnable-button" onClick={run} disabled={!online || status !== 'idle'}>
            {status === 'running' ? t('running') : t('run')}
          </button>
        </div>
      </div>

      <textarea
        className="runnable-editor"
        value={source}
        onChange={(event) => setSource(event.target.value)}
        rows={source.split('\n').length + 1}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        aria-label={t('editableCode')}
      />

      {!online && (
        <p className="runnable-note runnable-warning" role="status">
          {t('runOffline')}
        </p>
      )}

      {failure && (
        <p className="runnable-note runnable-warning" role="alert">
          {t(failureText[failure])}
        </p>
      )}

      {result && (
        <div className="runnable-result" aria-live="polite">
          <p className={result.success ? 'runnable-status runnable-ok' : 'runnable-status runnable-fail'}>
            {result.success ? t('runFinished') : t('runFailed')}
          </p>
          {result.stdout && <pre className="runnable-output">{result.stdout}</pre>}
          {result.messages && <pre className="runnable-output runnable-messages">{result.messages}</pre>}
          {result.success && !result.stdout && !result.messages && <p className="runnable-note">{t('runNoOutput')}</p>}
        </div>
      )}

      <p className="runnable-note">{t('runPrivacy')}</p>
    </div>
  );
}
