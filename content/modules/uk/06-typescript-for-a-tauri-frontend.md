---
id: "06"
slug: typescript-for-a-tauri-frontend
title: "TypeScript для фронтенду Tauri"
description: "Використовуйте типи, функції, об'єкти, події та async/await TypeScript в інтерфейсі браузера."
estimated_minutes: 30
prerequisites: ["05"]
source_ids: ["TS-HANDBOOK-BASIC", "TS-HANDBOOK-NARROWING"]
quiz:
  required_score: 100
  question_count: 12
  passing_rule: exact-match
---

# TypeScript для фронтенду Tauri

## Мета

Наприкінці цього модуля ви зможете використовувати типи TypeScript, оголошувати типізовані функції та об'єкти, писати асинхронні операції за допомогою `async/await` та обробляти помилки у фронтенді.

## Урок 1: TypeScript додає типи до JavaScript

**JavaScript** — це мова веббраузера. Вона має динамічну типізацію, тобто змінні можуть містити значення будь-якого виду, а помилки часто знаходять лише тоді, коли хтось запускає застосунок.

**TypeScript** — це типізована надмножина JavaScript. Вона додає статичні типи, щоб ловити помилки у вашому редакторі ще до того, як код потрапить у браузер. Браузер не може виконувати TypeScript напряму: спершу його компілюють у звичайний JavaScript.

У TypeScript ви можете явно вказати тип за допомогою двокрапки (`:`):

```ts
let username: string = "Alice";
let score: number = 42;
let isActive: boolean = true;
```

Якщо ви спробуєте присвоїти число рядковій змінній:

```ts
// Це викликає помилку компілятора в TypeScript!
username = 100;
```

TypeScript також може виводити типи автоматично з їхніх початкових значень, тому вам не завжди потрібно писати типи явно.

### Запам'ятайте

TypeScript виконує перевірки під час компіляції, щоб ловити помилки невідповідності типів ще до того, як вони потраплять у браузер.

## Урок 2: Об'єкти та інтерфейси

Більшість реальних даних складається зі складних структур, а не окремих чисел чи рядків. Ви визначаєте ці структури за допомогою `interface` або псевдоніма `type`:

```ts
interface User {
  id: number;
  name: string;
  email?: string; // Необов'язкова властивість
}

const alice: User = {
  id: 1,
  name: "Alice"
};
```

Ви також маєте типізувати параметри функцій та значення, які вони повертають:

```ts
function greet(user: User): string {
  return `Hello, ${user.name}`;
}
```

Іноді змінна може мати більше ніж один тип — це називається **об'єднаним типом** (union type), наприклад `string | null`. Щоб безпечно його використовувати, ви маєте виконати **звуження типу** (type narrowing) за допомогою перевірки на кшталт `typeof`:

```ts
function formatInput(input: string | null): string {
  if (input === null) {
    return "No input provided";
  }
  // Тепер TypeScript знає, що input точно є рядком
  return input.trim().toUpperCase();
}
```

### Запам'ятайте

Інтерфейси визначають форму об'єктів. Об'єднані типи дозволяють змінній мати кілька типів, які ви уточнюєте за допомогою перевірок звуження типу.

## Урок 3: Асинхронні операції з async та await

Коли фронтенд викликає Rust-бекенд Tauri, він надсилає повідомлення через асинхронну межу. Бекенд може відповідати не одразу (наприклад, читаючи файл або обчислюючи хеш). Якби фронтенд чекав синхронно, екран браузера завмирав би.

Щоб запобігти зависанню, JavaScript використовує **Promises**. Promise представляє значення, яке буде доступне в майбутньому.

Сучасний спосіб працювати з Promises — використовувати `async` та `await`:

```ts
async function loadUserData() {
  try {
    // await призупиняє виконання, поки проміс не вирішиться
    const response: string = await fetchUserData();
    console.log(response);
  } catch (error) {
    // catch обробляє будь-які помилки, що сталися під час асинхронного виклику
    console.error("Failed to load user:", error);
  }
}
```

Будь-яка функція, що використовує `await`, має бути позначена ключовим словом `async`, і вона автоматично повертає `Promise`.

### Запам'ятайте

Використовуйте `async` та `await` для обробки асинхронних операцій без заморожування інтерфейсу користувача, обгортаючи їх у `try/catch` для обробки помилок.

## Перевірте своє розуміння

```quiz
id: "06-q01"
type: multiple-choice
prompt: "Який зв'язок між JavaScript та TypeScript?"
select: multiple
options:
  - id: a
    text: "TypeScript — це типізована надмножина JavaScript."
    correct: true
  - id: b
    text: "Код TypeScript компілюється в JavaScript, щоб його виконував браузер."
    correct: true
  - id: c
    text: "TypeScript — це зовсім новий рушій браузера, що замінює JavaScript."
    correct: false
  - id: d
    text: "Браузери виконують файли TypeScript напряму, без жодного перекладу."
    correct: false
explanation: "TypeScript — це надмножина JavaScript, тобто коректний JavaScript є також коректним TypeScript. Компілятор TypeScript перекладає файли (.ts) у звичайні (.js), оскільки браузери не виконують TypeScript нативно."
lesson_anchor: "урок-1-typescript-додає-типи-до-javascript"
source_ids: ["TS-HANDBOOK-BASIC"]
```

```quiz
id: "06-q02"
type: multiple-choice
prompt: "Як явно оголосити тип змінної в TypeScript?"
select: single
options:
  - id: a
    text: "Написати назву типу після двокрапки після імені змінної"
    correct: true
  - id: b
    text: "Написати назву типу перед іменем змінної"
    correct: false
  - id: c
    text: "Взяти ім'я змінної в дужки"
    correct: false
  - id: d
    text: "TypeScript не дозволяє явних анотацій типів."
    correct: false
explanation: "Ви явно оголошуєте тип змінної за допомогою двокрапки, наприклад: `let score: number = 42;`."
lesson_anchor: "урок-1-typescript-додає-типи-до-javascript"
source_ids: ["TS-HANDBOOK-BASIC"]
```

```quiz
id: "06-q03"
type: multiple-choice
prompt: "Що станеться, якщо присвоїти типізованій змінній значення неправильного типу в TypeScript?"
select: single
options:
  - id: a
    text: "Компілятор TypeScript одразу видасть помилку під час збірки або перевірки."
    correct: true
  - id: b
    text: "Браузер проігнорує невідповідність типів і все одно виконає код."
    correct: false
  - id: c
    text: "Змінну буде тихо видалено."
    correct: false
  - id: d
    text: "Тип змінної буде динамічно перетворено на відповідний тип."
    correct: false
explanation: "TypeScript видає помилки під час компіляції, коли присвоєння значень порушує оголошені чи виведені типи змінних."
lesson_anchor: "урок-1-typescript-додає-типи-до-javascript"
source_ids: ["TS-HANDBOOK-BASIC"]
```

```quiz
id: "06-q04"
type: multiple-choice
prompt: "Які типи є коректними примітивами TypeScript?"
select: multiple
options:
  - id: a
    text: "`string`"
    correct: true
  - id: b
    text: "`number`"
    correct: true
  - id: c
    text: "`boolean`"
    correct: true
  - id: d
    text: "`struct`"
    correct: false
explanation: "Примітиви TypeScript включають `string`, `number`, `boolean`, `null`, `undefined` і `symbol`. `struct` — ключове слово Rust, а не TypeScript."
lesson_anchor: "урок-1-typescript-додає-типи-до-javascript"
source_ids: ["TS-HANDBOOK-BASIC"]
```

```quiz
id: "06-q05"
type: multiple-choice
prompt: "Яке призначення `interface` у TypeScript?"
select: single
options:
  - id: a
    text: "Визначати структуру або форму об'єкта"
    correct: true
  - id: b
    text: "Створювати з'єднання з базою даних"
    correct: false
  - id: c
    text: "Компілювати код TypeScript у бінарний файл"
    correct: false
  - id: d
    text: "Реєструвати події браузера"
    correct: false
explanation: "Інтерфейс визначає структуру/контракт об'єкта: які поля обов'язкові, які необов'язкові та які типи вони містять."
lesson_anchor: "урок-2-обєкти-та-інтерфейси"
source_ids: ["TS-HANDBOOK-BASIC"]
```

```quiz
id: "06-q06"
type: multiple-choice
prompt: "Як оголосити властивість інтерфейсу необов'язковою?"
select: single
options:
  - id: a
    text: "Додати знак питання `?` після імені властивості"
    correct: true
  - id: b
    text: "Додати ключове слово `optional` перед іменем властивості"
    correct: false
  - id: c
    text: "Присвоїти `null` як значення за замовчуванням"
    correct: false
  - id: d
    text: "Додати префікс `_` до властивості"
    correct: false
explanation: "У TypeScript додавання `?` після імені властивості, як-от `email?: string`, позначає її як необов'язкову — об'єкти цього інтерфейсу можуть опускати це поле."
lesson_anchor: "урок-2-обєкти-та-інтерфейси"
source_ids: ["TS-HANDBOOK-BASIC"]
```

```quiz
id: "06-q07"
type: multiple-choice
prompt: "Що таке об'єднаний тип у TypeScript?"
select: single
options:
  - id: a
    text: "Тип, що дозволяє змінній містити значення кількох вказаних типів (наприклад `string | number`)"
    correct: true
  - id: b
    text: "Тип, що об'єднує дві змінні в кортеж"
    correct: false
  - id: c
    text: "Спеціальний клас, що представляє файли"
    correct: false
  - id: d
    text: "Тип змінної лише для таблиць баз даних"
    correct: false
explanation: "Об'єднаний тип використовує символ вертикальної риски `|`, щоб вказати, що змінна може містити один із кількох типів."
lesson_anchor: "урок-2-обєкти-та-інтерфейси"
source_ids: ["TS-HANDBOOK-BASIC"]
```

```quiz
id: "06-q08"
type: multiple-choice
prompt: "Що таке звуження типу?"
select: single
options:
  - id: a
    text: "Перевірка та уточнення загального типу (як-от об'єднаного) до більш конкретного за допомогою логічних перевірок"
    correct: true
  - id: b
    text: "Перетворення змінної на менший числовий розмір для економії пам'яті"
    correct: false
  - id: c
    text: "Оголошення змінної взагалі без типу"
    correct: false
  - id: d
    text: "Видалення властивостей з інтерфейсу"
    correct: false
explanation: "Звуження типу — це процес, у якому TypeScript уточнює об'єднаний тип до конкретного всередині умовної перевірки (наприклад, `typeof input === 'string'`)."
lesson_anchor: "урок-2-обєкти-та-інтерфейси"
source_ids: ["TS-HANDBOOK-NARROWING"]
```

```quiz
id: "06-q09"
type: multiple-choice
prompt: "Чому асинхронні операції важливі у вебфронтендах браузера?"
select: single
options:
  - id: a
    text: "Вони дозволяють інтерфейсу браузера залишатися активним і чутливим, поки виконуються повільні операції"
    correct: true
  - id: b
    text: "Вони дозволяють коду JavaScript компілюватися швидше"
    correct: false
  - id: c
    text: "Вони гарантують, що функція ніколи не впаде"
    correct: false
  - id: d
    text: "Вони дозволяють фронтенду компілювати код Rust напряму"
    correct: false
explanation: "Браузери виконують JavaScript в одному потоці. Асинхронні дії не блокують цей потік, тому кнопки та поля залишаються чутливими під час очікування даних."
lesson_anchor: "урок-3-асинхронні-операції-з-async-та-await"
source_ids: ["TS-HANDBOOK-BASIC"]
```

```quiz
id: "06-q10"
type: multiple-choice
prompt: "Що таке Promise у JavaScript/TypeScript?"
select: single
options:
  - id: a
    text: "Об'єкт, що представляє майбутнє завершення (або невдачу) асинхронної операції та її результуюче значення"
    correct: true
  - id: b
    text: "Гарантія, що код не має жодних синтаксичних помилок"
    correct: false
  - id: c
    text: "Вид циклу, що виконується нескінченно"
    correct: false
  - id: d
    text: "Інтерфейс для з'єднань з базою даних"
    correct: false
explanation: "Promise — це заповнювач, що представляє майбутній результат асинхронного процесу."
lesson_anchor: "урок-3-асинхронні-операції-з-async-та-await"
source_ids: ["TS-HANDBOOK-BASIC"]
```

```quiz
id: "06-q11"
type: multiple-choice
prompt: "Яке ключове слово призупиняє виконання async-функції, поки Promise не вирішиться?"
select: single
options:
  - id: a
    text: "`await`"
    correct: true
  - id: b
    text: "`wait`"
    correct: false
  - id: c
    text: "`pause`"
    correct: false
  - id: d
    text: "`defer`"
    correct: false
explanation: "Ключове слово `await` призупиняє виконання асинхронної функції, поки очікуваний Promise не вирішиться або не буде відхилено."
lesson_anchor: "урок-3-асинхронні-операції-з-async-та-await"
source_ids: ["TS-HANDBOOK-BASIC"]
```

```quiz
id: "06-q12"
type: multiple-choice
prompt: "Як обробляти помилки під час використання `await` у TypeScript?"
select: single
options:
  - id: a
    text: "Обгорнути оператор `await` у блок `try/catch`"
    correct: true
  - id: b
    text: "Викликати функцію `error` на змінній"
    correct: false
  - id: c
    text: "TypeScript автоматично ігнорує помилки, якщо ви використовуєте `await`."
    correct: false
  - id: d
    text: "Оголосити змінну як `never`"
    correct: false
explanation: "Обгортання асинхронних викликів у `try/catch` дозволяє ловити відхилені Promises і витончено обробляти помилки у вашій програмі."
lesson_anchor: "урок-3-асинхронні-операції-з-async-та-await"
source_ids: ["TS-HANDBOOK-BASIC"]
```

## Що ви можете робити зараз

- Додавати анотації типів до змінних у коді фронтенду.
- Оголошувати інтерфейси для моделювання структур, як-от налаштування чи дані користувача.
- Безпечно обробляти об'єднані типи за допомогою перевірок `typeof`.
- Викликати асинхронні API за допомогою `async/await` та обробляти помилки через `try/catch`.

## Джерела

- [Довідник TypeScript — Основи](https://www.typescriptlang.org/docs/handbook/2/basic-types.html)
- [Довідник TypeScript — Звуження типів](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
