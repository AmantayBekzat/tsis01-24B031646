---
id: 2
date: 2026-12-02
tool: Bolt.new
model: not exposed (UI mode Standard)
stage: implementation
---
## Prompt summary
I asked Bolt to generate the first static trilingual portfolio from my sanitized profile and course data.

## Exact prompt

Implement Iteration 1 now from the plan and the exact public content below. This is a new original personal website, not Smart Campus or StockCheck. Keep the name Bekzat Amantay, third-year Information Systems at KBTU, machine learning as current study/future interest. University System is a TEAM course project; its public README confirms only a Java console application and UML use-case/class diagrams. Do not claim sole authorship, professional ML experience, awards, dates, proficiency percentages or unverified app features. Do not publish academic marks, GPA, credit totals, student ID, private contacts or documents.

Create a polished, finished light portfolio using semantic HTML, plain CSS and vanilla JS. Root deployable files: index.html, styles.css, content.js, app.js, optionally an original favicon.svg. Keep translations/data separate from UI behaviour and CSS. No React, UI packages, remote fonts/images, database, login, API, analytics or fake form submission. An existing Vite dev tool may be used solely for Bolt preview; the public files must run directly from InfinityFree htdocs without Node. Do not publish or connect services.

Visual direction: very light blue-gray background, crisp white surfaces, deep navy text, restrained blue accents, generous whitespace, strong readable typography (system body fonts, optional Georgia headings). A calm original editorial portfolio with a spacious hero, real learning focus, education, a searchable course list, interests and one substantial project panel. Vary section composition rather than repeating eight identical cards. Use an original monogram/CSS illustration if useful; no invented progress chart, counters, awards or stock portrait. Body text at least16px. Respect reduced motion.

Single-page blocks must have EXACT data-section values and matching anchor IDs: intro, education, subjects, activities, projects, plans, contact, privacy. Complete kk/ru/en versions of ALL essential content, controls, result/no-result feedback and metadata. Use data-testid=lang-kk/lang-ru/lang-en on visible native language buttons; default kk. Keep one language-control group visible even at375px. If using a mobile menu, data-testid=menu, aria-expanded/controls, Escape closes it, links close it. Provide a skip link, clear heading hierarchy, focus states and labels. Update html lang, title, description, labels and the full content when language changes; preserve current anchor context. Guard localStorage access and validate the saved language.

Use the21 unique subject entries below exactly: codes/names only. Provide local literal case-insensitive search by code or selected-language name, a clearly labeled clear button, localized count/no-results feedback and safe textContent rendering. Do not treat queries as regex or HTML. Support long translated names without horizontal page scrolling at375px. Contact links only to the supplied GitHub profile. The privacy text should accurately describe selected public profile information and optional local language preference; do not make claims about the hosting provider's cookies.

Add a small meaningful Node-based check runner for translation-key coverage, known subject search, empty/no-result and injection-like literal queries, and invalid-language fallback. Keep browser-independent helpers importable for actual tests. Run available checks and report actual outcomes; do not claim real browser, owner translation review, teacher supervision or testing by another person. Those are separate later activities. Do not fabricate tests. Keep the reply concise, with actual file names and commands.

PUBLIC CONTENT BASELINE:
{
  "name": {
    "ru": "Бекзат Амантай",
    "kk": "Бекзат Амантай",
    "en": "Bekzat Amantay"
  },
  "formFullName": "Amantay Bekzat",
  "education": {
    "university": "KBTU",
    "major": {
      "ru": "Информационные системы",
      "kk": "Ақпараттық жүйелер",
      "en": "Information Systems"
    },
    "year": 3,
    "school": {
      "ru": "Гимназия №140 имени Мукагали Макатаева, Алматы",
      "kk": "Мұқағали Мақатаев атындағы №140 гимназия, Алматы",
      "en": "Gymnasium No. 140 named after Mukagali Makatayev, Almaty"
    }
  },
  "about": {
    "ru": "Я учусь на третьем курсе КБТУ по специальности «Информационные системы». Сейчас изучаю машинное обучение и рассматриваю его как будущее профессиональное направление. Мне интересно, как программирование, математика и данные помогают решать практические задачи.",
    "kk": "Мен ҚБТУ-да «Ақпараттық жүйелер» мамандығы бойынша үшінші курста оқимын. Қазір машиналық оқытуды үйреніп жүрмін және осы бағытта кәсіби дамуды ойластырып жүрмін. Программалау, математика мен деректердің практикалық мәселелерді шешуге қалай көмектесетіні маған қызық.",
    "en": "I am a third-year Information Systems student at KBTU. I am currently learning machine learning and considering it as a future career direction. I am interested in how programming, mathematics and data can help solve practical problems."
  },
  "skills": [
    "Python",
    "SQL",
    "C++",
    "Java"
  ],
  "subjects": [
    {
      "code": "LAN1196",
      "name": {
        "ru": "Иностранный язык: английский, базовый A2",
        "kk": "Шет тілі: ағылшын тілі, базалық A2",
        "en": "Foreign Language: English, Basic A2"
      },
      "category": "languages"
    },
    {
      "code": "INFT1101",
      "name": {
        "ru": "Информационно-коммуникационные технологии",
        "kk": "Ақпараттық-коммуникациялық технологиялар",
        "en": "Information and Communication Technologies"
      },
      "category": "systems"
    },
    {
      "code": "HUM1101",
      "name": {
        "ru": "История Казахстана",
        "kk": "Қазақстан тарихы",
        "en": "History of Kazakhstan"
      },
      "category": "general"
    },
    {
      "code": "MAT1245",
      "name": {
        "ru": "Исчисление I",
        "kk": "Математикалық талдау I",
        "en": "Calculus I"
      },
      "category": "math"
    },
    {
      "code": "MATH1203",
      "name": {
        "ru": "Линейная алгебра для инженеров",
        "kk": "Инженерлерге арналған сызықтық алгебра",
        "en": "Linear Algebra for Engineers"
      },
      "category": "math"
    },
    {
      "code": "CSCI1103",
      "name": {
        "ru": "Принципы программирования I",
        "kk": "Программалау принциптері I",
        "en": "Programming Principles I"
      },
      "category": "programming"
    },
    {
      "code": "CSCI1102",
      "name": {
        "ru": "Дискретные структуры",
        "kk": "Дискретті құрылымдар",
        "en": "Discrete Structures"
      },
      "category": "math"
    },
    {
      "code": "MAT1246",
      "name": {
        "ru": "Исчисление II",
        "kk": "Математикалық талдау II",
        "en": "Calculus II"
      },
      "category": "math"
    },
    {
      "code": "HUM1141",
      "name": {
        "ru": "Модуль социально-политических знаний: политология, социология, культурология, психология",
        "kk": "Әлеуметтік-саяси білім модулі: саясаттану, әлеуметтану, мәдениеттану, психология",
        "en": "Social and Political Studies: Political Science, Sociology, Cultural Studies and Psychology"
      },
      "category": "general"
    },
    {
      "code": "CSCI1204",
      "name": {
        "ru": "Принципы программирования II",
        "kk": "Программалау принциптері II",
        "en": "Programming Principles II"
      },
      "category": "programming"
    },
    {
      "code": "CSCI2105",
      "name": {
        "ru": "Алгоритмы и структуры данных",
        "kk": "Алгоритмдер мен деректер құрылымдары",
        "en": "Algorithms and Data Structures"
      },
      "category": "programming"
    },
    {
      "code": "CSCI3115",
      "name": {
        "ru": "Архитектура компьютерных систем",
        "kk": "Компьютерлік жүйелер архитектурасы",
        "en": "Computer Systems Architecture"
      },
      "category": "systems"
    },
    {
      "code": "CSCI2104",
      "name": {
        "ru": "Базы данных",
        "kk": "Деректер базасы",
        "en": "Databases"
      },
      "category": "programming"
    },
    {
      "code": "LAN1119",
      "name": {
        "ru": "Русский язык",
        "kk": "Орыс тілі",
        "en": "Russian Language"
      },
      "category": "languages"
    },
    {
      "code": "STAT2201",
      "name": {
        "ru": "Статистика",
        "kk": "Статистика",
        "en": "Statistics"
      },
      "category": "math"
    },
    {
      "code": "PHE108",
      "name": {
        "ru": "Физическая культура",
        "kk": "Дене шынықтыру",
        "en": "Physical Education"
      },
      "category": "general"
    },
    {
      "code": "INFT2205",
      "name": {
        "ru": "Web-разработка",
        "kk": "Веб-әзірлеу",
        "en": "Web Development"
      },
      "category": "programming"
    },
    {
      "code": "INFT2102",
      "name": {
        "ru": "ИТ-инфраструктура и компьютерные сети",
        "kk": "АТ-инфрақұрылымы және компьютерлік желілер",
        "en": "IT Infrastructure and Computer Networks"
      },
      "category": "systems"
    },
    {
      "code": "CSCI1403",
      "name": {
        "ru": "Игровой дизайн I",
        "kk": "Ойын дизайны I",
        "en": "Game Design I"
      },
      "category": "programming"
    },
    {
      "code": "CSCI2106",
      "name": {
        "ru": "Объектно-ориентированное программирование и дизайн",
        "kk": "Объектіге бағытталған программалау және жобалау",
        "en": "Object-Oriented Programming and Design"
      },
      "category": "programming"
    },
    {
      "code": "LAN1176",
      "name": {
        "ru": "Профессиональный казахский язык C2",
        "kk": "Кәсіби қазақ тілі C2",
        "en": "Professional Kazakh Language C2"
      },
      "category": "languages"
    }
  ],
  "projects": [
    {
      "title": "University System",
      "technology": [
        "Java"
      ],
      "context": {
        "ru": "Командный учебный проект по ООП: Java-консольное приложение, UML-диаграммы вариантов использования и классов.",
        "kk": "Объектіге бағытталған программалау бойынша топтық оқу жобасы: Java консольдік қосымшасы, UML қолдану нұсқалары мен кластар диаграммалары.",
        "en": "A team OOP course project: a Java console application with UML use-case and class diagrams."
      },
      "url": "https://github.com/AmantayBekzat/OOP-Project",
      "featureClaims": "Public README inspected on 2026-12-02; console application and use-case/class diagrams confirmed. Portfolio must identify it as a team project; do not name other people or invent the owner contribution."
    }
  ],
  "interests": {
    "ru": [
      "Спорт",
      "Музыка",
      "Учусь играть на гитаре",
      "Чтение",
      "Прогулки с друзьями"
    ],
    "kk": [
      "Спорт",
      "Музыка",
      "Гитарада ойнауды үйрену",
      "Кітап оқу",
      "Достармен серуендеу"
    ],
    "en": [
      "Sport",
      "Music",
      "Learning guitar",
      "Reading",
      "Walking with friends"
    ]
  },
  "future": {
    "ru": "Хочу развиваться в машинном обучении: укреплять знания математики и программирования и постепенно переходить к практическим задачам с данными.",
    "kk": "Машиналық оқыту бағытында дамығым келеді: математика мен программалау білімімді нығайтып, деректермен практикалық жұмыс істеуге біртіндеп көшуді жоспарлаймын.",
    "en": "I want to grow in machine learning by strengthening my mathematics and programming foundations and gradually taking on practical work with data."
  },
  "github": "https://github.com/AmantayBekzat",
  "awards": [],
  "photo": null,
  "contentPolicy": {
    "publishGrades": false,
    "publishAcademicTotals": false,
    "inventAwards": false,
    "inventProjectFeatures": false,
    "publishContact": "GitHub only",
    "publicUserConsent": "User supplied these public profile facts and requested course names/codes only."
  }
}

## Complete response

I'll start Iteration 1: check the current project state, then build the static portfolio files.

Iteration 1 is built. Root-deployable files: `index.html`, `styles.css`, `content.js`, `app.js`, `app-core.js`, `favicon.svg` (plus `checks/run-checks.mjs`). Nothing was published and no services were connected.

**What was built**

- One page with the eight exact blocks (`data-section` and matching IDs: intro, education, subjects, activities, projects, plans, contact, privacy), semantic landmarks, skip link, focus states, and a mobile menu (`data-testid=menu`, Escape/link close, `aria-expanded`).
- Trilingual kk/ru/en throughout, including buttons, search feedback, counts and metadata. Language buttons carry `data-testid=lang-kk/lang-ru/lang-en`, default kk, visible at 375px; the page language, title and description follow the choice, and a guarded localStorage preference is reused only when valid.
- All 21 subjects rendered with literal case-insensitive search by code or selected-language name, a labeled clear button, localized count/no-result messages, and `textContent`-only rendering. Long names wrap, so no horizontal scroll at 375px.
- Content strictly matches the baseline: team-project wording for University System, Java console app plus UML diagrams only, GitHub-only contact, no grades, awards, photo or invented claims.
- Light blue-gray/white/navy editorial design, system body fonts with Georgia headings, body text 16px+, varied section compositions, reduced-motion respected.

**Checks actually run**

`node checks/run-checks.mjs` — 43 passed, 0 failed (translation-key parity, all subject data, known searches, empty/no-result, `.*` / `<script>` literal-query safety, invalid-language fallback, count formats). No real browser testing, owner translation review, or testing by another person has happened — those remain separate later steps.

One fix during checking: a stray empty translation key made two coverage checks fail; removing it brought the suite fully green.

## Output used
I kept the actual first export, including its static files and reported Node check runner, as the baseline.

## Problems found
Bolt reports correcting an empty translation key during its checks. The preview still said No preview available. I do not treat its reported 43 checks as a browser pass or as independent execution.

## Changes made
The first output was frozen/exported before source repairs. Preview setup and separate automated checks followed.

## Verification sources
My evidence includes the actual Bolt chat, first-build reply screenshot, first export and later independent automated checks.
