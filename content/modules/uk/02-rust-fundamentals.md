---
id: "02"
slug: rust-fundamentals
title: "Основи Rust"
description: "Використовуйте змінні, типи, функції, умови та цикли."
estimated_minutes: 45
prerequisites: ["01"]
source_ids: ["RUST-BOOK-CH03"]
quiz:
  required_score: 100
  question_count: 12
  passing_rule: exact-match
---

# Основи Rust

## Мета

Наприкінці цього модуля ви зможете читати та писати невеликі програми Rust, використовуючи змінні, типи, функції, умови та цикли.

## Урок 1: Прив'язуйте значення за допомогою `let`

Використовуйте `let`, щоб прив'язати значення до імені:

```rust
let language = "Rust";
```

Прив'язки за замовчуванням незмінні. Це не означає, що значення в Rust ніколи не можуть змінюватися; це означає, що саме цій прив'язці не можна присвоїти нове значення. Додавайте `mut` лише тоді, коли прив'язку потрібно переприсвоювати.

```rust run
let mut score = 0;
score = score + 1;
println!("{score}");
```

`const` визначає значення, яке завжди незмінне, вимагає анотації типу та має бути ініціалізоване константним виразом. Тіньове перевизначення (shadowing) відрізняється від зміни значення: новий `let` із тим самим ім'ям створює нову прив'язку і може змінити її тип.

### Запам'ятайте

`let mut` дозволяє переприсвоєння; другий `let` створює нову прив'язку.

## Урок 2: Значення мають типи

Rust — статично типізована мова: компілятор має знати тип кожного значення під час компіляції. Часто він виводить тип зі значення та способу його використання.

Поширені скалярні типи — цілі числа (`i32`, `u32`), числа з рухомою комою (`f64`, `f32`), булеві значення (`bool`) та скалярні значення Unicode (`char`). `char` використовує одинарні лапки, а рядковий літерал — подвійні.

```rust run
let count: u32 = 3;
let price = 4.5; // f64 за замовчуванням
let ready: bool = true;
let icon: char = '✓';
let label = "Start";
println!("{count} {price} {ready} {icon} {label}");
```

Кортежі групують значення, які можуть мати різні типи. Масиви мають фіксовану довжину, і кожен їхній елемент має той самий тип.

```rust run
let item = ("book", 12);
let weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri"];
println!("{} costs {}", item.0, item.1);
println!("{}", weekdays[0]);
```

## Урок 3: Функції та вирази

Функції оголошуються за допомогою `fn`. Параметри повинні мати типи. Тип повернення функції вказується після `->`, коли функція повертає значення.

```rust run
fn double(value: i32) -> i32 {
    value * 2
}

println!("{}", double(21));
```

Останній вираз у блоці повертається, якщо він не має крапки з комою. Додавання крапки з комою перетворює його на інструкцію (statement) і змінює цю поведінку.

```rust run
fn label(is_ready: bool) -> &'static str {
    if is_ready { "Ready" } else { "Waiting" }
}

println!("{}", label(true));
```

Функція, яка повертає рядковий зріз (`&str`), не приймаючи жодного посилання на вхід, мусить явно вказати, як довго повернений текст залишається чинним. Рядкові літерали зберігаються в самій програмі, тож вони чинні впродовж усього виконання: `&'static str`. Про часи життя (lifetimes) ви дізнаєтеся детальніше пізніше; поки що запам'ятайте, що голий `-> &str` без параметрів-посилань не компілюється.

## Урок 4: Розгалуження та повтори

Умова в `if` повинна обчислюватися в `bool`. Оскільки `if` є виразом, його гілки можуть створювати значення того самого типу.

```rust run
let score = 12;
let message = if score >= 10 { "Passed" } else { "Try again" };
println!("{message}");
```

Використовуйте `loop` для повторення, доки ви явно його не зупините, `while` — поки умова залишається істинною, а `for` — щоб відвідати кожне значення в ітераторі чи діапазоні.

```rust run
for number in 1..=3 {
    println!("{number}");
}
```

Діапазон `1..=3` включає і 1, і 3. Діапазон `1..3` виключає 3.

## Перевірте своє розуміння

```quiz
id: "02-q01"
type: multiple-choice
prompt: "Що станеться під час компіляції цього коду? `let points = 1; points = 2;`"
select: single
options:
  - id: a
    text: "Компіляція не вдасться, бо `points` за замовчуванням незмінна."
    correct: true
  - id: b
    text: "Вона вдасться, бо всі прив'язки Rust змінні."
    correct: false
  - id: c
    text: "Автоматично створиться константа."
    correct: false
  - id: d
    text: "Тип `points` зміниться на `mut`."
    correct: false
explanation: "Прив'язки, створені за допомогою `let`, незмінні, якщо не додати `mut`."
lesson_anchor: "урок-1-привязуйте-значення-за-допомогою-let"
source_ids: ["RUST-BOOK-CH03"]
```

```quiz
id: "02-q02"
type: multiple-choice
prompt: "Які оголошення створюють змінну прив'язку?"
select: multiple
options:
  - id: a
    text: "let mut total = 0;"
    correct: true
  - id: b
    text: "let total = 0;"
    correct: false
  - id: c
    text: "const TOTAL: i32 = 0;"
    correct: false
  - id: d
    text: "let mut name = String::from(\"Ada\");"
    correct: true
explanation: "Лише прив'язки, оголошені з `let mut`, можна переприсвоювати. Константи завжди незмінні."
lesson_anchor: "урок-1-привязуйте-значення-за-допомогою-let"
source_ids: ["RUST-BOOK-CH03"]
```

```quiz
id: "02-q03"
type: multiple-choice
prompt: "Які твердження про `const` у Rust правильні?"
select: multiple
options:
  - id: a
    text: "Вона завжди незмінна."
    correct: true
  - id: b
    text: "Її оголошення вимагає анотації типу."
    correct: true
  - id: c
    text: "Її оголошують за допомогою `let mut`."
    correct: false
  - id: d
    text: "Вона може існувати лише всередині функції."
    correct: false
explanation: "Константи використовують `const`, завжди незмінні, потребують типу і можуть оголошуватися в будь-якій області видимості, зокрема глобальній."
lesson_anchor: "урок-1-привязуйте-значення-за-допомогою-let"
source_ids: ["RUST-BOOK-CH03"]
```

```quiz
id: "02-q04"
type: multiple-choice
prompt: "Який код демонструє тіньове перевизначення (shadowing), а не зміну значення?"
select: single
options:
  - id: a
    text: "let value = \"12\"; let value = value.len();"
    correct: true
  - id: b
    text: "let value = 12; value = 13;"
    correct: false
  - id: c
    text: "const value: i32 = 12; value = 13;"
    correct: false
  - id: d
    text: "let value: bool = 12;"
    correct: false
explanation: "Другий `let` створює нову прив'язку — це тіньове перевизначення. Воно може прив'язати навіть значення іншого типу."
lesson_anchor: "урок-1-привязуйте-значення-за-допомогою-let"
source_ids: ["RUST-BOOK-CH03"]
```

```quiz
id: "02-q05"
type: multiple-choice
prompt: "Які твердження про типи Rust правильні?"
select: multiple
options:
  - id: a
    text: "Rust — статично типізована мова."
    correct: true
  - id: b
    text: "Компілятор часто може вивести тип із контексту."
    correct: true
  - id: c
    text: "Кожна змінна завжди повинна мати явно написану анотацію типу."
    correct: false
  - id: d
    text: "Значення не має типу, поки програма не завершиться."
    correct: false
explanation: "Rust має знати типи під час компіляції, але виведення типів часто дає цю інформацію без явної анотації."
lesson_anchor: "урок-2-значення-мають-типи"
source_ids: ["RUST-BOOK-CH03"]
```

```quiz
id: "02-q06"
type: multiple-choice
prompt: "Які літерали мають вказаний тип Rust?"
select: multiple
options:
  - id: a
    text: "`true` може бути `bool`."
    correct: true
  - id: b
    text: "`'✓'` може бути `char`."
    correct: true
  - id: c
    text: "`\"✓\"` — це літерал `char`."
    correct: false
  - id: d
    text: "`3.5` — це цілочисельний літерал."
    correct: false
explanation: "Булеві значення — це `true` або `false`; літерали char використовують одинарні лапки. Подвійні лапки створюють рядковий літерал, а 3.5 — число з рухомою комою."
lesson_anchor: "урок-2-значення-мають-типи"
source_ids: ["RUST-BOOK-CH03"]
```

```quiz
id: "02-q07"
type: multiple-choice
prompt: "Які твердження правильно порівнюють кортежі та масиви?"
select: multiple
options:
  - id: a
    text: "Кортеж може містити значення різних типів."
    correct: true
  - id: b
    text: "Кожен елемент масиву має той самий тип."
    correct: true
  - id: c
    text: "Масив може автоматично зростати щоразу, коли додається елемент."
    correct: false
  - id: d
    text: "Кортеж може містити лише цілі числа."
    correct: false
explanation: "Кортежі можуть поєднувати типи. Масиви Rust мають фіксовану довжину та один тип елементів."
lesson_anchor: "урок-2-значення-мають-типи"
source_ids: ["RUST-BOOK-CH03"]
```

```quiz
id: "02-q08"
type: multiple-choice
prompt: "Яке визначення функції правильно приймає `i32` і повертає `i32`?"
select: single
options:
  - id: a
    text: "fn double(value: i32) -> i32 { value * 2 }"
    correct: true
  - id: b
    text: "fn double(value) -> i32 { value * 2 }"
    correct: false
  - id: c
    text: "fn double(i32 value) { return i32 }"
    correct: false
  - id: d
    text: "function double(value: i32): i32 { value * 2 }"
    correct: false
explanation: "Функції Rust використовують `fn`, типізовані параметри та `->` перед типом повернення."
lesson_anchor: "урок-3-функції-та-вирази"
source_ids: ["RUST-BOOK-CH03"]
```

```quiz
id: "02-q09"
type: multiple-choice
prompt: "У коді `fn answer() -> i32 { 42 }` чому повертається `42`?"
select: single
options:
  - id: a
    text: "Це останній вираз у блоці без крапки з комою."
    correct: true
  - id: b
    text: "Усі числа автоматично повертаються з кожної функції."
    correct: false
  - id: c
    text: "Функція не має типу повернення."
    correct: false
  - id: d
    text: "Щоб повернути вираз, потрібна крапка з комою."
    correct: false
explanation: "Значенням блоку є його останній вираз без крапки з комою. Тут це значення відповідає типу повернення `i32`."
lesson_anchor: "урок-3-функції-та-вирази"
source_ids: ["RUST-BOOK-CH03"]
```

```quiz
id: "02-q10"
type: multiple-choice
prompt: "Які твердження про вираз `if` у Rust правильні?"
select: multiple
options:
  - id: a
    text: "Його умова повинна обчислюватися в `bool`."
    correct: true
  - id: b
    text: "Його гілки можуть створювати значення."
    correct: true
  - id: c
    text: "Число, наприклад `1`, автоматично вважається істиною."
    correct: false
  - id: d
    text: "Дві гілки можуть вільно повертати непов'язані типи."
    correct: false
explanation: "Rust вимагає булевої умови. Коли `if` використовують як вираз, його гілки повинні створювати сумісні типи."
lesson_anchor: "урок-4-розгалуження-та-повтори"
source_ids: ["RUST-BOOK-CH03"]
```

```quiz
id: "02-q11"
type: multiple-choice
prompt: "Які значення виведе цей код? `for number in 1..=3 { println!(\"{number}\"); }`"
select: single
options:
  - id: a
    text: "1, 2 і 3"
    correct: true
  - id: b
    text: "Лише 1 і 2"
    correct: false
  - id: c
    text: "0, 1, 2 і 3"
    correct: false
  - id: d
    text: "Лише 3"
    correct: false
explanation: "`..=` створює включний діапазон, тож кінцеве значення 3 входить у нього."
lesson_anchor: "урок-4-розгалуження-та-повтори"
source_ids: ["RUST-BOOK-CH03"]
```

```quiz
id: "02-q12"
type: multiple-choice
prompt: "Який цикл відповідає описаному завданню?"
select: multiple
options:
  - id: a
    text: "Використовуйте `for`, щоб відвідати кожне значення в колекції чи діапазоні."
    correct: true
  - id: b
    text: "Використовуйте `while`, коли повторення має тривати, поки булева умова істинна."
    correct: true
  - id: c
    text: "Використовуйте `loop` лише тоді, коли Rust має виконати код рівно один раз."
    correct: false
  - id: d
    text: "Використовуйте `if`, щоб повторювати блок автоматично."
    correct: false
explanation: "`for` підходить для перебору значень, `while` повторює, поки виконується умова, а `loop` повторює, доки його явно не зупинять."
lesson_anchor: "урок-4-розгалуження-та-повтори"
source_ids: ["RUST-BOOK-CH03"]
```

## Що ви можете робити зараз

- Свідомо прив'язувати та оновлювати значення.
- Розпізнавати поширені типи Rust і складені значення.
- Написати невелику функцію та використовувати `if` і `for`.

## Джерела

- [Мова програмування Rust — Загальні концепції програмування](https://doc.rust-lang.org/stable/book/ch03-00-common-programming-concepts.html)
