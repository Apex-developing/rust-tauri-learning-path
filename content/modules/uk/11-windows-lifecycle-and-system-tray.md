---
id: "11"
slug: windows-lifecycle-and-system-tray
title: "Життєвий цикл вікон і системний трей"
description: "Керуйте вікнами, поведінкою під час запуску та діями в треї настільного застосунку."
estimated_minutes: 35
prerequisites: ["10"]
source_ids: ["TAURI-WINDOW", "TAURI-TRAY"]
quiz:
  required_score: 100
  question_count: 12
  passing_rule: exact-match
---

# Життєвий цикл вікон і системний трей

## Мета

Наприкінці цього модуля ви зможете пояснити, як створюються вікна Tauri, як використовуються події їхнього життєвого циклу та коли іконка в треї є корисним доповненням до настільного застосунку.

## Урок 1: Кожним вікном застосунку керують через API вікон Tauri

Tauri надає API JavaScript для роботи з вікном, яке зараз використовує ваш застосунок. Ви можете слухати події, оновлювати стан вікна та керувати головним вікном, не виходячи за межі вебшару.

```ts
import { getCurrentWindow } from '@tauri-apps/api/window';

getCurrentWindow().listen('my-window-event', ({ event, payload }) => {
  console.log(event, payload);
});
```

Це корисно, коли дія фронтенду має реагувати на сигнали рівня вікна, такі як зміна розміру, фокус або власні події застосунку. Tauri тримає API вікон окремо від ядра застосунку Rust, щоб фронтенд міг керувати лише тією поведінкою вікна, яку застосунок свідомо надає.

### Запам'ятайте

API вікон дозволяє фронтенду працювати з подіями та станом вікна, але лише через можливості та команди, які дозволив Tauri.

## Урок 2: Життєвий цикл вікна та поведінка фокусу важливі в настільних застосунках

Настільним застосункам часто потрібно згортати, закривати, показувати або фокусувати вікна у відповідь на дії користувача. Tauri надає API для показу, приховування, розгортання, згортання та відновлення вікон у контрольований спосіб.

```ts
import { getCurrentWindow } from '@tauri-apps/api/window';

const appWindow = getCurrentWindow();

await appWindow.unminimize();
await appWindow.setFocus();
```

Поширений шаблон — показувати та фокусувати головне вікно, коли користувач клацає елемент трея або знову відкриває застосунок. Це допомагає користувачеві повернутися до застосунку без створення заплутаного стану.

### Запам'ятайте

Операції з вікном стосуються потоку користувача: зробіть зручнішими відкриття, фокусування та відновлення застосунку, коли користувач взаємодіє з настільними елементами керування.

## Урок 3: Системний трей додає легку фонову панель керування

Іконка в треї дає користувачеві швидкий доступ до дій застосунку, навіть коли головне вікно закрите чи приховане. Tauri підтримує іконку трея та пов'язане з нею меню.

Трей — це необов'язкова функція Cargo. Увімкніть `tray-icon` для залежності `tauri` у `src-tauri/Cargo.toml`, інакше код трея не скомпілюється:

```toml
tauri = { version = "2", features = ["tray-icon"] }
```

Зазвичай трей створюють із Rust, усередині `setup`. У цьому прикладі додано єдиний пункт «Quit», який явно завершує застосунок:

```rust
use tauri::{
    menu::{Menu, MenuItem},
    tray::TrayIconBuilder,
};

tauri::Builder::default()
    .setup(|app| {
        let quit = MenuItem::with_id(app, "quit", "Quit", true, None::<&str>)?;
        let menu = Menu::with_items(app, &[&quit])?;

        TrayIconBuilder::new()
            .icon(app.default_window_icon().unwrap().clone())
            .menu(&menu)
            .on_menu_event(|app, event| {
                if event.id.as_ref() == "quit" {
                    app.exit(0);
                }
            })
            .build(app)?;

        Ok(())
    })
```

Той самий трей можна створити й із фронтенду через JavaScript API, якщо застосунок надає відповідні дозволи трея в можливості (capability):

```ts
import { TrayIcon } from '@tauri-apps/api/tray';
import { Menu } from '@tauri-apps/api/menu';
import { defaultWindowIcon } from '@tauri-apps/api/app';

const menu = await Menu.new({
  items: [{ id: 'quit', text: 'Quit' }],
});

const tray = await TrayIcon.new({
  menu,
  icon: await defaultWindowIcon(),
});
```

Трей може випромінювати події клацання, подвійного клацання, входу, руху та виходу. Це означає, що застосунок може реагувати на наведення чи клацання та виводити головне вікно на передній план, коли це потрібно.

### Запам'ятайте

Іконка трея корисна для фонових дій, швидкого доступу та повторного фокусування головного вікна, коли користувач повертається до застосунку.

## Перевірте своє розуміння

```quiz
id: "11-q01"
type: multiple-choice
prompt: "Яке призначення API вікон Tauri?"
select: single
options:
  - id: a
    text: "Дозволяти коду фронтенду слухати події вікна та змінювати стан вікна в межах дозволених меж застосунку."
    correct: true
  - id: b
    text: "Повністю замінювати DOM браузера."
    correct: false
  - id: c
    text: "Компілювати код Rust у JavaScript."
    correct: false
  - id: d
    text: "Генерувати CSS для вікна застосунку."
    correct: false
explanation: "API вікон Tauri призначений для життєвого циклу вікна та обробки подій, а модель безпеки й надалі контролює, до чого фронтенд може звертатися."
lesson_anchor: "урок-1-кожним-вікном-застосунку-керують-через-api-вікон-tauri"
source_ids: ["TAURI-WINDOW"]
```

```quiz
id: "11-q02"
type: multiple-choice
prompt: "Який API використовують, щоб слухати подію вікна?"
select: single
options:
  - id: a
    text: "getCurrentWindow().listen('my-window-event', callback)"
    correct: true
  - id: b
    text: "window.addEventListener('rust')"
    correct: false
  - id: c
    text: "console.readWindow()"
    correct: false
  - id: d
    text: "Menu.new()"
    correct: false
explanation: "API вікон Tauri надає слухачів рівня вікна, призначені для подій настільного застосунку."
lesson_anchor: "урок-1-кожним-вікном-застосунку-керують-через-api-вікон-tauri"
source_ids: ["TAURI-WINDOW"]
```

```quiz
id: "11-q03"
type: multiple-choice
prompt: "Навіщо застосунку викликати unminimize() для головного вікна?"
select: single
options:
  - id: a
    text: "Щоб відновити фонове вікно, аби користувач міг продовжити взаємодію з ним."
    correct: true
  - id: b
    text: "Щоб видалити меню вікна."
    correct: false
  - id: c
    text: "Щоб перетворити застосунок на мобільний."
    correct: false
  - id: d
    text: "Щоб запустити команду компілятора Rust."
    correct: false
explanation: "Поширений шаблон настільних застосунків — повертати прихований чи згорнутий застосунок на передній план, коли користувач обирає дію."
lesson_anchor: "урок-2-життєвий-цикл-вікна-та-поведінка-фокусу-важливі-в-настільних-застосунках"
source_ids: ["TAURI-WINDOW"]
```

```quiz
id: "11-q04"
type: multiple-choice
prompt: "Яке твердження найкраще відповідає гарному шаблону життєвого циклу вікна?"
select: single
options:
  - id: a
    text: "Показувати та фокусувати головне вікно після дії в треї або дії користувача з повернення до застосунку."
    correct: true
  - id: b
    text: "Закривати всі вікна щоразу, коли застосунок запускається."
    correct: false
  - id: c
    text: "Ігнорувати стан вікна, бо браузер сам із ним упорається."
    correct: false
  - id: d
    text: "Видаляти всі слухачі подій одразу після завантаження застосунку."
    correct: false
explanation: "Настільний застосунок має тримати головне вікно легким для повторного відкриття та фокусування, коли користувач очікує повернутися до нього."
lesson_anchor: "урок-2-життєвий-цикл-вікна-та-поведінка-фокусу-важливі-в-настільних-застосунках"
source_ids: ["TAURI-WINDOW"]
```

```quiz
id: "11-q05"
type: multiple-choice
prompt: "Для чого переважно використовують іконку в системному треї?"
select: single
options:
  - id: a
    text: "Для швидкого доступу до дій застосунку, коли головне вікно приховане або неактивне."
    correct: true
  - id: b
    text: "Для заміни консолі браузера."
    correct: false
  - id: c
    text: "Для рендерингу 3D-графіки у webview."
    correct: false
  - id: d
    text: "Для керування макросами часу компіляції Rust."
    correct: false
explanation: "Трей — це невелика настільна панель керування, що дозволяє користувачам запускати поширені дії, не відкриваючи повне вікно застосунку."
lesson_anchor: "урок-3-системний-трей-додає-легку-фонову-панель-керування"
source_ids: ["TAURI-TRAY"]
```

```quiz
id: "11-q06"
type: multiple-choice
prompt: "Яка можливість Tauri потрібна перед використанням функціональності трея?"
select: single
options:
  - id: a
    text: "Функція tray-icon у Cargo.toml."
    correct: true
  - id: b
    text: "Бібліотека CSS-анімацій."
    correct: false
  - id: c
    text: "Прапорець компілятора TypeScript."
    correct: false
  - id: d
    text: "Симулятор iOS."
    correct: false
explanation: "API трея — це необов'язкова функція, яку потрібно ввімкнути в конфігурації Rust застосунку, перш ніж її можна буде використовувати."
lesson_anchor: "урок-3-системний-трей-додає-легку-фонову-панель-керування"
source_ids: ["TAURI-TRAY"]
```

```quiz
id: "11-q07"
type: multiple-choice
prompt: 'Яке твердження відповідає прикладу налаштування трея?'
select: single
options:
  - id: a
    text: "Іконка трея створюється через TrayIcon.new і може отримувати параметри меню та іконки."
    correct: true
  - id: b
    text: "Іконка трея створюється записом CSS у головне вікно."
    correct: false
  - id: c
    text: "Іконка трея завжди має бути перенаправленням на вебсторінку."
    correct: false
  - id: d
    text: "Іконки трея створюються лише в макросах Rust."
    correct: false
explanation: "API трея можна налаштовувати в JavaScript або Rust, включно з параметрами меню та іконки."
lesson_anchor: "урок-3-системний-трей-додає-легку-фонову-панель-керування"
source_ids: ["TAURI-TRAY"]
```

```quiz
id: "11-q08"
type: multiple-choice
prompt: "Навіщо застосунку меню трея?"
select: single
options:
  - id: a
    text: "Щоб надати поширені дії, як-от вихід або повторне відкриття головного вікна."
    correct: true
  - id: b
    text: "Щоб автоматично видалити код Rust застосунку."
    correct: false
  - id: c
    text: "Щоб замінити всі дозволи файлової системи."
    correct: false
  - id: d
    text: "Щоб змінити назви HTML-тегів за замовчуванням."
    correct: false
explanation: "Меню трея дає користувачеві швидкі дії, не змушуючи його відкривати головне вікно застосунку."
lesson_anchor: "урок-3-системний-трей-додає-легку-фонову-панель-керування"
source_ids: ["TAURI-TRAY"]
```

```quiz
id: "11-q09"
type: multiple-choice
prompt: "Які події може випромінювати іконка трея?"
select: multiple
options:
  - id: a
    text: "Клацання"
    correct: true
  - id: b
    text: "Подвійне клацання"
    correct: true
  - id: c
    text: "Рух"
    correct: true
  - id: d
    text: "Компіляція"
    correct: false
explanation: "Іконки трея можуть випромінювати події вказівника та наведення, але вони не компілюють кодову базу."
lesson_anchor: "урок-3-системний-трей-додає-легку-фонову-панель-керування"
source_ids: ["TAURI-TRAY"]
```

```quiz
id: "11-q10"
type: multiple-choice
prompt: "Що робить show_menu_on_left_click(true)?"
select: single
options:
  - id: a
    text: "Робить так, що меню з'являється, коли користувач клацає лівою кнопкою по іконці трея."
    correct: true
  - id: b
    text: "Приховує весь застосунок з панелі завдань."
    correct: false
  - id: c
    text: "Автоматично виконує дію виходу."
    correct: false
  - id: d
    text: "Повторно рендерить вихідний код TypeScript."
    correct: false
explanation: "Це налаштування керує поведінкою меню трея: меню відкривається у відповідь на клацання."
lesson_anchor: "урок-3-системний-трей-додає-легку-фонову-панель-керування"
source_ids: ["TAURI-TRAY"]
```

```quiz
id: "11-q11"
type: multiple-choice
prompt: "Який підхід найкращий, коли користувач очікує, що застосунок продовжить працювати у фоновому режимі?"
select: single
options:
  - id: a
    text: "Тримати іконку трея доступною та дозволяти користувачеві знову відкривати головне вікно."
    correct: true
  - id: b
    text: "Змушувати застосунок закриватися щоразу, коли він втрачає фокус."
    correct: false
  - id: c
    text: "Вимикати весь код меню трея, якщо застосунок не зібрано для Linux."
    correct: false
  - id: d
    text: "Повністю видалити API вікон."
    correct: false
explanation: "Фоновий робочий процес на основі трея зазвичай використовують, щоб зберегти зручність, не змушуючи користувача постійно тримати відкритим повне вікно."
lesson_anchor: "урок-3-системний-трей-додає-легку-фонову-панель-керування"
source_ids: ["TAURI-TRAY"]
```

```quiz
id: "11-q12"
type: multiple-choice
prompt: "Яке твердження про зручність застосунку підтримують API вікон і трея Tauri?"
select: single
options:
  - id: a
    text: "Застосунок може реагувати на стан вікна та надавати швидку настільну панель, не змушуючи користувача щоразу знову відкривати головне вікно."
    correct: true
  - id: b
    text: "Застосунок завжди має показувати повне вікно під час запуску та ніколи не використовувати поведінку трея."
    correct: false
  - id: c
    text: "Застосунок не може виконувати жодних настільних дій для користувача поза webview."
    correct: false
  - id: d
    text: "Меню трея застосунку призначене лише для стилізації CSS."
    correct: false
explanation: "Tauri надає настільні засоби керування, які допомагають користувачеві переміщатися між прихованим, згорнутим і переднім станами в повноцінному досвіді застосунку."
lesson_anchor: "урок-2-життєвий-цикл-вікна-та-поведінка-фокусу-важливі-в-настільних-застосунках"
source_ids: ["TAURI-WINDOW", "TAURI-TRAY"]
```

## Що ви можете робити зараз

- Пояснювати, як взаємодіяти з поточним вікном застосунку за допомогою API вікон Tauri.
- Використовувати події життєвого циклу вікна для відновлення фокусу та покращення зручності настільного застосунку.
- Додавати іконку трея та меню для фонових дій, до яких користувач має швидкий доступ.

## Джерела

- [Tauri v2 — Вікно](https://v2.tauri.app/reference/javascript/api/namespacewindow/)
- [Tauri v2 — Системний трей](https://v2.tauri.app/learn/system-tray/)
