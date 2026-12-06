---
id: "03"
slug: ownership-references-and-slices
title: "Володіння, посилання та зрізи"
description: "Передбачайте переміщення та позичання, безпечно використовуйте незмінні та змінні посилання."
estimated_minutes: 50
prerequisites: ["02"]
source_ids: ["RUST-BOOK-CH04"]
quiz:
  required_score: 100
  question_count: 12
  passing_rule: exact-match
---

# Володіння, посилання та зрізи

## Мета

Наприкінці цього модуля ви зможете пояснити володіння та користуватися посиланнями, не порушуючи правил позичання Rust.

## Урок 1: Один власник одночасно

Володіння (ownership) — це спосіб Rust визначити, хто відповідає за очищення значення. Кожне значення має власника, одночасно може бути лише один власник, і значення звільняється (dropped), коли його власник виходить з області видимості.

Прості значення фіксованого розміру, такі як `i32`, реалізують `Copy`, тому присвоєння створює незалежну копію:

```rust
let first = 5;
let second = first;
println!("{first}");
```

`String` володіє даними в купі (heap). Присвоєння переміщує (moves) володіння, а не створює неявну дорогу копію:

```rust
let first = String::from("hello");
let second = first;
// println!("{first}"); // не дозволено: first було переміщено
println!("{second}");
```

Використовуйте `.clone()`, коли вам навмисно потрібна окрема власна копія.

## Урок 2: Позичайте, не забираючи володіння

**Посилання** дає функції змогу використовувати значення, не володіючи ним. `&T` — це незмінне посилання; воно дозволяє читати, але не змінювати позичене значення.

```rust
fn length_of(text: &String) -> usize {
    text.len()
}

let name = String::from("Ada");
let length = length_of(&name);
println!("{name} has {length} letters");
```

Змінне посилання використовує `&mut T`. І сама прив'язка, і посилання мають бути позначені як змінні.

```rust
fn add_mark(text: &mut String) {
    text.push('!');
}

let mut message = String::from("Ready");
add_mark(&mut message);
```

## Урок 3: Правила позичання

У будь-який момент часу ви можете мати або будь-яку кількість незмінних посилань, **або** рівно одне змінне посилання на значення. Посилання завжди повинні бути дійсними.

Це правило не дає одній частині програми змінювати дані, поки інша частина вважає їх незмінними. Змінне позичання також завершується після останнього використання, що може зробити пізніше позичання дійсним.

## Урок 4: Зрізи позичають частину значення

**Зріз** (slice) — це посилання на неперервну частину колекції. Рядковий зріз має тип `&str`; він позичає текст, а не володіє ним.

```rust
fn first_word(text: &str) -> &str {
    for (index, byte) in text.bytes().enumerate() {
        if byte == b' ' {
            return &text[0..index];
        }
    }
    &text[..]
}
```

Рядкові літерали мають тип `&str`. Обирайте параметр функції типу `&str`, коли функції потрібно лише читати текст: він приймає і рядкові зрізи, і посилання на `String`. Наприклад, `length_of` з уроку 2 краще записати як `fn length_of(text: &str) -> usize`: вона й далі приймає `&name`, а тепер також приймає літерал, як-от `length_of("Ada")`.

## Перевірте своє розуміння

```quiz
id: "03-q01"
type: multiple-choice
prompt: "Які твердження є частиною правил володіння Rust?"
select: multiple
options:
  - id: a
    text: "Кожне значення має власника."
    correct: true
  - id: b
    text: "Значення може мати лише одного власника одночасно."
    correct: true
  - id: c
    text: "Кожне значення живе вічно після створення."
    correct: false
  - id: d
    text: "Володіння існує лише для значень усередині циклу."
    correct: false
explanation: "Значення має одного власника одночасно і звільняється, коли власник виходить з області видимості."
lesson_anchor: "урок-1-один-власник-одночасно"
source_ids: ["RUST-BOOK-CH04"]
```

```quiz
id: "03-q02"
type: multiple-choice
prompt: "Що зазвичай станеться після `let second = first;`, якщо `first` — це `String`?"
select: single
options:
  - id: a
    text: "Володіння переміститься до `second`."
    correct: true
  - id: b
    text: "Rust завжди автоматично створює глибоку копію."
    correct: false
  - id: c
    text: "Обидва імені стають змінними посиланнями."
    correct: false
  - id: d
    text: "Рядок стає константою."
    correct: false
explanation: "String володіє даними в купі, тому присвоєння переміщує володіння, якщо ви явно не викличете clone."
lesson_anchor: "урок-1-один-власник-одночасно"
source_ids: ["RUST-BOOK-CH04"]
```

```quiz
id: "03-q03"
type: multiple-choice
prompt: "Які значення зазвичай копіюються під час присвоєння, бо реалізують `Copy`?"
select: multiple
options:
  - id: a
    text: "Значення `i32`"
    correct: true
  - id: b
    text: "Значення `bool`"
    correct: true
  - id: c
    text: "Значення `String`"
    correct: false
  - id: d
    text: "Значення `Vec<String>`"
    correct: false
explanation: "Прості типи, що живуть лише в стеку, як-от цілі числа та булеві значення, реалізують Copy. String і Vec володіють даними в купі, тому не реалізують його."
lesson_anchor: "урок-1-один-власник-одночасно"
source_ids: ["RUST-BOOK-CH04"]
```

```quiz
id: "03-q04"
type: multiple-choice
prompt: "Як навмисно створити окремий власний `String` із тим самим текстом?"
select: single
options:
  - id: a
    text: "Викликати `.clone()` на String."
    correct: true
  - id: b
    text: "Використати лише `&`."
    correct: false
  - id: c
    text: "Використати `break`."
    correct: false
  - id: d
    text: "Прибрати анотацію типу."
    correct: false
explanation: "`clone` створює глибоку копію даних у купі, коли вона навмисно потрібна."
lesson_anchor: "урок-1-один-власник-одночасно"
source_ids: ["RUST-BOOK-CH04"]
```

```quiz
id: "03-q05"
type: multiple-choice
prompt: "Що дозволяє функції незмінне посилання, наприклад `&String`?"
select: single
options:
  - id: a
    text: "Читати String, не забираючи володіння."
    correct: true
  - id: b
    text: "Змінювати String без жодного змінного позичання."
    correct: false
  - id: c
    text: "Негайно знищити String викликача."
    correct: false
  - id: d
    text: "Перетворити String на ціле число."
    correct: false
explanation: "Незмінне посилання позичає для читання. Володіння залишається у викликача, і через нього не можна змінювати значення."
lesson_anchor: "урок-2-позичайте-не-забираючи-володіння"
source_ids: ["RUST-BOOK-CH04"]
```

```quiz
id: "03-q06"
type: multiple-choice
prompt: "Які умови необхідні, щоб змінити String через параметр функції?"
select: multiple
options:
  - id: a
    text: "Параметр використовує `&mut String`."
    correct: true
  - id: b
    text: "Викликач передає `&mut` до змінної прив'язки."
    correct: true
  - id: c
    text: "Параметр функції використовує лише `&String`."
    correct: false
  - id: d
    text: "String має бути оголошена як `const`."
    correct: false
explanation: "Змінне позичання явне і в параметрі функції, і у викликача. Початкова прив'язка має бути змінною."
lesson_anchor: "урок-2-позичайте-не-забираючи-володіння"
source_ids: ["RUST-BOOK-CH04"]
```

```quiz
id: "03-q07"
type: multiple-choice
prompt: "Які комбінації посилань на одне значення дозволені одночасно?"
select: multiple
options:
  - id: a
    text: "Кілька незмінних посилань"
    correct: true
  - id: b
    text: "Одне змінне посилання"
    correct: true
  - id: c
    text: "Одне змінне посилання та одне незмінне посилання"
    correct: false
  - id: d
    text: "Два змінні посилання"
    correct: false
explanation: "Rust дозволяє або будь-яку кількість незмінних позичань, або рівно одне змінне позичання одночасно."
lesson_anchor: "урок-3-правила-позичання"
source_ids: ["RUST-BOOK-CH04"]
```

```quiz
id: "03-q08"
type: multiple-choice
prompt: "Чому Rust обмежує одночасні змінні та незмінні посилання?"
select: single
options:
  - id: a
    text: "Щоб дані не змінювалися, поки інший код вважає їх незмінними."
    correct: true
  - id: b
    text: "Щоб зробити кожну програму однопотоковою."
    correct: false
  - id: c
    text: "Щоб заборонити функціям отримувати параметри."
    correct: false
  - id: d
    text: "Щоб вимагати окрему операційну систему для кожного посилання."
    correct: false
explanation: "Правила позичання запобігають гонкам даних і хибним припущенням про спільні дані."
lesson_anchor: "урок-3-правила-позичання"
source_ids: ["RUST-BOOK-CH04"]
```

```quiz
id: "03-q09"
type: multiple-choice
prompt: "Яке твердження найкраще описує зріз?"
select: single
options:
  - id: a
    text: "Посилання на неперервну частину колекції"
    correct: true
  - id: b
    text: "Команда, що клонує кожне значення"
    correct: false
  - id: c
    text: "Особливий вид змінного цілого числа"
    correct: false
  - id: d
    text: "Скомпільований інсталятор Tauri"
    correct: false
explanation: "Зрізи позичають ділянку колекції, а не володіють новою копією."
lesson_anchor: "урок-4-зрізи-позичають-частину-значення"
source_ids: ["RUST-BOOK-CH04"]
```

```quiz
id: "03-q10"
type: multiple-choice
prompt: "Які твердження про `&str` правильні?"
select: multiple
options:
  - id: a
    text: "Це тип рядкового зрізу."
    correct: true
  - id: b
    text: "Рядковий літерал має тип `&str`."
    correct: true
  - id: c
    text: "Він завжди володіє виділенням у купі."
    correct: false
  - id: d
    text: "Його ніколи не можна використовувати як параметр функції."
    correct: false
explanation: "`&str` — це позичений рядковий зріз. Рядкові літерали є рядковими зрізами, і `&str` — гнучкий тип параметра лише для читання."
lesson_anchor: "урок-4-зрізи-позичають-частину-значення"
source_ids: ["RUST-BOOK-CH04"]
```

```quiz
id: "03-q11"
type: multiple-choice
prompt: "Чому `fn print_name(name: &str)` часто гнучкіший за `fn print_name(name: &String)`?"
select: single
options:
  - id: a
    text: "Він може прийняти і рядковий зріз, і посилання на String."
    correct: true
  - id: b
    text: "Він автоматично робить `name` змінним."
    correct: false
  - id: c
    text: "Він передає володіння від кожного викликача."
    correct: false
  - id: d
    text: "Він уникає всіх перевірок типів під час компіляції."
    correct: false
explanation: "Функції, яка лише читає текст, зазвичай потрібен зріз, а його можуть надати і літерали, і значення String."
lesson_anchor: "урок-4-зрізи-позичають-частину-значення"
source_ids: ["RUST-BOOK-CH04"]
```

```quiz
id: "03-q12"
type: multiple-choice
prompt: "Яке формулювання правильно розрізняє позичання та передачу володіння?"
select: single
options:
  - id: a
    text: "Посилання позичає доступ; присвоєння власника без `Copy` може перемістити володіння."
    correct: true
  - id: b
    text: "Позичання остаточно видаляє значення."
    correct: false
  - id: c
    text: "Кожне присвоєння завжди є глибокою копією."
    correct: false
  - id: d
    text: "Посилання існують лише в TypeScript."
    correct: false
explanation: "Посилання дають тимчасовий доступ без володіння. Переміщення передає володіння значеннями без Copy, такими як String."
lesson_anchor: "урок-2-позичайте-не-забираючи-володіння"
source_ids: ["RUST-BOOK-CH04"]
```

## Що ви можете робити зараз

- Передбачати, коли String переміщується, а коли копіюється.
- Позичати значення незмінно або змінно з правильним синтаксисом.
- Обирати `&str`, коли функції потрібно лише читати текст.

## Джерела

- [Мова програмування Rust — Розуміння володіння](https://doc.rust-lang.org/stable/book/ch04-00-understanding-ownership.html)
