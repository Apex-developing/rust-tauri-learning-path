---
id: "13"
slug: mobile-and-next-projects
title: "Мобільна розробка та наступні проєкти"
description: "Подивіться, як Tauri поширюється на мобільні збірки та як обрати наступний проєкт відповідно до ваших навчальних цілей."
estimated_minutes: 35
prerequisites: ["12"]
source_ids: ["TAURI-MOBILE", "TAURI-PLUGINS", "TAURI-START"]
quiz:
  required_score: 100
  question_count: 12
  passing_rule: exact-match
---

# Мобільна розробка та наступні проєкти

## Мета

Наприкінці цього модуля ви зможете пояснити, як настільні застосунки Tauri можна розширити на мобільні цілі та як плагіни допомагають додавати нативні можливості без перебудови застосунку з нуля.

## Урок 1: Tauri може націлюватися й на мобільну розробку

Той самий робочий процес Tauri можна використовувати для мобільної розробки. Замість `tauri dev` ви можете запускати мобільні команди, як-от `tauri android dev` або `tauri ios dev`.

```bash
npm run tauri android dev
npm run tauri ios dev
```

Документація Tauri пояснює, що розробка для мобільних пристроїв подібна до настільної, але пристрої iOS можуть вимагати конкретної адреси хоста та спеціального налаштування Safari Web Inspector. Це робить мобільну розробку природним наступним кроком, коли ваш настільний застосунок стане стабільним.

### Запам'ятайте

Підтримка мобільних пристроїв — частина історії платформи Tauri, але застосунок усе одно потребує правильного пристрою, симулятора та конфігурації хоста.

## Урок 2: Робочі процеси з пристроями та симуляторами вимагають додаткового налаштування

Під час розробки для iOS CLI може потребувати конкретної адреси хоста, особливо під час запуску на реальному пристрої. Документація згадує використання `TAURI_DEV_HOST` і, в деяких випадках, `tauri ios dev --force-ip-prompt` для вибору правильної адреси пристрою.

```bash
TAURI_DEV_HOST=192.168.1.10 npm run tauri ios dev
```

Для Android чи iOS ви також можете одразу відкрити IDE за допомогою `--open`, замість негайного запуску на підключеному пристрої. Це допомагає легше налагоджувати за допомогою платформоспецифічних інструментів.

### Запам'ятайте

Мобільні робочі процеси включають і сам застосунок, і платформові інструменти: вибір пристрою, цілі симулятора та налаштування налагодження — усе це важливо.

## Урок 3: Плагіни та наступні проєкти розширюють можливості застосунку

Плагіни додають нативні можливості до застосунку Tauri. Приклади: доступ до файлової системи, геолокація та інші функції пристрою, які не входять до базової оболонки застосунку. Замість того щоб вигадувати власний міст для кожної функції, ви можете обрати плагін, що відповідає потрібній можливості платформи.

```ts
import {
  checkPermissions,
  requestPermissions,
  getCurrentPosition,
} from '@tauri-apps/plugin-geolocation';

let permissions = await checkPermissions();
if (permissions.location === 'prompt' || permissions.location === 'prompt-with-rationale') {
  permissions = await requestPermissions(['location']);
}

if (permissions.location === 'granted') {
  const position = await getCurrentPosition();
  console.log(position.coords.latitude, position.coords.longitude);
}
```

Плагін геолокації призначений для Android та iOS. Як і інші функції пристрою, місцезнаходження потребує згоди користувача, тому код перевіряє та запитує дозвіл, перш ніж читати позицію. Плагін також треба додати до проєкту й дозволити в можливості (capability).

Це правильний момент подумати про ваш наступний проєкт. Ви можете зробити невеликий інструмент інвентаризації, застосунок для нотаток, органайзер файлів або настільну панель, яка цілеспрямовано використовує нативні API Tauri.

### Запам'ятайте

Плагіни допомагають додавати нативні функції свідомо; обирайте найменший набір можливостей, що відповідає продукту, який ви хочете створити.

## Перевірте своє розуміння

```quiz
id: "13-q01"
type: multiple-choice
prompt: "Яку команду використовують для запуску застосунку Tauri в розробці для Android?"
select: single
options:
  - id: a
    text: "tauri android dev"
    correct: true
  - id: b
    text: "cargo android run"
    correct: false
  - id: c
    text: "npm run browser"
    correct: false
  - id: d
    text: "cargo test android"
    correct: false
explanation: "Документація Tauri описує мобільні команди розробки, як-от tauri android dev і tauri ios dev."
lesson_anchor: "урок-1-tauri-може-націлюватися-й-на-мобільну-розробку"
source_ids: ["TAURI-MOBILE"]
```

```quiz
id: "13-q02"
type: multiple-choice
prompt: "Яке призначення робочого процесу `tauri ios dev --force-ip-prompt`?"
select: single
options:
  - id: a
    text: "Обрати правильну адресу пристрою iOS під час запуску на фізичному пристрої."
    correct: true
  - id: b
    text: "Додати новий модуль Rust до застосунку."
    correct: false
  - id: c
    text: "Відкрити веббраузер за замовчуванням."
    correct: false
  - id: d
    text: "Запакувати інсталятор macOS."
    correct: false
explanation: "Мобільна документація пояснює, що розробка для пристроїв iOS може вимагати конкретної мережевої адреси та запиту пристрою."
lesson_anchor: "урок-2-робочі-процеси-з-пристроями-та-симуляторами-вимагають-додаткового-налаштування"
source_ids: ["TAURI-MOBILE"]
```

```quiz
id: "13-q03"
type: multiple-choice
prompt: "Чому `TAURI_DEV_HOST` важливий під час розробки для iOS?"
select: single
options:
  - id: a
    text: "Тому що сервер розробки має слухати на адресі, до якої може дістатися пристрій."
    correct: true
  - id: b
    text: "Тому що він задає номер версії застосунку."
    correct: false
  - id: c
    text: "Тому що він визначає тип пакунка."
    correct: false
  - id: d
    text: "Тому що він потрібен лише для тестів Rust."
    correct: false
explanation: "Налагодження на мобільному пристрої часто залежить від того, чи сервер застосунку доступний з фізичного пристрою на правильному хості."
lesson_anchor: "урок-2-робочі-процеси-з-пристроями-та-симуляторами-вимагають-додаткового-налаштування"
source_ids: ["TAURI-MOBILE"]
```

```quiz
id: "13-q04"
type: multiple-choice
prompt: "Що робить прапорець `--open` у мобільній команді Tauri?"
select: single
options:
  - id: a
    text: "Відкриває відповідне IDE, замість безпосереднього запуску на підключеному пристрої чи симуляторі."
    correct: true
  - id: b
    text: "Завантажує застосунок на GitHub."
    correct: false
  - id: c
    text: "Змушує фронтенд використовувати браузер замість Tauri."
    correct: false
  - id: d
    text: "Прибирає потребу в сертифікаті підпису."
    correct: false
explanation: "Мобільна документація згадує використання `--open`, щоб відкрити Android Studio або Xcode, коли це потрібно."
lesson_anchor: "урок-2-робочі-процеси-з-пристроями-та-симуляторами-вимагають-додаткового-налаштування"
source_ids: ["TAURI-MOBILE"]
```

```quiz
id: "13-q05"
type: multiple-choice
prompt: "Яке твердження про налагодження на iOS правильне?"
select: single
options:
  - id: a
    text: "Safari використовують для доступу до Web Inspector у застосунках iOS."
    correct: true
  - id: b
    text: "Вікна термінала завжди достатньо для будь-якого налагодження."
    correct: false
  - id: c
    text: "Chrome обов'язковий на кожному пристрої."
    correct: false
  - id: d
    text: "Web Inspector доступний лише для настільних збірок."
    correct: false
explanation: "Мобільна документація Tauri зазначає, що Safari використовують для доступу до Web Inspector на iOS."
lesson_anchor: "урок-2-робочі-процеси-з-пристроями-та-симуляторами-вимагають-додаткового-налаштування"
source_ids: ["TAURI-MOBILE"]
```

```quiz
id: "13-q06"
type: multiple-choice
prompt: "Чому плагіни корисні в Tauri?"
select: single
options:
  - id: a
    text: "Вони додають нативні можливості, як-от геолокацію чи доступ до файлової системи, без побудови повністю власного мосту з нуля."
    correct: true
  - id: b
    text: "Вони замінюють потребу в Rust-бекенді."
    correct: false
  - id: c
    text: "Вони автоматично створюють повний інтерфейс."
    correct: false
  - id: d
    text: "Вони обов'язкові для кожної змінної TypeScript."
    correct: false
explanation: "Плагіни — це офіційна точка розширення для функцій пристрою та платформових API."
lesson_anchor: "урок-3-плагіни-та-наступні-проєкти-розширюють-можливості-застосунку"
source_ids: ["TAURI-PLUGINS"]
```

```quiz
id: "13-q07"
type: multiple-choice
prompt: "Який приклад найкраще відповідає виклику API на основі плагіна?"
select: single
options:
  - id: a
    text: "const position = await getCurrentPosition();"
    correct: true
  - id: b
    text: "const position = document.getElementById('location');"
    correct: false
  - id: c
    text: "const position = cargo test;"
    correct: false
  - id: d
    text: "const position = window.close();"
    correct: false
explanation: "Плагін надає безпечну нативну можливість через бібліотечний API, а не прямий доступ лише з браузера."
lesson_anchor: "урок-3-плагіни-та-наступні-проєкти-розширюють-можливості-застосунку"
source_ids: ["TAURI-PLUGINS"]
```

```quiz
id: "13-q08"
type: multiple-choice
prompt: "Коли розробнику варто обрати плагін замість побудови власного мосту?"
select: single
options:
  - id: a
    text: "Коли застосунку потрібна нативна можливість, яку платформа вже документує та надає через офіційний плагін."
    correct: true
  - id: b
    text: "Лише коли застосунок не має коду фронтенду."
    correct: false
  - id: c
    text: "Лише коли застосунок зібрано для браузера."
    correct: false
  - id: d
    text: "Коли застосунок має уникати будь-якого коду Rust."
    correct: false
explanation: "Плагіни — офіційний і відтворюваний спосіб інтегрувати нативні функції платформи в застосунок Tauri."
lesson_anchor: "урок-3-плагіни-та-наступні-проєкти-розширюють-можливості-застосунку"
source_ids: ["TAURI-PLUGINS"]
```

```quiz
id: "13-q09"
type: multiple-choice
prompt: "Яка ідея наступного проєкту добре пасує до навчання Tauri?"
select: single
options:
  - id: a
    text: "Невеликий настільний інструмент, що використовує доступ до файлів, дії в треї або збереження даних."
    correct: true
  - id: b
    text: "Цілком нова повна операційна система за один тиждень."
    correct: false
  - id: c
    text: "Застосунок лише для браузера без нативних функцій."
    correct: false
  - id: d
    text: "Проєкт, що уникає будь-якого Rust і TypeScript."
    correct: false
explanation: "Проєкт має використовувати обмежений набір нативних функцій, а не широкий обсяг, щоб закріпити вивчені концепції."
lesson_anchor: "урок-3-плагіни-та-наступні-проєкти-розширюють-можливості-застосунку"
source_ids: ["TAURI-START", "TAURI-PLUGINS"]
```

```quiz
id: "13-q10"
type: multiple-choice
prompt: "Яке твердження найкраще відповідає реалістичному шляху навчання Tauri?"
select: single
options:
  - id: a
    text: "Спершу використати настільні функції, а потім розширитися на мобільні чи плагіни, коли цього вимагає мета застосунку."
    correct: true
  - id: b
    text: "Одразу перейти до мобільної розробки, перш ніж вивчити настільний робочий процес."
    correct: false
  - id: c
    text: "Пропустити плагіни, бо вони не мають реального застосування у виробництві."
    correct: false
  - id: d
    text: "Написати застосунок повністю на сирому HTML і ніколи не використовувати Rust."
    correct: false
explanation: "Розумний план проєкту зростає від настільних основ до платформоспецифічних функцій із чіткою мотивацією."
lesson_anchor: "урок-1-tauri-може-націлюватися-й-на-мобільну-розробку"
source_ids: ["TAURI-START", "TAURI-MOBILE"]
```

```quiz
id: "13-q11"
type: multiple-choice
prompt: "Яка вагома причина використовувати `beforeDevCommand` і `devUrl` у налаштуванні Tauri?"
select: single
options:
  - id: a
    text: "Щоб інтегрувати Tauri з сервером розробки фронтенду, наприклад Vite, зберігаючи звичний робочий процес веброзробки."
    correct: true
  - id: b
    text: "Щоб прибрати всі перевірки TypeScript."
    correct: false
  - id: c
    text: "Щоб встановити нову операційну систему."
    correct: false
  - id: d
    text: "Щоб вимкнути компілятор Rust."
    correct: false
explanation: "Документація Tauri пояснює, що фреймворки фронтенду зазвичай використовують dev-URL та команди перед запуском розробки для плавного циклу розробки."
lesson_anchor: "урок-1-tauri-може-націлюватися-й-на-мобільну-розробку"
source_ids: ["TAURI-START"]
```

```quiz
id: "13-q12"
type: multiple-choice
prompt: "Яка завершальна думка є найсильнішим підсумком цього модуля?"
select: single
options:
  - id: a
    text: "Tauri не обмежений лише настільними застосунками; він підтримує мобільні робочі процеси та розширення через плагіни, коли ви обираєте правильні можливості для свого проєкту."
    correct: true
  - id: b
    text: "Застосунки Tauri завжди працюють без жодного платформоспецифічного налаштування."
    correct: false
  - id: c
    text: "Плагіни непотрібні, бо кожна нативна функція може працювати лише в браузері."
    correct: false
  - id: d
    text: "Rust потрібен лише для тестів, а не для справжніх застосунків."
    correct: false
explanation: "Історія платформи включає настільні та мобільні застосунки й екосистему плагінів для свідомої нативної інтеграції."
lesson_anchor: "урок-3-плагіни-та-наступні-проєкти-розширюють-можливості-застосунку"
source_ids: ["TAURI-MOBILE", "TAURI-PLUGINS"]
```

## Що ви можете робити зараз

- Пояснювати, як запускати застосунок Tauri на цілях Android або iOS.
- Розпізнавати, коли плагін є правильним інструментом для нативної функції.
- Обирати цілеспрямований наступний проєкт, що використовує вже вивчені настільні та нативні уроки.

## Джерела

- [Tauri v2 — Початок проєкту](https://v2.tauri.app/start/create-project/)
- [Tauri v2 — Мобільна розробка](https://v2.tauri.app/develop/#mobile)
- [Tauri v2 — Плагіни](https://v2.tauri.app/plugin/)
