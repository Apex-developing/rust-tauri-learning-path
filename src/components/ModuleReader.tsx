import { useMemo } from 'react';
import { marked, type Token } from 'marked';
import type { Language } from '../lib/i18n';
import { getSourceLink } from '../lib/sources';
import type { ModuleData } from '../types/course';
import { RunnableCode } from './RunnableCode';

type LessonPart = { kind: 'html'; html: string } | { kind: 'run'; code: string };

// Code fences written as ```rust run become editable, runnable blocks; everything else stays plain HTML.
function splitLesson(markdown: string): LessonPart[] {
  const parts: LessonPart[] = [];
  let buffer: Token[] = [];
  const flush = () => {
    if (buffer.length > 0) {
      parts.push({ kind: 'html', html: marked.parser(buffer, { gfm: true, breaks: false }) });
      buffer = [];
    }
  };

  for (const token of marked.lexer(markdown, { gfm: true, breaks: false })) {
    if (token.type === 'code' && /^rust\s+run(\s|$)/.test(token.lang ?? '')) {
      flush();
      parts.push({ kind: 'run', code: token.text });
    } else {
      buffer.push(token);
    }
  }
  flush();
  return parts;
}

interface ModuleReaderProps {
  module: ModuleData;
  onStartQuiz: () => void;
  onBack: () => void;
  isQuizAvailable: boolean;
  strings: Record<string, string>;
  language: Language;
}

export function ModuleReader({ module, onStartQuiz, onBack, isQuizAvailable, strings, language }: ModuleReaderProps) {
  const contentWithoutSources = module.content.replace(/\n?##\s*(?:Sources|Джерела)\s*\n[\s\S]*$/i, '').trim();
  const lessonParts = useMemo(() => splitLesson(contentWithoutSources), [contentWithoutSources]);
  const sourceLinks = module.source_ids
    .map((sourceId) => getSourceLink(sourceId, language))
    .filter((link): link is NonNullable<typeof link> => Boolean(link));

  return (
    <div className="module-page">
      <header className="module-header card">
        <div className="module-top-actions">
          <button type="button" className="secondary-button" onClick={onBack}>
            {strings.back}
          </button>
          <span className="module-tag">{strings.moduleLabel} {module.id}</span>
        </div>
        <h1>{module.title}</h1>
        <p className="muted">{module.description}</p>
      </header>

      <article className="lesson-content card">
        {lessonParts.map((part, index) =>
          part.kind === 'run' ? (
            <RunnableCode key={`${module.id}-${language}-${index}`} code={part.code} language={language} />
          ) : (
            <div key={`${module.id}-${language}-${index}`} dangerouslySetInnerHTML={{ __html: part.html }} />
          )
        )}
      </article>

      <div className="module-actions card">
        <button
          type="button"
          className="primary-button"
          onClick={onStartQuiz}
          disabled={!isQuizAvailable}
        >
          {isQuizAvailable ? strings.startQuiz : strings.startQuizLocked}
        </button>
      </div>

      {sourceLinks.length > 0 && (
        <div className="module-sources card">
          <h3>{strings.sources}</h3>
          <ul>
            {sourceLinks.map((source) => (
              <li key={source.id}>
                <a href={source.url} target="_blank" rel="noreferrer">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
