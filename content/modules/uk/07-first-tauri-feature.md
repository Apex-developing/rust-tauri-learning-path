---
id: "07"
slug: first-tauri-feature
title: "Перша функція Tauri: з фронтенду до Rust"
description: "Викликайте команду Rust з фронтенду, передавайте типізовані дані та показуйте результат."
estimated_minutes: 35
prerequisites: ["06"]
source_ids: ["TAURI-CALL-RUST", "SERDE-OVERVIEW", "RUST-API-BUILDER"]
quiz:
  required_score: 100
  question_count: 14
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

## Урок 4: Застосунок збирається за допомогою білдера

Застосунок Tauri створюється не одним величезним викликом функції. Його збирають за допомогою **білдера** (builder): починають зі значень за замовчуванням, викликають по одному методу для кожного налаштування й завершують останнім викликом. Кожен метод налаштування приймає білдер і повертає його, тож виклики утворюють ланцюжок. Rust API Guidelines радять цей патерн, коли значення має багато необов'язкових параметрів. Ось невеликий білдер, який можна прочитати й запустити:

```rust run
struct Window {
    title: String,
    width: u32,
    height: u32,
}

struct WindowBuilder {
    title: String,
    width: u32,
    height: u32,
}

impl WindowBuilder {
    fn new() -> Self {
        WindowBuilder { title: String::from("Untitled"), width: 800, height: 600 }
    }

    fn title(mut self, title: &str) -> Self {
        self.title = title.to_string();
        self
    }

    fn size(mut self, width: u32, height: u32) -> Self {
        self.width = width;
        self.height = height;
        self
    }

    fn build(self) -> Window {
        Window { title: self.title, width: self.width, height: self.height }
    }
}

fn main() {
    let window = WindowBuilder::new().title("Notes").size(1024, 768).build();
    println!("{} ({}x{})", window.title, window.width, window.height);
}
```

Власний білдер Tauri працює так само. Саме тут реєструється функція з `#[tauri::command]` з Уроку 1:

```rust
#[tauri::command]
fn greet(name: String) -> String {
    format!("Hello, {name}!")
}

pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![greet])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
```

`invoke_handler` приймає список команд, створений `tauri::generate_handler!`. Враховується лише останній виклик `invoke_handler`, тож перелічуйте всі команди в одному `generate_handler!`, наприклад `generate_handler![greet, login]`.

### Запам'ятайте

Білдер починає зі значень за замовчуванням, додає налаштування ланцюжком викликів методів і завершується останнім викликом. Реєструйте всі команди Tauri в одному `generate_handler!`, який передається в `invoke_handler`.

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

```quiz
id: "07-q13"
type: multiple-choice
prompt: "Що зазвичай повертає метод білдера, який задає одну опцію, щоб виклики можна було з'єднувати в ланцюжок?"
select: single
options:
  - id: a
    text: "Нічого, тобто `()`"
    correct: false
  - id: b
    text: "Готове значення після кожного виклику"
    correct: false
  - id: c
    text: "Сам білдер, зазвичай записаний як `Self`"
    correct: true
  - id: d
    text: "Назву CSS-класу"
    correct: false
explanation: "Методи-налаштування приймають білдер і повертають його, що дає змогу писати `.title(...).size(...)`. Завершальний метод, як-от `build` або `run`, видає результат."
lesson_anchor: "урок-4-застосунок-збирається-за-допомогою-білдера"
source_ids: ["RUST-API-BUILDER"]
```

```quiz
id: "07-q14"
type: multiple-choice
prompt: "Які твердження про реєстрацію команд Tauri правильні?"
select: multiple
options:
  - id: a
    text: "Команди перелічуються в `tauri::generate_handler![...]` і передаються в `invoke_handler`."
    correct: true
  - id: b
    text: "Використовується лише останній виклик `invoke_handler`, тож усі команди мають бути в одному `generate_handler!`."
    correct: true
  - id: c
    text: "Функцію з `#[tauri::command]` можна викликати з фронтенду, навіть якщо її ніколи не зареєстровано."
    correct: false
  - id: d
    text: "Кожна команда потребує власного окремого виклику `invoke_handler`."
    correct: false
explanation: "Реєстрація відбувається в білдері через один `invoke_handler(tauri::generate_handler![...])`. Оскільки враховується лише останній виклик, другий `invoke_handler` замінив би перший."
lesson_anchor: "урок-4-застосунок-збирається-за-допомогою-білдера"
source_ids: ["RUST-API-BUILDER"]
```

## Що ви можете робити зараз

- Викликати команду Rust з фронтенду TypeScript за допомогою `invoke`.
- Передавати JSON-сумісні аргументи та читати їх як типізовані значення Rust.
- Повертати дані або `Result<T, E>` з команди та обробляти результат в інтерфейсі.
- Розпізнавати патерн «білдер» і реєструвати команди через `invoke_handler`.

## Джерела

- [Tauri v2 — Виклик Rust з фронтенду](https://v2.tauri.app/develop/calling-rust/)
- [Serde — Огляд](https://serde.rs/)
- [Rust API Guidelines — Білдери полегшують створення складних значень](https://rust-lang.github.io/api-guidelines/type-safety.html#builders-enable-construction-of-complex-values-c-builder)
