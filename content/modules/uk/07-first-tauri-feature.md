---
id: "07"
slug: first-tauri-feature
title: "Перша функція Tauri: з фронтенду до Rust"
description: "Викликайте команду Rust з фронтенду, передавайте типізовані дані та показуйте результат."
estimated_minutes: 35
prerequisites: ["06"]
source_ids: ["TAURI-CALL-RUST", "SERDE-OVERVIEW"]
quiz:
  required_score: 100
  question_count: 12
  passing_rule: exact-match
---

# Перша функція Tauri: з фронтенду до Rust

## Мета

Наприкінці цього модуля ви зможете викликати команду Rust з фронтенду TypeScript, передавати JSON-сумісні дані та показувати повернутий результат.

## Урок 1: Фронтенд викликає команду Rust

Застосунок Tauri часто тримає видиму користувачеві логіку у фронтенді, а роботу, що має виконуватися в ядрі системи, — у Rust. Фронтенд використовує `invoke`, щоб викликати команду Rust за іменем. Команда Rust має бути зареєстрована за допомогою `#[tauri::command]` і додана до `invoke_handler` застосунку.

```ts
import { invoke } from "@tauri-apps/api/core";

const message = await invoke<string>("greet", { name: "Ada" });
console.log(message);
```

Цей виклик надсилає запит з фронтенду до Rust. Рядок з іменем команди має збігатися з іменем функції, яку ви зареєстрували в Rust-бекенді.

```rust
#[tauri::command]
fn greet(name: String) -> String {
    format!("Hello, {name}!")
}
```

### Запам'ятайте

Використовуйте `invoke("command-name", { ... })` з фронтенду, щоб запустити команду Rust, яку ви зареєстрували в застосунку Tauri.

## Урок 2: Команди Rust можуть приймати дані

Фронтенд може передавати аргументи як об'єкт JavaScript. Ці значення перетворюються на дані Rust за допомогою десеріалізації, сумісної із Serde. Це означає, що поширені JSON-дружні значення, такі як рядки, числа, булеві значення, масиви та структури, працюють добре, коли на стороні Rust очікуються відповідні типи.

```ts
await invoke("save_profile", {
  userName: "Ada",
  isAdmin: true,
  score: 42
});
```

```rust
#[tauri::command]
fn save_profile(user_name: String, is_admin: bool, score: i32) {
    println!("{user_name}: {is_admin} => {score}");
}
```

Точні назви властивостей є частиною контракту між фронтендом та функцією Rust. У прикладах Tauri ключі об'єктів часто пишуть у camelCase, щоб відповідати іменам параметрів Rust.

### Запам'ятайте

Аргументи команди передаються як JSON-об'єкт, а Rust отримує їх як типізовані значення, які можна десеріалізувати.

## Урок 3: Команди можуть повертати значення та помилки

Команди можуть повертати дані фронтенду. Виклик `invoke` повертає Promise, який вирішується результатом з Rust. Якщо команда повертає `Result`, Promise вирішується за успіху та відхиляється за помилки.

```ts
try {
  const result = await invoke<string>("login", {
    user: "tauri",
    password: "secret"
  });

  console.log(result);
} catch (error) {
  console.error(error);
}
```

```rust
#[tauri::command]
fn login(user: String, password: String) -> Result<String, String> {
    if user == "tauri" && password == "secret" {
        Ok("logged_in".to_string())
    } else {
        Err("invalid credentials".to_string())
    }
}
```

Повернуте значення та тип помилки мають бути серіалізованими. У простих випадках достатньо `String`. Це робить фронтенд простим для читання і робить шлях помилки явним.

### Запам'ятайте

Команда Tauri може повертати рядки, числа, об'єкти або `Result<T, E>`, а фронтенд отримує цей результат через `await invoke(...)`.

## Перевірте своє розуміння

```quiz
id: "07-q01"
type: multiple-choice
prompt: 'Що використовує фронтенд, щоб запустити функцію Rust у застосунку Tauri?'
select: single
options:
  - id: a
    text: 'Функцію `invoke`'
    correct: true
  - id: b
    text: 'Команду `cargo run`'
    correct: false
  - id: c
    text: 'Компілятор `rustc`'
    correct: false
  - id: d
    text: 'Лише HTML-тег `<script>`'
    correct: false
explanation: 'Фронтенд викликає команду Rust через API `invoke` Tauri, який надсилає запит зареєстрованому обробнику команди.'
lesson_anchor: 'урок-1-фронтенд-викликає-команду-rust'
source_ids: ['TAURI-CALL-RUST']
```

```quiz
id: "07-q02"
type: multiple-choice
prompt: 'Яка декларація Rust робить функцію доступною для фронтенду як команду Tauri?'
select: single
options:
  - id: a
    text: '`#[tauri::command]` перед функцією'
    correct: true
  - id: b
    text: '`#[derive(Debug)]` перед функцією'
    correct: false
  - id: c
    text: '`fn main() {}`, що обгортає функцію'
    correct: false
  - id: d
    text: '`struct` з такою самою назвою'
    correct: false
explanation: 'Команди Tauri реєструються анотуванням функції Rust атрибутом `#[tauri::command]`.'
lesson_anchor: 'урок-1-фронтенд-викликає-команду-rust'
source_ids: ['TAURI-CALL-RUST']
```

```quiz
id: "07-q03"
type: multiple-choice
prompt: 'Який код реєструє команду з назвою `greet` у застосунку Tauri?'
select: single
options:
  - id: a
    text: '`tauri::generate_handler![greet]` усередині `invoke_handler(...)`'
    correct: true
  - id: b
    text: '`cargo new greet` усередині файлу фронтенду'
    correct: false
  - id: c
    text: '`invoke("greet")` усередині компілятора Rust'
    correct: false
  - id: d
    text: 'Змінна `const` з назвою `greet`'
    correct: false
explanation: 'Конструктор застосунку реєструє команди за допомогою `invoke_handler(tauri::generate_handler![greet])`, щоб фронтенд міг викликати їх за іменем.'
lesson_anchor: 'урок-1-фронтенд-викликає-команду-rust'
source_ids: ['TAURI-CALL-RUST']
```

```quiz
id: "07-q04"
type: multiple-choice
prompt: 'Який виклик з фронтенду запускає команду Rust `greet` з аргументом `name: "Ada"`?'
select: single
options:
  - id: a
    text: '`invoke("greet", { name: "Ada" })`'
    correct: true
  - id: b
    text: '`invoke("greet")` з `name` у CSS-файлі'
    correct: false
  - id: c
    text: '`greet("Ada")` у файлі Rust'
    correct: false
  - id: d
    text: '`cargo run greet Ada`'
    correct: false
explanation: 'Фронтенд передає аргументи як об''єкт JavaScript у `invoke`, який Tauri надсилає відповідній команді Rust.'
lesson_anchor: 'урок-2-команди-rust-можуть-приймати-дані'
source_ids: ['TAURI-CALL-RUST']
```

```quiz
id: "07-q05"
type: multiple-choice
prompt: 'Яке твердження про аргументи команд правильне?'
select: single
options:
  - id: a
    text: 'Фронтенд передає JSON-сумісні значення, а Rust отримує типізовані значення після десеріалізації.'
    correct: true
  - id: b
    text: 'Аргументи Rust завжди рядки, хоч би що надсилав фронтенд.'
    correct: false
  - id: c
    text: 'Фронтенд не може надсилати булеві значення команді Rust.'
    correct: false
  - id: d
    text: 'Аргументи автоматично зберігаються в базі даних.'
    correct: false
explanation: 'Tauri може десеріалізувати JSON-сумісні дані фронтенду в типи аргументів Rust, якщо ці типи підтримуються Serde.'
lesson_anchor: 'урок-2-команди-rust-можуть-приймати-дані'
source_ids: ['TAURI-CALL-RUST', 'SERDE-OVERVIEW']
```

```quiz
id: "07-q06"
type: multiple-choice
prompt: 'Яка сигнатура функції Rust правильно відповідає виклику з фронтенду `invoke("save_profile", { userName: "Ada", isAdmin: true, score: 42 })`?'
select: single
options:
  - id: a
    text: '`fn save_profile(user_name: String, is_admin: bool, score: i32) -> ()`'
    correct: true
  - id: b
    text: '`fn save_profile(userName: String, isAdmin: bool, score: String)`'
    correct: false
  - id: c
    text: '`fn save_profile(user_name: bool, is_admin: String, score: f32)`'
    correct: false
  - id: d
    text: '`fn save_profile()` без параметрів'
    correct: false
explanation: 'Фронтенд може надсилати структурований об''єкт; функція Rust отримує відповідні типізовані параметри і може десеріалізувати в них JSON-сумісні дані.'
lesson_anchor: 'урок-2-команди-rust-можуть-приймати-дані'
source_ids: ['TAURI-CALL-RUST']
```

```quiz
id: "07-q07"
type: multiple-choice
prompt: 'Що команда повертає фронтенду?'
select: single
options:
  - id: a
    text: 'Значення, яке можна серіалізувати для фронтенду, або `Result`, що вирішується чи відхиляється'
    correct: true
  - id: b
    text: 'Лише HTML-рядок'
    correct: false
  - id: c
    text: 'Лише попередження компілятора'
    correct: false
  - id: d
    text: 'Об''єкт вікна браузера'
    correct: false
explanation: 'Команда може повертати серіалізовані дані, а якщо вона повертає `Result`, успішні значення вирішують проміс, а помилки — відхиляють його.'
lesson_anchor: 'урок-3-команди-можуть-повертати-значення-та-помилки'
source_ids: ['TAURI-CALL-RUST']
```

```quiz
id: "07-q08"
type: multiple-choice
prompt: 'Яке твердження про `Result` у команді Tauri правильне?'
select: single
options:
  - id: a
    text: '`Ok(...)` вирішує проміс `invoke`, а `Err(...)` відхиляє його.'
    correct: true
  - id: b
    text: '`Result` використовується лише для помилок CSS-розмітки.'
    correct: false
  - id: c
    text: '`Result` ігнорується фронтендом і завжди нічого не логує.'
    correct: false
  - id: d
    text: '`Err(...)` завжди змінює тему браузера.'
    correct: false
explanation: 'Якщо команда Tauri повертає `Result`, фронтенд отримує вирішений проміс за успіху та відхилений проміс у випадку помилки.'
lesson_anchor: 'урок-3-команди-можуть-повертати-значення-та-помилки'
source_ids: ['TAURI-CALL-RUST']
```

```quiz
id: "07-q09"
type: multiple-choice
prompt: 'Який шаблон TypeScript правильно обробляє результат команди та її невдачу?'
select: single
options:
  - id: a
    text: '`try { const result = await invoke<string>("login", payload); } catch (error) { ... }`'
    correct: true
  - id: b
    text: '`invoke("login")` без `await` і без блоку catch'
    correct: false
  - id: c
    text: '`return invoke("login")` у CSS-файлі'
    correct: false
  - id: d
    text: 'Лише `console.log("login")`; виклик `invoke` не потрібен'
    correct: false
explanation: 'Звичайний шаблон — викликати `await invoke(...)` в async-функції та обробляти помилки в блоці `try/catch`.'
lesson_anchor: 'урок-3-команди-можуть-повертати-значення-та-помилки'
source_ids: ['TAURI-CALL-RUST']
```

```quiz
id: "07-q10"
type: multiple-choice
prompt: 'Які твердження про Serde правильні?'
select: multiple
options:
  - id: a
    text: 'Він допомагає структурам даних Rust серіалізувати та десеріалізувати дані.'
    correct: true
  - id: b
    text: 'JSON — поширений формат, що використовується із Serde.'
    correct: true
  - id: c
    text: 'Це бібліотека лише для фронтенду, призначена для CSS.'
    correct: false
  - id: d
    text: 'Він перетворює кожну програму Rust на вікно браузера.'
    correct: false
explanation: 'Serde — це фреймворк для серіалізації та десеріалізації даних Rust. Його часто використовують з JSON, коли Tauri передає дані між JavaScript і Rust.'
lesson_anchor: 'урок-2-команди-rust-можуть-приймати-дані'
source_ids: ['SERDE-OVERVIEW', 'TAURI-CALL-RUST']
```

```quiz
id: "07-q11"
type: multiple-choice
prompt: 'Яка функція Rust є коректною командою Tauri, що повертає рядок привітання?'
select: single
options:
  - id: a
    text: '`#[tauri::command] fn greet(name: String) -> String { format!("Hello, {name}!") }`'
    correct: true
  - id: b
    text: '`fn greet(name: String) -> bool { name == "Ada" }`'
    correct: false
  - id: c
    text: '`let greet = "Hello";`'
    correct: false
  - id: d
    text: '`fn greet() {}` без атрибута `#[tauri::command]`'
    correct: false
explanation: 'Команда Tauri — це функція Rust з атрибутом `#[tauri::command]` та формою входу/виходу, яку можна серіалізувати.'
lesson_anchor: 'урок-1-фронтенд-викликає-команду-rust'
source_ids: ['TAURI-CALL-RUST']
```

```quiz
id: "07-q12"
type: multiple-choice
prompt: 'Чому `String` або власний серіалізований тип часто використовують як тип повернення команди?'
select: single
options:
  - id: a
    text: 'Тому що повернуте значення має бути серіалізованим, щоб фронтенд міг його отримати.'
    correct: true
  - id: b
    text: 'Тому що Rust не може нічого повертати з команди.'
    correct: false
  - id: c
    text: 'Тому що лише значення CSS можуть перетинати межу фронтенд/бекенд.'
    correct: false
  - id: d
    text: 'Тому що `invoke` приймає лише HTML-рядки.'
    correct: false
explanation: 'Дані, повернуті командою Tauri, мають бути серіалізованими, щоб фронтенд отримав їх як JSON або в іншому підтримуваному представленні.'
lesson_anchor: 'урок-3-команди-можуть-повертати-значення-та-помилки'
source_ids: ['TAURI-CALL-RUST', 'SERDE-OVERVIEW']
```

## Що ви можете робити зараз

- Викликати команду Rust з фронтенду TypeScript за допомогою `invoke`.
- Передавати JSON-сумісні аргументи та читати їх як типізовані значення Rust.
- Повертати дані або `Result<T, E>` з команди та обробляти результат в інтерфейсі.

## Джерела

- [Tauri v2 — Виклик Rust з фронтенду](https://v2.tauri.app/develop/calling-rust/)
- [Serde — Огляд](https://serde.rs/)
