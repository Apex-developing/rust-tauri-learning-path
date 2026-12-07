---
id: "01"
slug: setup-and-first-run
title: "Налаштування та перший запуск"
description: "Встановіть інструменти, користуйтеся терміналом, створіть проєкт і запустіть його локально."
estimated_minutes: 35
prerequisites: ["00"]
source_ids: ["RUST-BOOK-INSTALL", "CARGO-FIRST", "TAURI-START", "TAURI-PREREQUISITES"]
quiz:
  required_score: 100
  question_count: 9
  passing_rule: exact-match
---

# Налаштування та перший запуск

## Мета

Наприкінці цього модуля ви зможете перевірити наявність Rust, створити проєкт Cargo, встановити системні залежності, згенерувати проєкт Tauri і запустити його в режимі розробки.

## Урок 1: Термінал — це текстовий інтерфейс

**Термінал** дає змогу віддавати команди операційній системі, вводячи текст. Поточна тека називається робочою директорією. Символ запрошення командного рядка, наприклад `$` у багатьох прикладах, не є частиною команди, яку ви вводите.

Rust встановлюється та керується за допомогою `rustup`. Після встановлення перевірте, що компілятор доступний:

```sh
rustc --version
```

`rustc` — це компілятор Rust. `rustup` керує встановленими ланцюжками інструментів Rust і може оновлювати їх командою `rustup update`.

### Запам'ятайте

Вводьте команду після символу запрошення, а не сам символ запрошення.

## Урок 2: Cargo керує проєктами Rust

**Cargo** — це інструмент збірки та менеджер пакетів Rust. Він створює проєкти, компілює код, запускає програми, додає залежності та запускає тести.

Створіть невеликий застосунок Rust за допомогою:

```sh
cargo new hello_rust
cd hello_rust
cargo run
```

`cargo new` створює теку проєкту. `cargo run` збирає проєкт, коли це потрібно, а потім запускає отриману програму. Новий пакет-застосунок містить `Cargo.toml`, який описує пакет, і `src/main.rs`, де міститься точка входу програми.

## Урок 3: Створіть проєкт Tauri

Tauri компілює нативний застосунок, тож перш ніж щось генерувати, вашому комп'ютеру потрібні кілька інструментів. Офіційна сторінка з вимогами перелічує їх для кожної операційної системи:

- **Windows:** Microsoft C++ Build Tools (набір «Desktop development with C++») і WebView2, який уже входить до сучасних версій Windows. Використовуйте MSVC-ланцюжок інструментів Rust: `rustup default stable-msvc`.
- **macOS:** Xcode або лише інструменти командного рядка (`xcode-select --install`), якщо ви збираєте тільки настільні застосунки.
- **Linux:** WebKitGTK і кілька бібліотек для збірки. Для Debian або Ubuntu документована команда наведена нижче; для інших дистрибутивів еквівалентні пакети перелічені в документації.
- **Node.js:** версія LTS. Цей курс використовує фронтенд на TypeScript, тому потрібні Node.js і `npm`.

```sh
sudo apt install libwebkit2gtk-4.1-dev build-essential curl wget file libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev
```

Tauri надає `create-tauri-app` для генерації проєкту. Інструмент запитає назву проєкту, мову фронтенду, менеджер пакетів і шаблон інтерфейсу. Для цього курсу оберіть TypeScript; шаблон Vanilla (без UI-фреймворку) дозволяє зосередитися на Tauri.

```sh
npm create tauri-app@latest
```

Отриманий проєкт має фронтенд-частину та директорію `src-tauri` для конфігурації Rust і Tauri. Перейдіть у нову теку, встановіть залежності фронтенду та запустіть застосунок у режимі розробки:

```sh
cd tauri-app
npm install
npm run tauri dev
```

Замініть `tauri-app` на назву проєкту, яку ви обрали. Під час першого запуску компілюються всі залежності Rust, тож це може тривати кілька хвилин; наступні запуски значно швидші. `npm run tauri dev` запускає сервер розробки фронтенду та відкриває вікно застосунку.

Не запускайте команди, яких не розумієте, з ненадійних джерел. Джерелом команд налаштування, що використовуються в цьому курсі, є офіційна документація.

## Перевірте своє розуміння

```quiz
id: "01-q01"
type: multiple-choice
prompt: "Що допомагає перевірити `rustc --version`?"
select: single
options:
  - id: a
    text: "Те, що компілятор Rust доступний і повідомляє свою версію"
    correct: true
  - id: b
    text: "Те, що застосунок Tauri опубліковано"
    correct: false
  - id: c
    text: "Те, що сайт GitHub Pages працює онлайн"
    correct: false
  - id: d
    text: "Те, що всі тести Cargo пройшли"
    correct: false
explanation: "`rustc --version` виводить інформацію про встановлений компілятор Rust, тому це зручна перевірка встановлення."
lesson_anchor: "урок-1-термінал-це-текстовий-інтерфейс"
source_ids: ["RUST-BOOK-INSTALL"]
```

```quiz
id: "01-q02"
type: multiple-choice
prompt: "Які твердження про `rustup` правильні?"
select: multiple
options:
  - id: a
    text: "Він керує версіями Rust і пов'язаними інструментами."
    correct: true
  - id: b
    text: "`rustup update` оновлює інсталяцію, якою керує rustup."
    correct: true
  - id: c
    text: "Це ім'я файлу кожного вихідного файлу Rust."
    correct: false
  - id: d
    text: "Він відображає HTML-фронтенд у WebView Tauri."
    correct: false
explanation: "rustup — це стандартний менеджер ланцюжків інструментів. Він не є ні вихідними файлами, ні WebView Tauri."
lesson_anchor: "урок-1-термінал-це-текстовий-інтерфейс"
source_ids: ["RUST-BOOK-INSTALL"]
```

```quiz
id: "01-q03"
type: multiple-choice
prompt: "Яка команда створює новий проєкт-застосунок Cargo з назвою `hello_rust`?"
select: single
options:
  - id: a
    text: "cargo new hello_rust"
    correct: true
  - id: b
    text: "rustc new hello_rust"
    correct: false
  - id: c
    text: "cargo run hello_rust"
    correct: false
  - id: d
    text: "rustup hello_rust"
    correct: false
explanation: "`cargo new <назва>` створює новий пакет Cargo. `cargo run` запускає проєкт, який уже існує."
lesson_anchor: "урок-2-cargo-керує-проєктами-rust"
source_ids: ["CARGO-FIRST"]
```

```quiz
id: "01-q04"
type: multiple-choice
prompt: "Які файли чи теки зазвичай створюються для нового пакета-застосунку Cargo?"
select: multiple
options:
  - id: a
    text: "Маніфест `Cargo.toml`"
    correct: true
  - id: b
    text: "Вихідний файл точки входу `src/main.rs`"
    correct: true
  - id: c
    text: "Обов'язковий файл `index.php`"
    correct: false
  - id: d
    text: "Згенерований виробничий інсталятор"
    correct: false
explanation: "Новий бінарний пакет Cargo містить свій маніфест і `src/main.rs`. Він не створює PHP-файл чи виробничий інсталятор."
lesson_anchor: "урок-2-cargo-керує-проєктами-rust"
source_ids: ["CARGO-FIRST"]
```

```quiz
id: "01-q05"
type: multiple-choice
prompt: "Що робить `cargo run` для проєкту-застосунку Cargo?"
select: single
options:
  - id: a
    text: "Збирає проєкт, якщо потрібно, і запускає отриману програму"
    correct: true
  - id: b
    text: "Лише відкриває документацію Cargo у браузері"
    correct: false
  - id: c
    text: "Видаляє Rust"
    correct: false
  - id: d
    text: "Створює новий файл можливостей (capability) Tauri"
    correct: false
explanation: "Команда `run` Cargo компілює код за потреби, а потім запускає програму."
lesson_anchor: "урок-2-cargo-керує-проєктами-rust"
source_ids: ["CARGO-FIRST"]
```

```quiz
id: "01-q06"
type: multiple-choice
prompt: "Чому для встановлення Rust іноді потрібен лінкер або компілятор C?"
select: single
options:
  - id: a
    text: "Лінкер об'єднує скомпільовані результати у виконуваний файл, а деякі пакети залежать від коду на C."
    correct: true
  - id: b
    text: "Вихідні файли Rust можна писати лише мовою C."
    correct: false
  - id: c
    text: "Лінкер створює питання з кількома варіантами відповіді."
    correct: false
  - id: d
    text: "Tauri не використовує скомпільований код."
    correct: false
explanation: "Rust використовує лінкер для створення кінцевих бінарних файлів. Компілятор C також корисний, коли залежність містить код на C."
lesson_anchor: "урок-1-термінал-це-текстовий-інтерфейс"
source_ids: ["RUST-BOOK-INSTALL"]
```

```quiz
id: "01-q07"
type: multiple-choice
prompt: "Яке твердження про `create-tauri-app` правильне?"
select: single
options:
  - id: a
    text: "Він генерує проєкт Tauri та дозволяє обрати параметри фронтенду."
    correct: true
  - id: b
    text: "Він компілює будь-який код Rust без проєкту."
    correct: false
  - id: c
    text: "Це заміна компілятора Rust."
    correct: false
  - id: d
    text: "Він автоматично публікує застосунок у всіх магазинах застосунків."
    correct: false
explanation: "create-tauri-app — це генератор проєктів. Він проводить вас через вибір фронтенду та параметрів проєкту; він не замінює компіляцію і не публікує застосунки автоматично."
lesson_anchor: "урок-3-створіть-проєкт-tauri"
source_ids: ["TAURI-START"]
```

```quiz
id: "01-q08"
type: multiple-choice
prompt: "Які звички під час налаштування безпечні?"
select: multiple
options:
  - id: a
    text: "Використовувати команди з офіційної документації цього курсу."
    correct: true
  - id: b
    text: "Прочитати команду перед запуском, особливо якщо вона завантажує або виконує скрипт."
    correct: true
  - id: c
    text: "Запускати будь-яку команду з невідомого повідомлення, бо в ній згадується Rust."
    correct: false
  - id: d
    text: "Вважати символ запрошення терміналу обов'язковим текстом для копіювання в кожну команду."
    correct: false
explanation: "Офіційні джерела та розуміння команди — безпечніші звички. Символ `$` у багатьох прикладах — лише позначка запрошення."
lesson_anchor: "урок-3-створіть-проєкт-tauri"
source_ids: ["RUST-BOOK-INSTALL", "TAURI-START"]
```

```quiz
id: "01-q09"
type: multiple-choice
prompt: "Яка команда, виконана всередині згенерованого проєкту Tauri після `npm install`, запускає застосунок у режимі розробки?"
select: single
options:
  - id: a
    text: "npm run tauri dev"
    correct: true
  - id: b
    text: "cargo new tauri dev"
    correct: false
  - id: c
    text: "rustup run tauri"
    correct: false
  - id: d
    text: "rustc --version dev"
    correct: false
explanation: "`npm run tauri dev` запускає сервер розробки фронтенду та відкриває вікно застосунку Tauri. Інші команди створюють проєкт Cargo, керують ланцюжками інструментів або виводять версію компілятора."
lesson_anchor: "урок-3-створіть-проєкт-tauri"
source_ids: ["TAURI-START"]
```

## Що ви можете робити зараз

- Перевірити встановлення Rust і розуміти роль rustup.
- Створити та запустити базовий застосунок Cargo.
- Встановити системні залежності для вашої операційної системи.
- Розпізнавати фронтенд-частину та директорію `src-tauri` згенерованого проєкту Tauri і запускати його командою `npm run tauri dev`.

## Джерела

- [Мова програмування Rust — Встановлення](https://doc.rust-lang.org/stable/book/ch01-01-installation.html)
- [The Cargo Book — Початок роботи](https://doc.rust-lang.org/cargo/getting-started/first-steps.html)
- [Tauri v2 — Вимоги](https://v2.tauri.app/start/prerequisites/)
- [Tauri v2 — Створення проєкту](https://v2.tauri.app/start/create-project/)
