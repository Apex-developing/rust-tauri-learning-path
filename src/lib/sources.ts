import type { Language } from './i18n';

export interface SourceLink {
  id: string;
  label: string;
  label_uk?: string;
  url: string;
}

export const SOURCE_REGISTRY: Record<string, SourceLink> = {
  'RUST-BOOK-INTRO': {
    id: 'RUST-BOOK-INTRO',
    label: 'The Rust Programming Language — Introduction',
    label_uk: 'Мова програмування Rust — Вступ',
    url: 'https://doc.rust-lang.org/stable/book/ch00-00-introduction.html'
  },
  'RUST-BOOK-INSTALL': {
    id: 'RUST-BOOK-INSTALL',
    label: 'The Rust Programming Language — Installation',
    label_uk: 'Мова програмування Rust — Встановлення',
    url: 'https://doc.rust-lang.org/stable/book/ch01-01-installation.html'
  },
  'RUST-BOOK-CH03': {
    id: 'RUST-BOOK-CH03',
    label: 'The Rust Programming Language — Common Programming Concepts',
    label_uk: 'Мова програмування Rust — Загальні концепції програмування',
    url: 'https://doc.rust-lang.org/stable/book/ch03-00-common-programming-concepts.html'
  },
  'RUST-BOOK-CH04': {
    id: 'RUST-BOOK-CH04',
    label: 'The Rust Programming Language — Understanding Ownership',
    label_uk: 'Мова програмування Rust — Розуміння володіння',
    url: 'https://doc.rust-lang.org/stable/book/ch04-00-understanding-ownership.html'
  },
  'RUST-BOOK-CH05': {
    id: 'RUST-BOOK-CH05',
    label: 'The Rust Programming Language — Using Structs',
    label_uk: 'Мова програмування Rust — Використання структур',
    url: 'https://doc.rust-lang.org/stable/book/ch05-00-structs.html'
  },
  'RUST-BOOK-CH06': {
    id: 'RUST-BOOK-CH06',
    label: 'The Rust Programming Language — Enums and Pattern Matching',
    label_uk: 'Мова програмування Rust — Переліки та зіставлення зі зразком',
    url: 'https://doc.rust-lang.org/stable/book/ch06-00-enums.html'
  },
  'RUST-BOOK-CH07': {
    id: 'RUST-BOOK-CH07',
    label: 'The Rust Programming Language — Managing Growing Projects',
    label_uk: 'Мова програмування Rust — Керування проєктами, що зростають',
    url: 'https://doc.rust-lang.org/stable/book/ch07-00-managing-growing-projects-with-packages-crates-and-modules.html'
  },
  'RUST-BOOK-CH08': {
    id: 'RUST-BOOK-CH08',
    label: 'The Rust Programming Language — Common Collections',
    label_uk: 'Мова програмування Rust — Поширені колекції',
    url: 'https://doc.rust-lang.org/stable/book/ch08-00-common-collections.html'
  },
  'RUST-BOOK-CH09': {
    id: 'RUST-BOOK-CH09',
    label: 'The Rust Programming Language — Error Handling',
    label_uk: 'Мова програмування Rust — Обробка помилок',
    url: 'https://doc.rust-lang.org/stable/book/ch09-00-error-handling.html'
  },
  'RUST-BOOK-CH11': {
    id: 'RUST-BOOK-CH11',
    label: 'The Rust Programming Language — Automated Tests',
    label_uk: 'Мова програмування Rust — Автоматизовані тести',
    url: 'https://doc.rust-lang.org/stable/book/ch11-00-testing.html'
  },
  'RUST-BOOK-DROP': {
    id: 'RUST-BOOK-DROP',
    label: 'The Rust Programming Language — Running Code on Cleanup with the Drop Trait',
    label_uk: 'Мова програмування Rust — Виконання коду під час очищення за допомогою трейта Drop',
    url: 'https://doc.rust-lang.org/stable/book/ch15-03-drop.html'
  },
  'RUST-BOOK-ADV-TYPES': {
    id: 'RUST-BOOK-ADV-TYPES',
    label: 'The Rust Programming Language — Advanced Types',
    label_uk: 'Мова програмування Rust — Просунуті типи',
    url: 'https://doc.rust-lang.org/stable/book/ch20-03-advanced-types.html'
  },
  'RUST-API-BUILDER': {
    id: 'RUST-API-BUILDER',
    label: 'Rust API Guidelines — Builders enable construction of complex values',
    label_uk: 'Rust API Guidelines — Білдери полегшують створення складних значень',
    url: 'https://rust-lang.github.io/api-guidelines/type-safety.html#builders-enable-construction-of-complex-values-c-builder'
  },
  'CARGO-FIRST': {
    id: 'CARGO-FIRST',
    label: 'The Cargo Book — Getting Started',
    label_uk: 'The Cargo Book — Початок роботи',
    url: 'https://doc.rust-lang.org/cargo/getting-started/index.html'
  },
  'CARGO-TEST': {
    id: 'CARGO-TEST',
    label: 'The Cargo Book — cargo test',
    label_uk: 'The Cargo Book — cargo test',
    url: 'https://doc.rust-lang.org/cargo/commands/cargo-test.html'
  },
  'RUST-ASYNC-INTRO': {
    id: 'RUST-ASYNC-INTRO',
    label: 'Asynchronous Programming in Rust — Introduction',
    label_uk: 'Асинхронне програмування в Rust — Вступ',
    url: 'https://rust-lang.github.io/async-book/'
  },
  'TS-HANDBOOK-BASIC': {
    id: 'TS-HANDBOOK-BASIC',
    label: 'TypeScript Handbook — The Basics',
    label_uk: 'TypeScript Handbook — Основи',
    url: 'https://www.typescriptlang.org/docs/handbook/2/basic-types.html'
  },
  'TS-HANDBOOK-NARROWING': {
    id: 'TS-HANDBOOK-NARROWING',
    label: 'TypeScript Handbook — Narrowing',
    label_uk: 'TypeScript Handbook — Звуження типів',
    url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html'
  },
  'SERDE-OVERVIEW': {
    id: 'SERDE-OVERVIEW',
    label: 'Serde — Overview',
    label_uk: 'Serde — Огляд',
    url: 'https://serde.rs/'
  },
  'TAURI-ARCH': {
    id: 'TAURI-ARCH',
    label: 'Tauri v2 — Architecture',
    label_uk: 'Tauri v2 — Архітектура',
    url: 'https://v2.tauri.app/concept/architecture/'
  },
  'TAURI-START': {
    id: 'TAURI-START',
    label: 'Tauri v2 — Start a Project',
    label_uk: 'Tauri v2 — Створення проєкту',
    url: 'https://v2.tauri.app/start/create-project/'
  },
  'TAURI-PREREQUISITES': {
    id: 'TAURI-PREREQUISITES',
    label: 'Tauri v2 — Prerequisites',
    label_uk: 'Tauri v2 — Вимоги',
    url: 'https://v2.tauri.app/start/prerequisites/'
  },
  'TAURI-CALL-RUST': {
    id: 'TAURI-CALL-RUST',
    label: 'Tauri v2 — Calling Rust from the Frontend',
    label_uk: 'Tauri v2 — Виклик Rust із фронтенду',
    url: 'https://v2.tauri.app/develop/calling-rust/'
  },
  'TAURI-CALL-FRONTEND': {
    id: 'TAURI-CALL-FRONTEND',
    label: 'Tauri v2 — Calling the Frontend from Rust',
    label_uk: 'Tauri v2 — Виклик фронтенду з Rust',
    url: 'https://v2.tauri.app/develop/calling-frontend/'
  },
  'TAURI-STATE': {
    id: 'TAURI-STATE',
    label: 'Tauri v2 — State Management',
    label_uk: 'Tauri v2 — Управління станом',
    url: 'https://v2.tauri.app/develop/state-management/'
  },
  'TAURI-ASYNC-RUNTIME': {
    id: 'TAURI-ASYNC-RUNTIME',
    label: 'Tauri v2 Rust API — Async Runtime',
    label_uk: 'Tauri v2 Rust API — Асинхронний рантайм',
    url: 'https://docs.rs/tauri/latest/tauri/async_runtime/'
  },
  'TAURI-STORE': {
    id: 'TAURI-STORE',
    label: 'Tauri v2 — Store Plugin',
    label_uk: 'Tauri v2 — Плагін Store',
    url: 'https://v2.tauri.app/plugin/store/'
  },
  'TAURI-SECURITY': {
    id: 'TAURI-SECURITY',
    label: 'Tauri v2 — Security',
    label_uk: 'Tauri v2 — Безпека',
    url: 'https://v2.tauri.app/security/'
  },
  'TAURI-CAPABILITIES': {
    id: 'TAURI-CAPABILITIES',
    label: 'Tauri v2 — Capabilities',
    label_uk: 'Tauri v2 — Можливості (Capabilities)',
    url: 'https://v2.tauri.app/security/capabilities/'
  },
  'TAURI-FS': {
    id: 'TAURI-FS',
    label: 'Tauri v2 — File System Plugin',
    label_uk: 'Tauri v2 — Плагін файлової системи',
    url: 'https://v2.tauri.app/plugin/file-system/'
  },
  'TAURI-WINDOW': {
    id: 'TAURI-WINDOW',
    label: 'Tauri v2 — Window',
    label_uk: 'Tauri v2 — Вікно',
    url: 'https://v2.tauri.app/reference/javascript/api/namespacewindow/'
  },
  'TAURI-TRAY': {
    id: 'TAURI-TRAY',
    label: 'Tauri v2 — System Tray',
    label_uk: 'Tauri v2 — Системний трей',
    url: 'https://v2.tauri.app/learn/system-tray/'
  },
  'TAURI-DISTRIBUTION': {
    id: 'TAURI-DISTRIBUTION',
    label: 'Tauri v2 — Distribution',
    label_uk: 'Tauri v2 — Розповсюдження',
    url: 'https://v2.tauri.app/distribute/'
  },
  'TAURI-SIGNING': {
    id: 'TAURI-SIGNING',
    label: 'Tauri v2 — Code Signing',
    label_uk: 'Tauri v2 — Підписування коду',
    url: 'https://v2.tauri.app/distribute/sign/'
  },
  'TAURI-MOBILE': {
    id: 'TAURI-MOBILE',
    label: 'Tauri v2 — Mobile',
    label_uk: 'Tauri v2 — Мобільна розробка',
    url: 'https://v2.tauri.app/develop/#mobile'
  },
  'TAURI-PLUGINS': {
    id: 'TAURI-PLUGINS',
    label: 'Tauri v2 — Plugins',
    label_uk: 'Tauri v2 — Плагіни',
    url: 'https://v2.tauri.app/plugin/'
  }
};

export function getSourceLink(sourceId: string, language: Language = 'en'): SourceLink | undefined {
  const source = SOURCE_REGISTRY[sourceId];
  if (!source) {
    return undefined;
  }
  if (language === 'uk' && source.label_uk) {
    return { id: source.id, label: source.label_uk, url: source.url };
  }
  return source;
}
