---
id: "04"
slug: modelling-data-and-handling-failure
title: "Моделювання даних та обробка помилок"
description: "Використовуйте структури, переліки, зіставлення зі зразком, колекції, Option та Result."
estimated_minutes: 60
prerequisites: ["03"]
source_ids: ["RUST-BOOK-CH05", "RUST-BOOK-CH06", "RUST-BOOK-CH08", "RUST-BOOK-CH09", "RUST-BOOK-ADV-TYPES"]
quiz:
  required_score: 100
  question_count: 16
  passing_rule: exact-match
---

# Моделювання даних та обробка помилок

## Мета

Наприкінці цього модуля ви зможете моделювати пов'язані дані та явно представляти очікувану відсутність або помилку.

## Урок 1: Структури описують одну осмислену річ

Структура `struct` групує іменовані пов'язані поля. Вона корисна, коли значення описують одну річ.

```rust run
struct Note {
    title: String,
    done: bool,
}

let note = Note {
    title: String::from("Learn Rust"),
    done: false,
};
println!("{} (done: {})", note.title, note.done);
```

Щоб прочитати поле, використовуйте синтаксис з крапкою: `note.title`. Щоб змінити поле, весь екземпляр структури має бути прив'язаний з `mut`. Блок `impl` може визначати методи для структури. Метод починається з `self`, `&self` або `&mut self`.

## Урок 2: Переліки описують альтернативи

Перелік `enum` перелічує можливі варіанти одного типу. Значення є одним варіантом, і варіант може зберігати дані.

```rust run
enum SaveState {
    Idle,
    Saving,
    Failed(String),
}

let state = SaveState::Failed(String::from("disk full"));

match state {
    SaveState::Idle => println!("idle"),
    SaveState::Saving => println!("saving"),
    SaveState::Failed(reason) => println!("failed: {reason}"),
}
```

`match` обробляє значення за зразком і має покривати кожен можливий варіант. Використовуйте `if let`, коли вам потрібен лише один випадок.

## Урок 3: Колекції зберігають багато значень

`Vec<T>` — це зростаючий список, що містить елементи одного типу. `HashMap<K, V>` пов'язує значення з унікальним ключем. `String` — це власний, зростаючий текст у UTF-8. Rust не дозволяє індексувати String за допомогою `text[0]`, оскільки позиція байта не обов'язково є повним символом.

```rust run
let mut names: Vec<String> = Vec::new();
names.push(String::from("Ada"));
println!("{names:?}");
```

## Урок 4: Відсутність і виправна помилка — це значення

`Option<T>` — це або `Some(value)`, або `None`. Використовуйте його, коли значення може законно бути відсутнім. `Result<T, E>` — це або `Ok(value)`, або `Err(error)`; використовуйте його, коли операція може завершитися помилкою, а викликач має відреагувати.

```rust run
fn find_name(found: bool) -> Option<&'static str> {
    if found { Some("Ada") } else { None }
}

fn parse_count(text: &str) -> Result<u32, std::num::ParseIntError> {
    text.parse::<u32>()
}

println!("{:?}", find_name(true));
println!("{:?}", parse_count("42"));
println!("{:?}", parse_count("forty-two"));
```

Використовуйте `match`, щоб обробити обидва результати. Оператор `?` повертає помилку раніше з функції, яка має сумісний тип повернення Result. Уникайте `unwrap` для звичайного введення користувача, оскільки він панікує на None або Err.

## Урок 5: Newtype дає простому значенню власний тип

**Newtype** — це кортежна структура з одним полем. Вона обгортає наявний тип і дає йому окрему ідентичність. `UserId(u32)` і `ProductId(u32)` обидва містять `u32`, але це різні типи, тому компілятор не дасть їх переплутати.

```rust run
struct UserId(u32);
struct ProductId(u32);

fn show_user(id: UserId) {
    println!("user #{}", id.0);
}

fn main() {
    let user = UserId(7);
    let product = ProductId(7);

    show_user(user);
    // show_user(product); // error: expected `UserId`, found `ProductId`
    println!("product #{}", product.0);
}
```

Створюйте значення, викликаючи ім'я структури як функцію, а обгорнуте значення читайте через `.0`. Newtype відрізняється від псевдоніма типу, як-от `type UserId = u32;`, який лише дає друге ім'я тому самому типу й не запобігає плутанині. Rust Book називає типовим застосуванням цього патерну запобігання плутанині значень і позначення одиниць виміру, наприклад метрів і міліметрів.

## Перевірте своє розуміння

```quiz
id: "04-q01"
type: multiple-choice
prompt: "Що структура моделює найкраще?"
select: single
options:
  - id: a
    text: "Один об'єкт з кількома іменованими пов'язаними полями"
    correct: true
  - id: b
    text: "Лише повторюваний цикл"
    correct: false
  - id: c
    text: "Версію компілятора"
    correct: false
explanation: "Структура об'єднує пов'язані іменовані значення, такі як заголовок нотатки та статус виконання."
lesson_anchor: "урок-1-структури-описують-одну-осмислену-річ"
source_ids: ["RUST-BOOK-CH05"]
```

```quiz
id: "04-q02"
type: multiple-choice
prompt: "Які твердження про екземпляр структури правильні?"
select: multiple
options:
  - id: a
    text: "Його поля задаються під час створення екземпляра."
    correct: true
  - id: b
    text: "Поле можна прочитати за допомогою синтаксису з крапкою."
    correct: true
  - id: c
    text: "Він не може містити String."
    correct: false
  - id: d
    text: "Його поля завжди змінні."
    correct: false
explanation: "Літерали структур надають свої поля, а синтаксис з крапкою їх читає. Для зміни потрібна змінна прив'язка."
lesson_anchor: "урок-1-структури-описують-одну-осмислену-річ"
source_ids: ["RUST-BOOK-CH05"]
```

```quiz
id: "04-q03"
type: multiple-choice
prompt: "Який приймач методу позичає структуру, не дозволяючи зміни?"
select: single
options:
  - id: a
    text: "&self"
    correct: true
  - id: b
    text: "&mut self"
    correct: false
  - id: c
    text: "тільки self"
    correct: false
  - id: d
    text: "static self"
    correct: false
explanation: "&self — це незмінне посилання на екземпляр. &mut self дозволяє зміни, а self забирає володіння."
lesson_anchor: "урок-1-структури-описують-одну-осмислену-річ"
source_ids: ["RUST-BOOK-CH05"]
```

```quiz
id: "04-q04"
type: multiple-choice
prompt: "Що представляє значення переліку?"
select: single
options:
  - id: a
    text: "Один іменований варіант з його визначених альтернатив"
    correct: true
  - id: b
    text: "Усі варіанти одночасно"
    correct: false
  - id: c
    text: "Лише числові дані"
    correct: false
  - id: d
    text: "Змінне посилання за замовчуванням"
    correct: false
explanation: "Перелік моделює альтернативи. Кожне значення — це один варіант, і варіанти можуть містити дані."
lesson_anchor: "урок-2-переліки-описують-альтернативи"
source_ids: ["RUST-BOOK-CH06"]
```

```quiz
id: "04-q05"
type: multiple-choice
prompt: "Які твердження про match правильні?"
select: multiple
options:
  - id: a
    text: "Він може обирати поведінку залежно від варіанта переліку."
    correct: true
  - id: b
    text: "Він має покривати всі можливі випадки."
    correct: true
  - id: c
    text: "Він дійсний лише для цілих чисел."
    correct: false
  - id: d
    text: "Він завжди робить значення змінним."
    correct: false
explanation: "match — це вичерпне зіставлення зі зразком. Він особливо корисний для переліків, але не обмежений цілими числами."
lesson_anchor: "урок-2-переліки-описують-альтернативи"
source_ids: ["RUST-BOOK-CH06"]
```

```quiz
id: "04-q06"
type: multiple-choice
prompt: "Коли if let найкорисніший?"
select: single
options:
  - id: a
    text: "Коли важливий один зразок, а інші випадки не потребують дій"
    correct: true
  - id: b
    text: "Коли кожен варіант переліку має мати окрему поведінку"
    correct: false
  - id: c
    text: "Коли визначаємо поле структури"
    correct: false
  - id: d
    text: "Коли створюємо вектор"
    correct: false
explanation: "if let лаконічний, коли вас цікавить один зразок; match кращий, коли всі випадки потребують обробки."
lesson_anchor: "урок-2-переліки-описують-альтернативи"
source_ids: ["RUST-BOOK-CH06"]
```

```quiz
id: "04-q07"
type: multiple-choice
prompt: "Які описи колекцій правильні?"
select: multiple
options:
  - id: a
    text: "Vec<T> — це зростаючий список елементів одного типу."
    correct: true
  - id: b
    text: "HashMap<K, V> пов'язує значення з ключами."
    correct: true
  - id: c
    text: "Масив зростає автоматично, як Vec."
    correct: false
  - id: d
    text: "HashMap не може містити значень."
    correct: false
explanation: "Вектори можуть зростати і мають один тип елементів; хеш-таблиці зберігають зв'язки ключ-значення."
lesson_anchor: "урок-3-колекції-зберігають-багато-значень"
source_ids: ["RUST-BOOK-CH08"]
```

```quiz
id: "04-q08"
type: multiple-choice
prompt: "Чому text[0] — некоректна індексація String у Rust?"
select: single
options:
  - id: a
    text: "Позиція байта не обов'язково є повним символом Unicode."
    correct: true
  - id: b
    text: "Рядки ніколи не містять тексту."
    correct: false
  - id: c
    text: "Індексувати можна лише значення HashMap."
    correct: false
  - id: d
    text: "Значення String завжди порожні."
    correct: false
explanation: "Значення String у Rust — це UTF-8. Індексація одним цілим числом могла б розірвати символ, тому вона не дозволена."
lesson_anchor: "урок-3-колекції-зберігають-багато-значень"
source_ids: ["RUST-BOOK-CH08"]
```

```quiz
id: "04-q09"
type: multiple-choice
prompt: "Які варіанти Option представляють його два можливі стани?"
select: multiple
options:
  - id: a
    text: "Some(value)"
    correct: true
  - id: b
    text: "None"
    correct: true
  - id: c
    text: "Ok(value)"
    correct: false
  - id: d
    text: "Failed(error)"
    correct: false
explanation: "Option представляє наявність через Some або відсутність через None. Ok і Err належать Result."
lesson_anchor: "урок-4-відсутність-і-виправна-помилка-це-значення"
source_ids: ["RUST-BOOK-CH06"]
```

```quiz
id: "04-q10"
type: multiple-choice
prompt: "Які варіанти Result представляють його два можливі стани?"
select: multiple
options:
  - id: a
    text: "Ok(value)"
    correct: true
  - id: b
    text: "Err(error)"
    correct: true
  - id: c
    text: "Some(value)"
    correct: false
  - id: d
    text: "None"
    correct: false
explanation: "Result представляє успішне значення через Ok або виправну помилку через Err."
lesson_anchor: "урок-4-відсутність-і-виправна-помилка-це-значення"
source_ids: ["RUST-BOOK-CH09"]
```

```quiz
id: "04-q11"
type: multiple-choice
prompt: "Яка ситуація добре підходить для Option<T>?"
select: single
options:
  - id: a
    text: "Пошук може законно не знайти жодної нотатки."
    correct: true
  - id: b
    text: "Функція завжди має повертати успішне ціле число."
    correct: false
  - id: c
    text: "Компілятор має ігнорувати кожну синтаксичну помилку."
    correct: false
  - id: d
    text: "Вектор має містити елементи різних типів."
    correct: false
explanation: "Option виражає очікуване, можливо відсутнє значення, наприклад невдалий пошук."
lesson_anchor: "урок-4-відсутність-і-виправна-помилка-це-значення"
source_ids: ["RUST-BOOK-CH06"]
```

```quiz
id: "04-q12"
type: multiple-choice
prompt: "Що робить оператор ? у функції, яка повертає сумісний Result?"
select: single
options:
  - id: a
    text: "Він повертає помилку раніше, коли викликаний Result дорівнює Err."
    correct: true
  - id: b
    text: "Він автоматично ігнорує кожну помилку."
    correct: false
  - id: c
    text: "Він перетворює всі значення на String."
    correct: false
  - id: d
    text: "Він робить посилання змінним."
    correct: false
explanation: "Оператор ? розгортає значення Ok і поширює сумісні значення Err, повертаючись раніше."
lesson_anchor: "урок-4-відсутність-і-виправна-помилка-це-значення"
source_ids: ["RUST-BOOK-CH09"]
```

```quiz
id: "04-q13"
type: multiple-choice
prompt: "Чому звичайні потоки введення користувача мають уникати unwrap?"
select: single
options:
  - id: a
    text: "unwrap панікує, якщо отримує None або Err."
    correct: true
  - id: b
    text: "unwrap завжди створює HashMap."
    correct: false
  - id: c
    text: "unwrap обов'язковий для використання структури."
    correct: false
  - id: d
    text: "unwrap безпечно показує помилки користувачеві."
    correct: false
explanation: "unwrap зручний для прикладів або гарантованих випадків, але панікує на відсутньому значенні або помилці."
lesson_anchor: "урок-4-відсутність-і-виправна-помилка-це-значення"
source_ids: ["RUST-BOOK-CH09"]
```

```quiz
id: "04-q14"
type: multiple-choice
prompt: "Які варіанти чітко моделюють застосунок для нотаток?"
select: multiple
options:
  - id: a
    text: "Структура Note для заголовка нотатки та статусу виконання"
    correct: true
  - id: b
    text: "Option<Note> для пошуку, який може нічого не знайти"
    correct: true
  - id: c
    text: "Голе ціле число для кожного можливого стану завантаження"
    correct: false
  - id: d
    text: "unwrap для кожної операції з файлами та введенням користувача"
    correct: false
explanation: "Структури моделюють пов'язані дані нотаток, а Option моделює відсутній результат пошуку. Явні стани через enum або Result зрозуміліші за довільні цілі числа чи паніки."
lesson_anchor: "урок-4-відсутність-і-виправна-помилка-це-значення"
source_ids: ["RUST-BOOK-CH05", "RUST-BOOK-CH06", "RUST-BOOK-CH09"]
```

```quiz
id: "04-q15"
type: multiple-choice
prompt: "Що створює `struct UserId(u32);`?"
select: single
options:
  - id: a
    text: "Псевдонім типу, який компілятор вважає цілком таким самим, як `u32`"
    correct: false
  - id: b
    text: "Новий enum з одним варіантом"
    correct: false
  - id: c
    text: "Newtype: окремий тип, що обгортає один `u32`"
    correct: true
  - id: d
    text: "Трейт з одним методом"
    correct: false
explanation: "Кортежна структура з одним полем обгортає наявний тип у новий, окремий тип. Псевдонім `type UserId = u32;` не був би окремим типом."
lesson_anchor: "урок-5-newtype-дає-простому-значенню-власний-тип"
source_ids: ["RUST-BOOK-ADV-TYPES"]
```

```quiz
id: "04-q16"
type: multiple-choice
prompt: "Навіщо використовувати окремі newtype `UserId(u32)` і `ProductId(u32)` замість простого `u32` для обох?"
select: single
options:
  - id: a
    text: "Компілятор відхиляє передачу `ProductId` туди, де очікується `UserId`."
    correct: true
  - id: b
    text: "Rust не може зберігати `u32` безпосередньо в параметрі функції."
    correct: false
  - id: c
    text: "Newtype можуть містити від'ємні числа, а `u32` ні."
    correct: false
  - id: d
    text: "Два прості значення `u32` ніколи не можна порівняти."
    correct: false
explanation: "Кожен newtype — окремий тип, тож їх переплутати — помилка під час компіляції. Прості значення `u32` непомітно були б взаємозамінними."
lesson_anchor: "урок-5-newtype-дає-простому-значенню-власний-тип"
source_ids: ["RUST-BOOK-ADV-TYPES"]
```

## Що ви можете робити зараз

- Обирати структури для пов'язаних полів і переліки для альтернатив.
- Використовувати Vec і HashMap для колекцій з різними призначеннями.
- Представляти відсутність через Option і виправну помилку через Result.
- Обгорнути просте значення в newtype, щоб різні види значень не можна було переплутати.

## Джерела

- [Мова програмування Rust — Структури](https://doc.rust-lang.org/stable/book/ch05-00-structs.html)
- [Мова програмування Rust — Переліки та зіставлення зі зразком](https://doc.rust-lang.org/stable/book/ch06-00-enums.html)
- [Мова програмування Rust — Поширені колекції](https://doc.rust-lang.org/stable/book/ch08-00-common-collections.html)
- [Мова програмування Rust — Обробка помилок](https://doc.rust-lang.org/stable/book/ch09-00-error-handling.html)
- [Мова програмування Rust — Просунуті типи](https://doc.rust-lang.org/stable/book/ch20-03-advanced-types.html)
