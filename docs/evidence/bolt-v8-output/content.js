/* Public content and translations only — no markup, styles or behaviour.
   Loaded as a classic script (window.PORTFOLIO_CONTENT) so it works when
   uploaded directly to static hosting without a bundler. */

(function () {
  'use strict';

  var LANGS = ['kk', 'ru', 'en'];

  var UI = {
    kk: {
      skip: 'Негізгі мазмұнға өту',
      nav: {
        intro: 'Кіріспе',
        education: 'Білім',
        subjects: 'Пәндер',
        activities: 'Қызығушылықтар',
        projects: 'Жобалар',
        plans: 'Жоспарлар',
        contact: 'Байланыс',
        privacy: 'Құпиялық'
      },
      menu: {
        open: 'Мәзірді ашу',
        close: 'Мәзірді жабу',
        label: 'Негізгі навигация'
      },
      langGroupLabel: 'Тілді таңдау',
      intro: {
        greeting: 'Сәлеметсіз бе, мен',
        role: 'Ақпараттық жүйелер студенті',
        cta: { projects: 'Жобаны көру', contact: 'Байланыс' },
        skillsLabel: 'Технологиялар',
        learning: 'Қазір машиналық оқытуды үйреніп жүрмін.'
      },
      education: {
        heading: 'Білім',
        university: 'ҚБТУ (KBTU)',
        year: '3-курс',
        schoolHeading: 'Мектеп'
      },
      subjects: {
        heading: 'Пәндер',
        intro: 'Оқыған пәндердің кодтары мен атаулары (бағалар мен баллдар жарияланбайды).',
        searchLabel: 'Пән бойынша іздеу',
        searchPlaceholder: 'Код немесе атау',
        clear: 'Тазалау',
        clearLabel: 'Іздеу сұрауын тазалау',
        count: { one: '{n} пән табылды', other: '{n} пән табылды' },
        noResults: 'Ештеңе табылмады. Басқа сұрау енгізіңіз.',
        listLabel: 'Пән тізімі'
      },
      activities: {
        heading: 'Қызығушылықтар',
        intro: 'Сабақтан тыс уақытта не істеймін.'
      },
      projects: {
        heading: 'Жобалар',
        team: 'Топтық жоба',
        techLabel: 'Технология',
        link: 'Репозиторийді көру (GitHub)'
      },
      plans: {
        heading: 'Жоспарлар',
        intro: 'Бұл — болашаққа арналған жоспарлар, әлі аяқталған жұмыстар емес.'
      },
      contact: {
        heading: 'Байланыс',
        intro: 'Университеттік жобалар немесе машиналық оқытуды үйрену туралы сөйлесуге әрқашан қуаныштымын.',
        emailLabel: 'Электрондық пошта',
        githubLabel: 'GitHub профилі'
      },
      privacy: {
        heading: 'Құпиялық',
        body: 'Бұл парақта тек ашық профиль ақпараты көрсетілген: оқу орны, мамандық, курс, оқыған пәндердің кодтары мен атаулары, оқу жобасы, қызығушылықтар, GitHub сілтемесі және иесі жариялауға келісім берген электрондық пошта. Бағалар, GPA, кредит саны, студенттік нөмір, өзге жеке байланыс деректері, фотосуреттер мен жетістіктер жарияланбайды. «Тіл таңдау» батырмасы таңдалған тілді тек сіздің құрылғыңызда (localStorage) сақтай алады; парақ басқа деректерді жинамайды.',
        githubNote: 'GitHub сайтына өту кезінде сол платформаның өз ережелері қолданылады.'
      },
      footer: 'Жеке парақ. Соңғы жаңарту: 2026 жылдың желтоқсаны.',
      title: 'Бекзат Амантай — жеке парақ',
      description: 'Бекзат Амантайдың жеке парағы: Ақпараттық жүйелер мамандығы, оқу пәндері, жобалар мен байланыс.'
    },
    ru: {
      skip: 'Перейти к основному содержанию',
      nav: {
        intro: 'Вступление',
        education: 'Образование',
        subjects: 'Предметы',
        activities: 'Интересы',
        projects: 'Проекты',
        plans: 'Планы',
        contact: 'Контакт',
        privacy: 'Приватность'
      },
      menu: {
        open: 'Открыть меню',
        close: 'Закрыть меню',
        label: 'Основная навигация'
      },
      langGroupLabel: 'Выбор языка',
      intro: {
        greeting: 'Здравствуйте, я',
        role: 'Студент информационных систем',
        cta: { projects: 'Посмотреть проект', contact: 'Связаться' },
        skillsLabel: 'Технологии',
        learning: 'Сейчас изучаю машинное обучение.'
      },
      education: {
        heading: 'Образование',
        university: 'КБТУ (KBTU)',
        year: '3-й курс',
        schoolHeading: 'Школа'
      },
      subjects: {
        heading: 'Предметы',
        intro: 'Коды и названия пройденных предметов (оценки и баллы не публикуются).',
        searchLabel: 'Поиск по предметам',
        searchPlaceholder: 'Код или название',
        clear: 'Очистить',
        clearLabel: 'Очистить поисковый запрос',
        count: { one: 'Найден {n} предмет', other: 'Найдено предметов: {n}' },
        noResults: 'Ничего не найдено. Введите другой запрос.',
        listLabel: 'Список предметов'
      },
      activities: {
        heading: 'Интересы',
        intro: 'Чем я занимаюсь вне учёбы.'
      },
      projects: {
        heading: 'Проекты',
        team: 'Командный проект',
        techLabel: 'Технология',
        link: 'Открыть репозиторий (GitHub)'
      },
      plans: {
        heading: 'Планы',
        intro: 'Это планы на будущее, а не уже выполненная работа.'
      },
      contact: {
        heading: 'Контакт',
        intro: 'Всегда рад обсудить университетские проекты и изучение машинного обучения.',
        emailLabel: 'Электронная почта',
        githubLabel: 'Профиль на GitHub'
      },
      privacy: {
        heading: 'Приватность',
        body: 'На этой странице приведены только сведения из открытого профиля: учебное заведение, специальность, курс, коды и названия предметов, учебный проект, интересы, ссылка на GitHub и адрес электронной почты, публикацию которого подтвердил владелец. Оценки, GPA, кредиты, номер студента, прочие личные контакты, фотография и награды не публикуются. Кнопка выбора языка может сохранить выбранный язык только в вашем устройстве (localStorage); страница не собирает другие данные.',
        githubNote: 'При переходе на GitHub действуют правила самой этой платформы.'
      },
      footer: 'Личная страница. Последнее обновление: декабрь 2026 года.',
      title: 'Бекзат Амантай — личная страница',
      description: 'Личная страница Бекзата Амантая: информационные системы, учебные предметы, проект и контакт.'
    },
    en: {
      skip: 'Skip to main content',
      nav: {
        intro: 'Intro',
        education: 'Education',
        subjects: 'Subjects',
        activities: 'Activities',
        projects: 'Projects',
        plans: 'Plans',
        contact: 'Contact',
        privacy: 'Privacy'
      },
      menu: {
        open: 'Open menu',
        close: 'Close menu',
        label: 'Main navigation'
      },
      langGroupLabel: 'Language selection',
      intro: {
        greeting: 'Hello, I am',
        role: 'Information Systems student',
        cta: { projects: 'View project', contact: 'Get in touch' },
        skillsLabel: 'Technologies',
        learning: 'Currently learning machine learning.'
      },
      education: {
        heading: 'Education',
        university: 'KBTU',
        year: 'Third year',
        schoolHeading: 'School'
      },
      subjects: {
        heading: 'Subjects',
        intro: 'Codes and names of the courses I have taken (no grades or scores are published).',
        searchLabel: 'Search subjects',
        searchPlaceholder: 'Code or name',
        clear: 'Clear',
        clearLabel: 'Clear the search query',
        count: { one: '{n} subject found', other: '{n} subjects found' },
        noResults: 'Nothing found. Try a different query.',
        listLabel: 'Subject list'
      },
      activities: {
        heading: 'Activities',
        intro: 'What I do outside my studies.'
      },
      projects: {
        heading: 'Projects',
        team: 'Team project',
        techLabel: 'Technology',
        link: 'Open repository (GitHub)'
      },
      plans: {
        heading: 'Plans',
        intro: 'These are plans for the future, not completed work.'
      },
      contact: {
        heading: 'Contact',
        intro: 'I am glad to discuss university projects and learning machine learning.',
        emailLabel: 'Email',
        githubLabel: 'GitHub profile'
      },
      privacy: {
        heading: 'Privacy',
        body: 'This page shows only public profile information: my university, major, year of study, course codes and names, a study project, interests, a GitHub link, and an email address the owner has approved for publication. No grades, GPA, credit totals, student ID, other private contacts, photo or awards are published. The language buttons may store the chosen language only on your device (localStorage); the page collects no other data.',
        githubNote: 'When you follow the GitHub link, that platform\u2019s own terms apply.'
      },
      footer: 'Personal page. Last updated: December 2026.',
      title: 'Bekzat Amantay — personal page',
      description: 'Personal page of Bekzat Amantay: Information Systems, courses, a project and contact.'
    }
  };

  var PROFILE = {
    name: {
      kk: 'Бекзат Амантай',
      ru: 'Бекзат Амантай',
      en: 'Bekzat Amantay'
    },
    formFullName: 'Amantay Bekzat',
    education: {
      university: 'KBTU',
      major: {
        kk: 'Ақпараттық жүйелер',
        ru: 'Информационные системы',
        en: 'Information Systems'
      },
      year: 3,
      school: {
        kk: 'Мұқағали Мақатаев атындағы №140 гимназия, Алматы',
        ru: 'Гимназия №140 имени Мукагали Макатаева, Алматы',
        en: 'Gymnasium No. 140 named after Mukagali Makatayev, Almaty'
      }
    },
    about: {
      kk: 'Мен ҚБТУ-да «Ақпараттық жүйелер» мамандығы бойынша үшінші курста оқимын. Қазір машиналық оқытуды үйреніп жүрмін және осы бағытта кәсіби дамуды ойластырып жүрмін. Оқу бағдарламасы бойынша статистика, сызықтық алгебра, алгоритмдер мен деректер құрылымдары, деректер базасы, объектіге бағытталған программалау және веб-әзірлеуді оқыдым. Оқуға дейін Алматы қаласындағы Мұқағали Мақатаев атындағы №140 гимназияда білім алдым.',
      ru: 'Я учусь на третьем курсе КБТУ по специальности «Информационные системы». Сейчас изучаю машинное обучение и рассматриваю его как будущее профессиональное направление. В рамках учебной программы я изучил статистику, линейную алгебру, алгоритмы и структуры данных, базы данных, объектно-ориентированное программирование и веб-разработку. До университета учился в гимназии №140 имени Мукагали Макатаева в Алматы.',
      en: 'I am a third-year Information Systems student at KBTU. I am currently learning machine learning and considering it as a future career direction. My coursework has included statistics, linear algebra, algorithms and data structures, databases, object-oriented programming and web development. Before university I studied at Gymnasium No. 140 named after Mukagali Makatayev in Almaty.'
    },
    skills: ['Python', 'SQL', 'C++', 'Java'],
    subjects: [
      { code: 'LAN1196', name: { kk: 'Шет тілі: ағылшын тілі, базалық A2', ru: 'Иностранный язык: английский, базовый A2', en: 'Foreign Language: English, Basic A2' }, category: 'languages' },
      { code: 'INFT1101', name: { kk: 'Ақпараттық-коммуникациялық технологиялар', ru: 'Информационно-коммуникационные технологии', en: 'Information and Communication Technologies' }, category: 'systems' },
      { code: 'HUM1101', name: { kk: 'Қазақстан тарихы', ru: 'История Казахстана', en: 'History of Kazakhstan' }, category: 'general' },
      { code: 'MAT1245', name: { kk: 'Математикалық талдау I', ru: 'Исчисление I', en: 'Calculus I' }, category: 'math' },
      { code: 'MATH1203', name: { kk: 'Инженерлерге арналған сызықтық алгебра', ru: 'Линейная алгебра для инженеров', en: 'Linear Algebra for Engineers' }, category: 'math' },
      { code: 'CSCI1103', name: { kk: 'Программалау принциптері I', ru: 'Принципы программирования I', en: 'Programming Principles I' }, category: 'programming' },
      { code: 'CSCI1102', name: { kk: 'Дискретті құрылымдар', ru: 'Дискретные структуры', en: 'Discrete Structures' }, category: 'math' },
      { code: 'MAT1246', name: { kk: 'Математикалық талдау II', ru: 'Исчисление II', en: 'Calculus II' }, category: 'math' },
      { code: 'HUM1141', name: { kk: 'Әлеуметтік-саяси білім модулі: саясаттану, әлеуметтану, мәдениеттану, психология', ru: 'Модуль социально-политических знаний: политология, социология, культурология, психология', en: 'Social and Political Studies: Political Science, Sociology, Cultural Studies and Psychology' }, category: 'general' },
      { code: 'CSCI1204', name: { kk: 'Программалау принциптері II', ru: 'Принципы программирования II', en: 'Programming Principles II' }, category: 'programming' },
      { code: 'CSCI2105', name: { kk: 'Алгоритмдер мен деректер құрылымдары', ru: 'Алгоритмы и структуры данных', en: 'Algorithms and Data Structures' }, category: 'programming' },
      { code: 'CSCI3115', name: { kk: 'Компьютерлік жүйелер архитектурасы', ru: 'Архитектура компьютерных систем', en: 'Computer Systems Architecture' }, category: 'systems' },
      { code: 'CSCI2104', name: { kk: 'Деректер базасы', ru: 'Базы данных', en: 'Databases' }, category: 'programming' },
      { code: 'LAN1119', name: { kk: 'Орыс тілі', ru: 'Русский язык', en: 'Russian Language' }, category: 'languages' },
      { code: 'STAT2201', name: { kk: 'Статистика', ru: 'Статистика', en: 'Statistics' }, category: 'math' },
      { code: 'PHE108', name: { kk: 'Дене шынықтыру', ru: 'Физическая культура', en: 'Physical Education' }, category: 'general' },
      { code: 'INFT2205', name: { kk: 'Веб-әзірлеу', ru: 'Web-разработка', en: 'Web Development' }, category: 'programming' },
      { code: 'INFT2102', name: { kk: 'АТ-инфрақұрылымы және компьютерлік желілер', ru: 'ИТ-инфраструктура и компьютерные сети', en: 'IT Infrastructure and Computer Networks' }, category: 'systems' },
      { code: 'CSCI1403', name: { kk: 'Ойын дизайны I', ru: 'Игровой дизайн I', en: 'Game Design I' }, category: 'programming' },
      { code: 'CSCI2106', name: { kk: 'Объектіге бағытталған программалау және жобалау', ru: 'Объектно-ориентированное программирование и дизайн', en: 'Object-Oriented Programming and Design' }, category: 'programming' },
      { code: 'LAN1176', name: { kk: 'Кәсіби қазақ тілі C2', ru: 'Профессиональный казахский язык C2', en: 'Professional Kazakh Language C2' }, category: 'languages' }
    ],
    project: {
      title: 'University System',
      technology: ['Java'],
      context: {
        kk: 'Объектіге бағытталған программалау бойынша топтық оқу жобасы: Java консольдік қосымшасы, UML қолдану нұсқалары мен кластар диаграммалары.',
        ru: 'Командный учебный проект по ООП: Java-консольное приложение, UML-диаграммы вариантов использования и классов.',
        en: 'A team OOP course project: a Java console application with UML use-case and class diagrams.'
      },
      artifacts: {
        heading: {
          kk: 'Репозиторийден расталған',
          ru: 'Подтверждено в репозитории',
          en: 'Confirmed in the repository'
        },
        consoleApp: {
          kk: 'Java консольдік қосымша — терминалде жұмыс істейтін бағдарлама, графикалық интерфейссіз.',
          ru: 'Java-консольное приложение — программа, работающая в терминале, без графического интерфейса.',
          en: 'Java console application — a program that runs in the terminal, without a graphical interface.'
        },
        useCase: {
          kk: 'UML қолдану нұсқалары диаграммасы — жүйенің пайдаланушы сценарийлерін көрсететін схема.',
          ru: 'UML-диаграмма вариантов использования — схема, показывающая сценарии работы пользователя с системой.',
          en: 'UML use-case diagram — a diagram showing the ways a user interacts with the system.'
        },
        classDiagram: {
          kk: 'UML кластар диаграммасы — жүйенің кластары мен олардың байланыстарын көрсететін схема.',
          ru: 'UML-диаграмма классов — схема, показывающая классы системы и связи между ними.',
          en: 'UML class diagram — a diagram showing the system\u2019s classes and how they relate.'
        }
      },
      url: 'https://github.com/AmantayBekzat/OOP-Project'
    },
    interests: {
      kk: ['Спорт', 'Музыка', 'Гитарада ойнауды үйрену', 'Кітап оқу', 'Достармен серуендеу'],
      ru: ['Спорт', 'Музыка', 'Учусь играть на гитаре', 'Чтение', 'Прогулки с друзьями'],
      en: ['Sport', 'Music', 'Learning guitar', 'Reading', 'Walking with friends']
    },
    future: {
      kk: 'Машиналық оқыту бағытында дамығым келеді: математика мен программалау білімімді нығайтып, деректермен практикалық жұмыс істеуге біртіндеп көшуді жоспарлаймын.',
      ru: 'Хочу развиваться в машинном обучении: укреплять знания математики и программирования и постепенно переходить к практическим задачам с данными.',
      en: 'I want to grow in machine learning by strengthening my mathematics and programming foundations and gradually taking on practical work with data.'
    },
    learningPlan: [
      {
        kk: 'Математика мен программалау негіздерін нығайту',
        ru: 'Укрепить основы математики и программирования',
        en: 'Strengthen my mathematics and programming foundations'
      },
      {
        kk: 'Деректермен шағын практикалық есептер шығарып көру',
        ru: 'Практиковаться на небольших задачах с данными',
        en: 'Practise with small data problems'
      },
      {
        kk: 'Болашақ оқу жобаларын құжаттау',
        ru: 'Документировать будущие учебные проекты',
        en: 'Document my future learning projects'
      }
    ],
    github: 'https://github.com/AmantayBekzat',
    email: 'amantaybekzat07@gmail.com'
  };

  window.PORTFOLIO_CONTENT = {
    langs: LANGS,
    defaultLang: 'kk',
    ui: UI,
    profile: PROFILE
  };
})();
