---
id: "12"
slug: tests-builds-and-release-basics
title: "Основи тестів, збірок і релізів"
description: "Запускайте автоматизовані тести, збирайте релізні артефакти та готуйте застосунок Tauri до розповсюдження."
estimated_minutes: 35
prerequisites: ["11"]
source_ids: ["RUST-BOOK-CH11", "CARGO-TEST", "TAURI-DISTRIBUTION", "TAURI-SIGNING"]
quiz:
  required_score: 100
  question_count: 12
  passing_rule: exact-match
---

# Основи тестів, збірок і релізів

## Мета

Наприкінці цього модуля ви зможете пояснити, як тести Rust допомагають запобігати регресіям, як Tauri збирає пакунки застосунку та чому підпис важливий перед розповсюдженням.

## Урок 1: Тести Rust допомагають ловити регресії до релізу

Rust має вбудований запускач тестів. Ви можете писати модульні тести в тому самому модулі, що й тестований код, і запускати їх за допомогою `cargo test`.

```rust run
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn it_works() {
        assert_eq!(2 + 2, 4);
    }
}
```

Це робить проєкт безпечнішим у міру його зростання. Автоматизовані тести особливо корисні перед переходом від локальної розробки до випуску релізної збірки.

### Запам'ятайте

Запуск тестів — частина здорового робочого процесу Rust: він дає швидкий цикл зворотного зв'язку перед пакуванням застосунку.

## Урок 2: Команди збірки Tauri генерують дистрибутивні артефакти застосунку

Tauri містить інструменти збірки для настільного застосунку, і команда `build` може створювати запаковані артефакти, потрібні для розповсюдження.

```bash
cargo tauri build
```

Документація також описує розділення кроків збірки та пакування, якщо це потрібно:

```bash
cargo tauri build --no-bundle
cargo tauri bundle --bundles app,dmg
```

Це означає, що застосунок можна спершу зібрати, а потім платформоспецифічний крок пакування створить інсталятори або пакунки застосунку для цільової платформи.

### Запам'ятайте

Процес збірки відділений від процесу остаточного пакування, що дає вам більше контролю над інсталяторами та релізними форматами.

## Урок 3: Розповсюдження вимагає платформоспецифічного пакування та підпису

Більшість платформ вимагають підпису, перш ніж застосунок можна розповсюджувати. Підпис коду допомагає підтвердити ідентичність застосунку та підвищує довіру користувачів.

```json
{
  "version": "1.2.3"
}
```

Tauri рекомендує керувати версією застосунку в конфігурації `tauri.conf.json`. Для macOS можуть вимагатися підпис і нотаризація; Windows і Linux також мають власні вимоги до пакування та підпису.

### Запам'ятайте

Розповсюдження настільного застосунку — це не лише збірка бінарного файлу, а й платформоспецифічні вимоги до пакування та підпису.

## Перевірте своє розуміння

```quiz
id: "12-q01"
type: multiple-choice
prompt: "Яка команда запускає тести Rust для проєкту Cargo?"
select: single
options:
  - id: a
    text: "cargo test"
    correct: true
  - id: b
    text: "cargo bundle"
    correct: false
  - id: c
    text: "cargo build --test-only"
    correct: false
  - id: d
    text: "tauri test"
    correct: false
explanation: "Стандартний робочий процес Cargo використовує cargo test для запуску модульних та інтеграційних тестів у проєкті Rust."
lesson_anchor: "урок-1-тести-rust-допомагають-ловити-регресії-до-релізу"
source_ids: ["CARGO-TEST", "RUST-BOOK-CH11"]
```

```quiz
id: "12-q02"
type: multiple-choice
prompt: "Чому автоматизовані тести важливі перед релізом?"
select: single
options:
  - id: a
    text: "Вони допомагають ловити регресії та підтвердити, що застосунок і далі поводиться як очікується, перед пакуванням."
    correct: true
  - id: b
    text: "Вони дозволяють застосунку пропускати крок збірки."
    correct: false
  - id: c
    text: "Вони замінюють потребу в підписі коду."
    correct: false
  - id: d
    text: "Вони автоматично завантажують бінарні файли до магазинів застосунків."
    correct: false
explanation: "Тестування дає вам мережу безпеки, перш ніж код буде запаковано та розповсюджено."
lesson_anchor: "урок-1-тести-rust-допомагають-ловити-регресії-до-релізу"
source_ids: ["RUST-BOOK-CH11"]
```

```quiz
id: "12-q03"
type: multiple-choice
prompt: "Яка команда є звичайною командою збірки настільного застосунку Tauri?"
select: single
options:
  - id: a
    text: "cargo tauri build"
    correct: true
  - id: b
    text: "cargo run --release"
    correct: false
  - id: c
    text: "cargo test --build"
    correct: false
  - id: d
    text: "npm build-app"
    correct: false
explanation: "Tauri надає власну команду збірки для створення запакованих артефактів настільного застосунку."
lesson_anchor: "урок-2-команди-збірки-tauri-генерують-дистрибутивні-артефакти-застосунку"
source_ids: ["TAURI-DISTRIBUTION"]
```

```quiz
id: "12-q04"
type: multiple-choice
prompt: "Що робить опція `--no-bundle` у процесі збірки?"
select: single
options:
  - id: a
    text: "Збирає застосунок без створення остаточного платформоспецифічного інсталятора чи пакунка."
    correct: true
  - id: b
    text: "Запускає застосунок у режимі розробки."
    correct: false
  - id: c
    text: "Вимикає компілятор Rust."
    correct: false
  - id: d
    text: "Видаляє всі тести з проєкту."
    correct: false
explanation: "Документація Tauri описує розділення кроку збірки та кроку пакування, щоб застосунок можна було запакувати в конкретному форматі пізніше."
lesson_anchor: "урок-2-команди-збірки-tauri-генерують-дистрибутивні-артефакти-застосунку"
source_ids: ["TAURI-DISTRIBUTION"]
```

```quiz
id: "12-q05"
type: multiple-choice
prompt: "Яке твердження про версіонування в Tauri правильне?"
select: single
options:
  - id: a
    text: "Рекомендоване місце для керування версією застосунку — tauri.conf.json > version."
    correct: true
  - id: b
    text: "Версія застосунку завжди має бути жорстко задана в CSS."
    correct: false
  - id: c
    text: "Версіонування обробляють лише макроси Rust."
    correct: false
  - id: d
    text: "Версію ігнорують під час розповсюдження."
    correct: false
explanation: "Документація рекомендує поле version у tauri.conf.json як основне місце для налаштування версії застосунку."
lesson_anchor: "урок-3-розповсюдження-вимагає-платформоспецифічного-пакування-та-підпису"
source_ids: ["TAURI-DISTRIBUTION"]
```

```quiz
id: "12-q06"
type: multiple-choice
prompt: "Чому для настільних застосунків використовують підпис коду?"
select: single
options:
  - id: a
    text: "Він підтверджує ідентичність постачальника застосунку та підвищує довіру до остаточного бінарного файлу чи інсталятора."
    correct: true
  - id: b
    text: "Він автоматично пише тести."
    correct: false
  - id: c
    text: "Він замінює потребу в Cargo.toml."
    correct: false
  - id: d
    text: "Він ховає застосунок від ОС."
    correct: false
explanation: "Підпис — це крок безпеки та довіри, що застосовується до виконуваних файлів і пакунків, особливо для розповсюдження."
lesson_anchor: "урок-3-розповсюдження-вимагає-платформоспецифічного-пакування-та-підпису"
source_ids: ["TAURI-SIGNING"]
```

```quiz
id: "12-q07"
type: multiple-choice
prompt: "Яке твердження про вимоги платформ істинне?"
select: single
options:
  - id: a
    text: "Більшість платформ вимагають певного кроку підпису чи пакування, перш ніж користувачі зможуть запускати застосунок."
    correct: true
  - id: b
    text: "Усі платформи дозволяють непідписані бінарні файли без обмежень."
    correct: false
  - id: c
    text: "Підпис вимагає лише Linux."
    correct: false
  - id: d
    text: "Пакування відбувається лише у фронтенді TypeScript."
    correct: false
explanation: "Документація Tauri описує платформоспецифічні вимоги до розповсюдження та підпису, які залежать від ОС."
lesson_anchor: "урок-3-розповсюдження-вимагає-платформоспецифічного-пакування-та-підпису"
source_ids: ["TAURI-DISTRIBUTION", "TAURI-SIGNING"]
```

```quiz
id: "12-q08"
type: multiple-choice
prompt: "Яку вимогу до релізу macOS явно описано в документації Tauri?"
select: single
options:
  - id: a
    text: "Підпис і нотаризація можуть вимагатися, особливо поза App Store."
    correct: true
  - id: b
    text: "Застосункам macOS ніколи не потрібен сертифікат."
    correct: false
  - id: c
    text: "Нотаризація стосується лише тестів Rust."
    correct: false
  - id: d
    text: "Застосунки macOS пакуються лише як HTML-файли."
    correct: false
explanation: "Документація з розповсюдження зазначає, що застосункам macOS часто потрібен підпис, а під час розповсюдження поза App Store — і нотаризація."
lesson_anchor: "урок-3-розповсюдження-вимагає-платформоспецифічного-пакування-та-підпису"
source_ids: ["TAURI-SIGNING"]
```

```quiz
id: "12-q09"
type: multiple-choice
prompt: "Які формати Linux згадуються в документації з розповсюдження?"
select: multiple
options:
  - id: a
    text: "AppImage"
    correct: true
  - id: b
    text: "Пакунок Debian"
    correct: true
  - id: c
    text: "RPM"
    correct: true
  - id: d
    text: "Пакунок XAML"
    correct: false
explanation: "Документація перелічує кілька форматів розповсюдження для Linux, як-от AppImage, Debian, RPM і пакування на основі AUR."
lesson_anchor: "урок-3-розповсюдження-вимагає-платформоспецифічного-пакування-та-підпису"
source_ids: ["TAURI-DISTRIBUTION"]
```

```quiz
id: "12-q10"
type: multiple-choice
prompt: "Яка головна перевага розділення кроків збірки та пакування?"
select: single
options:
  - id: a
    text: "Застосунок може спершу створити бінарний файл, а потім обрати правильний інсталятор чи формат пакунка для цільової платформи."
    correct: true
  - id: b
    text: "Це прибирає потребу в компіляторі Rust."
    correct: false
  - id: c
    text: "Це компілює фронтенд у браузері."
    correct: false
  - id: d
    text: "Це автоматично видаляє тестові файли."
    correct: false
explanation: "Різні платформи та релізні канали потребують різних результатів пакування, тому кроки збірки та пакування навмисно розділені."
lesson_anchor: "урок-2-команди-збірки-tauri-генерують-дистрибутивні-артефакти-застосунку"
source_ids: ["TAURI-DISTRIBUTION"]
```

```quiz
id: "12-q11"
type: multiple-choice
prompt: "Яка частина застосунку Tauri є природним місцем для зберігання версії застосунку?"
select: single
options:
  - id: a
    text: "tauri.conf.json"
    correct: true
  - id: b
    text: "HTML-заголовок браузера"
    correct: false
  - id: c
    text: "Лише README"
    correct: false
  - id: d
    text: "Назви тестів Rust"
    correct: false
explanation: "Tauri описує файл конфігурації як рекомендоване місце для зберігання версії застосунку для розповсюдження."
lesson_anchor: "урок-3-розповсюдження-вимагає-платформоспецифічного-пакування-та-підпису"
source_ids: ["TAURI-DISTRIBUTION"]
```

```quiz
id: "12-q12"
type: multiple-choice
prompt: "Який робочий процес найкраще відповідає плану настільного застосунку, готового до релізу?"
select: single
options:
  - id: a
    text: "Запустити тести, зібрати застосунок, запакувати дистрибутив і підписати його відповідно до правил платформи."
    correct: true
  - id: b
    text: "Пропустити тести, скопіювати вихідні файли в ZIP і завантажити їх у браузер."
    correct: false
  - id: c
    text: "Пакувати застосунок лише після того, як користувач вручну встановить компілятор."
    correct: false
  - id: d
    text: "Використати лише команду збірки фронтенду та ігнорувати вимоги ОС."
    correct: false
explanation: "Професійний процес релізу включає перевірку, збірку результату, пакування та відповідність правилам розповсюдження кожної платформи."
lesson_anchor: "урок-1-тести-rust-допомагають-ловити-регресії-до-релізу"
source_ids: ["RUST-BOOK-CH11", "TAURI-DISTRIBUTION", "TAURI-SIGNING"]
```

## Що ви можете робити зараз

- Запускати тести Rust перед випуском застосунку Tauri.
- Використовувати команду збірки Tauri для підготовки дистрибутивних артефактів.
- Розуміти, що підпис і пакування — це платформоспецифічні кроки релізу.

## Джерела

- [Мова програмування Rust — Автоматизовані тести](https://doc.rust-lang.org/stable/book/ch11-00-testing.html)
- [Книга Cargo — `cargo test`](https://doc.rust-lang.org/cargo/commands/cargo-test.html)
- [Tauri v2 — Розповсюдження](https://v2.tauri.app/distribute/)
- [Tauri v2 — Підпис коду](https://v2.tauri.app/distribute/sign/)
