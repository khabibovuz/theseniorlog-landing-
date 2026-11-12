import type { LangCode, LocaleDictionary } from './types';

export const SUPPORTED_LANGS: { code: LangCode; label: string; nativeName: string }[] = [
  { code: 'ru', label: 'RU', nativeName: 'Русский' },
  { code: 'uz', label: 'UZ', nativeName: "O'zbek" },
  { code: 'en', label: 'EN', nativeName: 'English' },
];

export const translations: Record<LangCode, LocaleDictionary> = {
  ru: {
    meta: {
      title: 'The Senior Log (TSL) — Передовая разработка ПО, ботов и веб-систем',
      description:
        'The Senior Log (TSL) — технологическая студия полного цикла: веб-платформы, Telegram/Discord боты, мобильные и десктопные приложения, браузерные расширения и API.',
      ogTitle: 'The Senior Log (TSL) — Трансформируйте бизнес с передовым ПО',
      ogDescription:
        'Создаём масштабируемые веб, мобильные и десктопные продукты, автоматизацию и API-интеграции под задачи вашего бизнеса.',
    },
    nav: {
      home: 'Главная',
      services: 'Услуги',
      pricing: 'Тарифы',
      about: 'О нас',
      contact: 'Контакты',
      requestQuote: 'Оставить заявку',
      solutionsLink: 'Цифровые решения',
      networkLink: 'Экосистема',
      faqLink: 'Вопросы и ответы',
    },
    hero: {
      customersCount: '450+',
      customersLabel: 'Довольных клиентов',
      titleLine1Start: 'Ускорьте ',
      titleLine1Gradient: 'Ваш бизнес',
      titleLine2: 'С передовой разработкой',
      titleLine3Start: 'Программного ',
      titleLine3Gradient: 'Обеспечения',
      subtitle:
        'От веб-платформ и мобильных приложений до сложных API-интеграций и интеллектуальных ботов — мы создаём надёжные решения на современном стеке для устойчивого роста вашего бизнеса.',
      ctaSecondary: 'Наши услуги',
      ctaPrimary: 'Бесплатная консультация',
      trustedIntro:
        'Внедряем передовые цифровые технологии для компаний из разных отраслей, ускоряя процессы и масштабируя прибыль.',
    },
    solutions: {
      titleStart: 'Откройте наши ',
      titleGradient: 'Цифровые решения',
      subtitle:
        'Продукты The Senior Log созданы для повышения эффективности, автоматизации рутины и быстрого запуска цифровых сервисов.',
      modalClose: 'Закрыть',
      modalCta: 'Запросить демо',
      modalFeaturesTitle: 'Ключевые возможности',
      items: [
        {
          id: 'tsl-bot-core',
          name: 'TSL Bot Core',
          tagline: 'Автоматизация продаж и поддержки 24/7',
          description:
            'Интеллектуальная платформа для запуска Telegram, WhatsApp и Discord ботов с приёмом платежей, CRM-интеграцией и мгновенной аналитикой.',
          highlights: [
            'Готовые сценарии продаж, бронирования и техподдержки',
            'Прямая интеграция с Click, Payme, Stripe и внутренними ERP',
            'Панель управления и статистика конверсий в реальном времени',
          ],
          accent: 'blue',
          badgeText: 'Автоматизация',
        },
        {
          id: 'tsl-commerce',
          name: 'TSL Commerce',
          tagline: 'Масштабируемая коммерция и POS-экосистема',
          description:
            'Единая система для управления заказами, складом, витринами Mini App и корпоративными расчётами с высокой скоростью отклика.',
          highlights: [
            'Синхронизация веб-витрины, Telegram Mini App и кассовых модулей',
            'Автоматическая генерация договоров, счетов и уведомлений',
            'Гибкая ролевая модель доступа для сотрудников и филиалов',
          ],
          accent: 'green',
          badgeText: 'Коммерция',
        },
        {
          id: 'tsl-core',
          name: 'TSL Cloud Core',
          tagline: 'Надёжная серверная архитектура и API-шлюз',
          description:
            'Высоконагруженный бэкенд-конструктор и оркестратор сервисов для объединения веб, мобильных и десктопных приложений в единый контур.',
          highlights: [
            'Отказоустойчивая микросервисная архитектура с 99.9% аптаймом',
            'Защищённые REST/GraphQL/WebSocket потоки в реальном времени',
            'Мониторинг нагрузки, автоматическое резервное копирование и логи',
          ],
          accent: 'cyan',
          badgeText: 'Инфраструктура',
        },
      ],
    },
    performance: {
      titleGradient: 'Наши показатели',
      titleEnd: 'в цифрах',
      stats: [
        {
          value: 98,
          suffix: '%',
          description:
            'Индекс удержания клиентов благодаря строгому контролю качества, прозрачным срокам и индивидуальной архитектуре.',
          label: 'Удовлетворённость клиентов',
        },
        {
          value: 500,
          suffix: '+',
          description:
            'Реализованных цифровых модулей, интеграций и продуктов, приносящих измеримый рост выручки.',
          label: 'Влияние на бизнес',
        },
        {
          value: 40,
          suffix: '%',
          description:
            'Среднее сокращение операционных издержек и ручных задач после внедрения наших решений.',
          label: 'Эффективность процессов',
        },
      ],
    },
    services: {
      titleStart: 'Экспертные услуги: ',
      titleGradient: 'Создано для вашего успеха',
      subtitle:
        'В The Senior Log мы охватываем весь цикл разработки — от проектирования интерфейсов до продакшн-инфраструктуры и долгосрочной поддержки.',
      ctaButton: 'Рассчитать проект',
      items: [
        {
          id: 'bot',
          formKey: 'bot',
          title: 'Разработка ботов',
          description:
            'Создаём кастомных Telegram, WhatsApp и Discord ботов с Mini Apps, платежами и полной автоматизацией бизнес-процессов.',
          stack: 'Node.js, Python, Aiogram, Telegram Mini Apps',
        },
        {
          id: 'webapp',
          formKey: 'webapp',
          title: 'Веб-приложения',
          description:
            'Быстрые и масштабируемые веб-платформы, SaaS-кабинеты и корпоративные порталы на React, Next.js и TailwindCSS.',
          stack: 'React, Next.js, TypeScript, TailwindCSS',
        },
        {
          id: 'desktop',
          formKey: 'desktop',
          title: 'Десктоп-приложения',
          description:
            'Надёжные программы для Windows и macOS на базе Electron, .NET и React для POS-терминалов, складов и офисов.',
          stack: 'Electron, .NET, React, Auto-Update OTA',
        },
        {
          id: 'mobile',
          formKey: 'mobile',
          title: 'Мобильные приложения',
          description:
            'Нативные и кроссплатформенные iOS и Android приложения с плавным UX, push-уведомлениями и оффлайн-режимом.',
          stack: 'React Native, Expo, Kotlin, Swift',
        },
        {
          id: 'extension',
          formKey: 'extension',
          title: 'Расширения браузера',
          description:
            'Разработка расширений для Google Chrome и Microsoft Edge для парсинга, CRM-интеграций и автоматизации работы в сети.',
          stack: 'Chrome Manifest V3, Edge Add-ons, WebExtensions',
        },
        {
          id: 'api',
          formKey: 'api',
          title: 'Разработка API и интеграции',
          description:
            'Проектируем безопасные и быстрые API на Node.js и Python с REST, GraphQL и WebSockets для связки любых систем.',
          stack: 'Node.js, FastAPI, PostgreSQL, Redis, WebSockets',
        },
      ],
    },
    pricing: {
      titleStart: 'Гибкие ',
      titleGradient: 'Тарифы под любые задачи',
      subtitle:
        'Выберите оптимальный формат сотрудничества: выделенная команда разработки по подписке или индивидуальный проектный подход.',
      planName: 'Месячный тариф',
      spotsBadge: '• Доступно 5 мест',
      planDescription:
        'Идеально для компаний с постоянными задачами развития: выделенные senior-инженеры, быстрые релизы и приоритетная поддержка.',
      price: '$3000',
      period: '/в месяц',
      subscribeBtn: 'Подключить тариф',
      bookCallBtn: 'Записаться на звонок',
      features: [
        'Проактивная поддержка и мониторинг',
        'Приоритетный доступ к команде',
        'Ежемесячные стратегические сессии',
        'Гарантия оперативного исправления багов',
        'Гибкое распределение задач по спринтам',
        'Прозрачный трекинг производительности',
      ],
    },
    testimonials: {
      titleStart: 'Что говорят ',
      titleGradient: 'Наши клиенты',
      subtitle:
        'Отзывы руководителей и технических директоров, которые доверили The Senior Log автоматизацию и создание своих продуктов.',
      loadMore: 'Показать ещё',
      showLess: 'Свернуть',
      items: [
        {
          name: 'Азиза Каримова',
          role: 'CEO, FinFlow Pay',
          quote:
            'Мобильное приложение, которое разработала команда TSL, полностью преобразило клиентский опыт. Быстрое, понятное и стабильное с первого релиза.',
          initials: 'АК',
          avatarBg: 'from-blue-500 to-indigo-600',
        },
        {
          name: 'Тимур Алимов',
          role: 'Руководитель маркетинга, RetailHub',
          quote:
            'Внимание к деталям и чёткая коммуникация на каждом этапе сделали весь процесс разработки предсказуемым и комфортным.',
          initials: 'ТА',
          avatarBg: 'from-emerald-500 to-teal-600',
        },
        {
          name: 'Мадина Рахимова',
          role: 'Основатель, BotBoost Logistics',
          quote:
            'The Senior Log стал ключевым технологическим партнёром. Кастомные Telegram-боты сократили ручную обработку заявок более чем вдвое.',
          initials: 'МР',
          avatarBg: 'from-violet-500 to-purple-600',
        },
        {
          name: 'Дмитрий Соколов',
          role: 'Senior Developer, Nexus Digital',
          quote:
            'API-интеграция была реализована безупречно. Глубокое понимание высоконагруженных систем позволило объединить наши базы без единого сбоя.',
          initials: 'ДС',
          avatarBg: 'from-sky-500 to-blue-600',
        },
        {
          name: 'Сардор Усманов',
          role: 'CTO, Tech Innovators',
          quote:
            'Экспертиза команды в веб-разработке превзошла ожидания. Архитектура, дизайн и скорость загрузки сайта идеально попали в цели нашего бизнеса.',
          initials: 'СУ',
          avatarBg: 'from-indigo-500 to-blue-700',
          featured: true,
        },
        {
          name: 'Андрей Волков',
          role: 'IT-директор, SoftWave Solutions',
          quote:
            'Десктопное приложение для наших филиалов стало настоящим прорывом — мгновенная синхронизация, автообновления и минимум вопросов у персонала.',
          initials: 'АВ',
          avatarBg: 'from-cyan-500 to-sky-600',
        },
        {
          name: 'Джамшид Назаров',
          role: 'CTO, DataStream Systems',
          quote:
            'Автоматизация через ботов и веб-кабинет заметно ускорила нашу операционную команду. Продуктивность выросла уже в первый месяц.',
          initials: 'ДН',
          avatarBg: 'from-amber-500 to-orange-600',
        },
        {
          name: 'Елена Морозова',
          role: 'Product Manager, Future Solutions',
          quote:
            'От первой консультации до продакшна всё прошло гладко. Команда глубоко погрузилась в нишу и предложила решения, о которых мы даже не думали.',
          initials: 'ЕМ',
          avatarBg: 'from-rose-500 to-pink-600',
        },
        {
          name: 'Рустам Хасанов',
          role: 'Операционный директор, FlowTech',
          quote:
            'Инновационный подход к проектированию интерфейсов и бэкенда помог нам запустить продукт в рекордные сроки без потери качества.',
          initials: 'РХ',
          avatarBg: 'from-slate-600 to-slate-800',
        },
      ],
    },
    contact: {
      titleStart: 'Свяжитесь с ',
      titleBrand: 'The Senior Log',
      titleEnd: ' – Ваш путь начинается здесь',
      subtitle:
        'Готовы сделать следующий шаг? Запишитесь на консультацию или заполните короткий бриф, чтобы обсудить ваш проект.',
      tabQuote: 'Запросить расчёт',
      tabCall: 'Заказать звонок',
      nameLabel: 'Имя',
      namePlaceholder: 'Введите ваше имя',
      emailLabel: 'Ваш Email',
      emailPlaceholder: 'you@company.com',
      phoneLabel: 'Telegram или телефон',
      phonePlaceholder: '@username или +998 90 123 45 67',
      callTimeLabel: 'Удобное время для созвона',
      callTimePlaceholder: 'Например: Завтра, 15:00 (UTC+5)',
      servicesLabel: 'Необходимые услуги',
      serviceOptions: [
        { key: 'bot', label: 'Разработка ботов' },
        { key: 'desktop', label: 'Десктоп-приложения' },
        { key: 'webapp', label: 'Веб-приложения' },
        { key: 'website', label: 'Корпоративные сайты' },
        { key: 'extension', label: 'Расширения браузера' },
        { key: 'api', label: 'Разработка API' },
      ],
      budgetLabel: 'Ориентировочный бюджет',
      budgetOptions: ['< $5k', '$5k–$8k', '$10k+'],
      projectLabel: 'Расскажите о проекте',
      projectPlaceholder: 'Опишите цели, ключевые функции и желаемые сроки...',
      attachLabel: 'Прикрепить файлы',
      attachClick: 'Нажмите для загрузки',
      attachOr: 'или перетащите файлы',
      attachHint: 'PDF, DOCX, PNG, JPG, ZIP до 15 МБ',
      agreeStart: 'Я согласен с ',
      termsLink: 'Условиями использования',
      agreeAnd: ' и ',
      privacyLink: 'Политикой конфиденциальности',
      submitBtn: 'Отправить заявку',
      submittingBtn: 'Отправка...',
      successTitle: 'Заявка успешно принята!',
      successDesc:
        'Благодарим за обращение в The Senior Log. Наш менеджер свяжется с вами в ближайшее время.',
      errorMissing: 'Пожалуйста, укажите имя и email или телефон.',
      errorAgree: 'Необходимо подтвердить согласие с условиями и политикой.',
      errorServer: 'Ошибка при отправке. Попробуйте ещё раз чуть позже.',
      trustedBy: 'Нам доверяют',
      reviewsText: '5.0 (42 отзыва)',
      followUs: 'Мы в соцсетях',
    },
    network: {
      titleStart: 'Наша партнёрская ',
      titleGradient: 'Экосистема',
      subtitle:
        'В The Senior Log мы верим в силу синергии: профильные подразделения усиливают экспертизу в дизайне, автоматизации и инженерии.',
      partners: [
        {
          id: 'assist',
          name: 'TSL Automation Lab',
          description:
            'Команда инженеров, создающая интеллектуальных ботов, CRM-связки и кастомные интеграции под бизнес-процессы.',
          accent: 'green',
          shortCode: 'AL',
        },
        {
          id: 'design',
          name: 'TSL Design Studio',
          description:
            'Продуктовый UI/UX дизайн, дизайн-системы и интерактивные прототипы, повышающие конверсию и удобство сервисов.',
          accent: 'purple',
          shortCode: 'DS',
        },
      ],
    },
    faq: {
      titleStart: 'Часто задаваемые ',
      titleGradient: 'Вопросы',
      subtitle:
        'Мы всегда на связи! Если не нашли нужный ответ, свяжитесь с нашей командой для персональной консультации.',
      ctaButton: 'Бесплатная консультация',
      items: [
        {
          question: 'Как The Senior Log подходит к разработке ПО под ключ?',
          answer:
            'Мы начинаем с глубокого аудита бизнес-процессов и целей продукта, проектируем архитектуру и UI/UX, затем ведём разработку короткими спринтами с еженедельными демонстрациями.',
        },
        {
          question: 'Какие основные услуги предоставляет ваша команда?',
          answer:
            'Мы специализируемся на веб-приложениях (React, Next.js), Telegram/WhatsApp/Discord ботах, мобильных (iOS/Android) и десктопных (Electron/.NET) приложениях, браузерных расширениях и высоконагруженных API.',
        },
        {
          question: 'Можете ли вы интегрировать сторонние сервисы и платёжные системы?',
          answer:
            'Да, мы подключаем любые внешние API: локальные и международные платёжные шлюзы (Click, Payme, Stripe), 1C, amoCRM, Bitrix24, логистические сервисы и корпоративные базы данных.',
        },
        {
          question: 'С какими отраслями работает The Senior Log?',
          answer:
            'Среди наших проектов — логистика и транспорт, e-commerce, финтех, автоматизация розницы (POS), образовательные платформы и B2B SaaS-сервисы.',
        },
        {
          question: 'Как начать сотрудничество с The Senior Log?',
          answer:
            'Просто заполните форму на сайте или закажите бесплатный звонок. В течение 24 часов мы проведём первичный созвон, оценим сроки и предложим оптимальный план запуска.',
        },
      ],
    },
    ctaBanner: {
      titleGradient: 'Готовы вывести ваш',
      titleWhite: 'бизнес на новый уровень?',
      subtitle:
        'Станьте партнёром The Senior Log для создания инновационных и масштабируемых IT-решений под ваши задачи.',
      ctaButton: 'Бесплатная консультация',
      marqueeTop: [
        'РАЗРАБОТКА ПО',
        '98% УСПЕШНЫХ ПРОЕКТОВ',
        'БОТЫ И АВТОМАТИЗАЦИЯ',
        'API ИНТЕГРАЦИИ',
      ],
      marqueeBottom: [
        'UI/UX ДИЗАЙН',
        'THE SENIOR LOG',
        'ВЕБ-РАЗРАБОТКА',
        'МОБИЛЬНЫЕ И ДЕСКТОП СИСТЕМЫ',
      ],
    },
    footer: {
      tagline: 'Преобразуем бизнес с помощью передовой разработки программного обеспечения.',
      followUs: 'Мы в соцсетях',
      colCompany: 'Компания',
      colServices: 'Услуги',
      colSupport: 'Поддержка',
      linksCompany: [
        { label: 'О нас', href: '#performance' },
        { label: 'Наши услуги', href: '#services' },
        { label: 'Контакты', href: '#contact' },
      ],
      linksServices: [
        { label: 'Веб-разработка', href: '#services' },
        { label: 'Мобильные приложения', href: '#services' },
        { label: 'Кастомные ПО решения', href: '#solutions' },
        { label: 'API-интеграции', href: '#services' },
        { label: 'Боты и автоматизация', href: '#services' },
      ],
      linksSupport: [
        { label: 'Центр помощи', href: '#faq' },
        { label: 'Частые вопросы', href: '#faq' },
        { label: 'Политика конфиденциальности', href: '#privacy', modal: 'privacy' },
        { label: 'Условия использования', href: '#terms', modal: 'terms' },
        { label: 'Запросить расчёт', href: '#contact' },
      ],
      copyright: '© 2026 The Senior Log (TSL). Все права защищены.',
      privacy: 'Конфиденциальность',
      terms: 'Условия',
      cookies: 'Cookies',
    },
    legal: {
      privacyTitle: 'Политика конфиденциальности',
      privacyBody: [
        'The Senior Log (TSL) уважает конфиденциальность персональных данных и информации о проектах, переданной через сайт theseniorlog.uz.',
        'Указанные контактные данные (имя, email, телефон, описание задачи и прикреплённые материалы) используются исключительно для оценки проекта и обратной связи.',
        'Мы не передаём ваши данные третьим лицам без вашего прямого согласия, за исключением случаев, предусмотренных законодательством.',
      ],
      termsTitle: 'Условия использования',
      termsBody: [
        'Материалы на сайте theseniorlog.uz носят информационный характер и не являются публичной офертой.',
        'Точные сроки, стоимость и объём разработки фиксируются в индивидуальном договоре или техническом задании после консультации.',
      ],
      cookiesTitle: 'Использование файлов Cookie',
      cookiesBody: [
        'Мы используем технические файлы cookie и локальное хранилище браузера исключительно для сохранения выбранного языка (/ru, /uz, /en) и стабильной работы интерфейса.',
      ],
    },
  },

  uz: {
    meta: {
      title: 'The Senior Log (TSL) — Zamonaviy dasturiy ta’minot, botlar va web-tizimlar',
      description:
        'The Senior Log (TSL) — biznesingiz uchun web-platformalar, Telegram/Discord botlar, mobil va desktop ilovalar, brauzer kengaytmalari hamda API integratsiyalar yaratuvchi IT kompaniya.',
      ogTitle: 'The Senior Log (TSL) — Zamonaviy IT yechimlar bilan biznesingizni rivojlantiring',
      ogDescription:
        'Biznes jarayonlarini avtomatlashtiruvchi web, mobil, desktop ilovalar va yuqori yuklamali API tizimlari.',
    },
    nav: {
      home: 'Bosh sahifa',
      services: 'Xizmatlar',
      pricing: 'Tariflar',
      about: 'Biz haqimizda',
      contact: 'Aloqa',
      requestQuote: 'Buyurtma berish',
      solutionsLink: 'Raqamli yechimlar',
      networkLink: 'Ekotizim',
      faqLink: 'Ko‘p beriladigan savollar',
    },
    hero: {
      customersCount: '450+',
      customersLabel: 'Mamnun mijozlar',
      titleLine1Start: 'Biznesingizni ',
      titleLine1Gradient: 'Yangi bosqichga',
      titleLine2: 'Zamonaviy dasturiy',
      titleLine3Start: 'Ta’minot bilan ',
      titleLine3Gradient: 'Olib chiqing',
      subtitle:
        'Web va mobil ilovalardan tortib murakkab API integratsiyalari hamda aqlli Telegram botlargacha — biznesingiz o‘sishi uchun ishonchli, tezkor va kengaytiriladigan raqamli tizimlarni yaratamiz.',
      ctaSecondary: 'Xizmatlarni ko‘rish',
      ctaPrimary: 'Bepul konsultatsiya',
      trustedIntro:
        'Turli sohalardagi kompaniyalar uchun samaradorlik va o‘sishni ta’minlaydigan zamonaviy raqamli yechimlarni joriy etamiz.',
    },
    solutions: {
      titleStart: 'Kuchli ',
      titleGradient: 'Raqamli yechimlarimiz',
      subtitle:
        'The Senior Log mahsulotlari biznes jarayonlarini tezlashtirish, xarajatlarni kamaytirish va mijozlarga xizmat sifatini oshirish uchun yaratilgan.',
      modalClose: 'Yopish',
      modalCta: 'Demo so‘rash',
      modalFeaturesTitle: 'Asosiy imkoniyatlar',
      items: [
        {
          id: 'tsl-bot-core',
          name: 'TSL Bot Core',
          tagline: '24/7 savdo va mijozlarni qo‘llab-quvvatlash avtomatizatsiyasi',
          description:
            'To‘lov tizimlari, CRM integratsiyasi va jonli tahlilga ega Telegram, WhatsApp hamda Discord botlarini tezkor ishga tushirish platformasi.',
          highlights: [
            'Savdo, buyurtma olish va qo‘llab-quvvatlash bo‘yicha tayyor ssenariylar',
            'Click, Payme, Stripe va ichki ERP tizimlari bilan to‘g‘ridan-to‘g‘ri ulanish',
            'Real vaqt rejimida boshqaruv paneli va konversiya statistikasi',
          ],
          accent: 'blue',
          badgeText: 'Avtomatlashtirish',
        },
        {
          id: 'tsl-commerce',
          name: 'TSL Commerce',
          tagline: 'Zamonaviy savdo va POS ekotizimi',
          description:
            'Buyurtmalar, ombor hisobi, Telegram Mini App do‘konlari va korporativ hisob-kitoblarni yagona tizimda boshqarish majmuasi.',
          highlights: [
            'Web-sayt, Telegram Mini App va kassa modullarining yagona sinxronizatsiyasi',
            'Shartnoma, hisob-faktura va bildirishnomalarni avtomatik shakllantirish',
            'Xodimlar va filiallar uchun moslashuvchan kirish huquqlari',
          ],
          accent: 'green',
          badgeText: 'Savdo tizimi',
        },
        {
          id: 'tsl-core',
          name: 'TSL Cloud Core',
          tagline: 'Ishonchli server arxitekturasi va API shlyuzi',
          description:
            'Web, mobil va desktop ilovalarni yagona ekotizimga birlashtiruvchi yuqori yuklamali backend platformasi.',
          highlights: [
            '99.9% barqaror ishlashga mo‘ljallangan mikroservis arxitekturasi',
            'Himoyalangan REST, GraphQL va WebSocket real-time oqimlari',
            'Yuklama monitoringi, avtomatik zaxira nusxalash va batafsil loglar',
          ],
          accent: 'cyan',
          badgeText: 'Infratuzilma',
        },
      ],
    },
    performance: {
      titleGradient: 'Natijalarimiz',
      titleEnd: 'bir qarashda',
      stats: [
        {
          value: 98,
          suffix: '%',
          description:
            'Mijozlarning qaytish ko‘rsatkichi — har bir loyihada yuqori sifat, shaffof muddatlar va individual yondashuv natijasi.',
          label: 'Mijozlar mamnunligi',
        },
        {
          value: 500,
          suffix: '+',
          description:
            'Raqamli yechimlarimiz orqali biznes jarayonlarini avtomatlashtirgan va o‘sishga erishgan loyiha va modullar.',
          label: 'Biznesga ta’sir',
        },
        {
          value: 40,
          suffix: '%',
          description:
            'Tizimlarimiz joriy qilingandan so‘ng qo‘l mehnati va operatsion xarajatlarning o‘rtacha qisqarishi.',
          label: 'Samaradorlik',
        },
      ],
    },
    services: {
      titleStart: 'Ekspert xizmatlar: ',
      titleGradient: 'Sizning muvaffaqiyatingiz uchun',
      subtitle:
        'The Senior Log’da biz g‘oyadan to tayyor mahsulot va texnik qo‘llab-quvvatlashgacha bo‘lgan to‘liq IT siklini taqdim etamiz.',
      ctaButton: 'Narx hisoblash',
      items: [
        {
          id: 'bot',
          formKey: 'bot',
          title: 'Botlar yaratish',
          description:
            'Mini App, to‘lov tizimlari va biznes jarayonlarini avtomatlashtirish bilan mukammal Telegram, WhatsApp va Discord botlari.',
          stack: 'Node.js, Python, Aiogram, Telegram Mini Apps',
        },
        {
          id: 'webapp',
          formKey: 'webapp',
          title: 'Web-ilovalar yaratish',
          description:
            'React, Next.js va TailwindCSS asosida tezkor, xavfsiz va kengaytiriladigan SaaS platformalar hamda korporativ kabinetlar.',
          stack: 'React, Next.js, TypeScript, TailwindCSS',
        },
        {
          id: 'desktop',
          formKey: 'desktop',
          title: 'Desktop dasturlar',
          description:
            'POS terminallar, ombor va ofislar uchun Electron, .NET hamda React’da yaratilgan ishonchli Windows va macOS dasturlari.',
          stack: 'Electron, .NET, React, Auto-Update OTA',
        },
        {
          id: 'mobile',
          formKey: 'mobile',
          title: 'Mobil ilovalar',
          description:
            'Qulay interfeys, push-bildirishnomalar va oflayn ishlash imkoniyatiga ega iOS hamda Android ilovalari.',
          stack: 'React Native, Expo, Kotlin, Swift',
        },
        {
          id: 'extension',
          formKey: 'extension',
          title: 'Brauzer kengaytmalari',
          description:
            'Ish jarayonlarini tezlashtirish, ma’lumotlarni yig‘ish va CRM bilan bog‘lash uchun Chrome hamda Edge kengaytmalari.',
          stack: 'Chrome Manifest V3, Edge Add-ons, WebExtensions',
        },
        {
          id: 'api',
          formKey: 'api',
          title: 'API va integratsiyalar',
          description:
            'Tizimlaringizni uzluksiz bog‘lash uchun Node.js va Python’da xavfsiz REST, GraphQL hamda WebSocket API’lar.',
          stack: 'Node.js, FastAPI, PostgreSQL, Redis, WebSockets',
        },
      ],
    },
    pricing: {
      titleStart: 'Har bir ehtiyoj uchun ',
      titleGradient: 'Moslashuvchan tariflar',
      subtitle:
        'Biznesingiz uchun eng qulay hamkorlik formatini tanlang: doimiy oylik rivojlantirish yoki alohida loyiha shartnomasi.',
      planName: 'Oylik tarif',
      spotsBadge: '• 5 ta joy mavjud',
      planDescription:
        'Doimiy rivojlanish va texnik qo‘llab-quvvatlashga muhtoj bizneslar uchun: tezkor relizlar, barqarorlik va ajratilgan senior jamoa.',
      price: '$3000',
      period: '/oyiga',
      subscribeBtn: 'Tarifga ulanish',
      bookCallBtn: 'Konsultatsiya belgilash',
      features: [
        'Proaktiv texnik xizmat va monitoring',
        'Jamoaga ustuvor (prioritet) kirish',
        'Oylik strategik sessiyalar',
        'Xatolarni tezkor tuzatish kafolati',
        'Vazifalarni moslashuvchan taqsimlash',
        'Samaradorlikni shaffof kuzatib borish',
      ],
    },
    testimonials: {
      titleStart: 'Mijozlarimiz ',
      titleGradient: 'Biz haqimizda',
      subtitle:
        'Raqamli transformatsiya va dasturiy mahsulotlarini The Senior Log jamoasiga ishonib topshirgan hamkorlarimiz fikrlari.',
      loadMore: 'Ko‘proq yuklash',
      showLess: 'Qisqartirish',
      items: [
        {
          name: 'Aziza Karimova',
          role: 'CEO, FinFlow Pay',
          quote:
            'TSL jamoasi yaratgan mobil ilova mijozlarimiz tajribasini tubdan o‘zgartirdi. Juda tez, tushunarli va barqaror ishlaydi.',
          initials: 'AK',
          avatarBg: 'from-blue-500 to-indigo-600',
        },
        {
          name: 'Temur Alimov',
          role: 'Marketing bo‘limi rahbari, RetailHub',
          quote:
            'Har bir detalga e’tibor va tezkor aloqa tufayli loyihaning boshidan oxirigacha jarayon juda qulay va tushunarli o‘tdi.',
          initials: 'TA',
          avatarBg: 'from-emerald-500 to-teal-600',
        },
        {
          name: 'Madina Raximova',
          role: 'Asoschi, BotBoost Logistics',
          quote:
            'The Senior Log avtomatlashtirishda biz uchun eng to‘g‘ri tanlov bo‘ldi. Maxsus Telegram botlar operatsion ishimizni ikki barobar tezlashtirdi.',
          initials: 'MR',
          avatarBg: 'from-violet-500 to-purple-600',
        },
        {
          name: 'Dmitriy Sokolov',
          role: 'Senior Developer, Nexus Digital',
          quote:
            'API integratsiyasi mukammal darajada bajarildi. Murakkab tizimlarni bir-biriga bog‘lashdagi tajribalari vaqt va resurslarimizni tejadi.',
          initials: 'DS',
          avatarBg: 'from-sky-500 to-blue-600',
        },
        {
          name: 'Sardor Usmonov',
          role: 'CTO, Tech Innovators',
          quote:
            'Web-dasturlash bo‘yicha jamoaning mahorati kutganimizdan ham yuqori chiqdi. Mahsulot biznes maqsadlarimizga 100% mos keldi.',
          initials: 'SU',
          avatarBg: 'from-indigo-500 to-blue-700',
          featured: true,
        },
        {
          name: 'Andrey Volkov',
          role: 'IT-direktor, SoftWave Solutions',
          quote:
            'Filiallarimiz uchun yaratilgan desktop dastur ichki jarayonlarni soddalashtirdi va xodimlarning kundalik ishini ancha yengillashtirdi.',
          initials: 'AV',
          avatarBg: 'from-cyan-500 to-sky-600',
        },
        {
          name: 'Jamshid Nazarov',
          role: 'CTO, DataStream Systems',
          quote:
            'Botlar va web boshqaruv paneli orqali buyurtmalar oqimi tartibga tushdi. Samaradorlik birinchi oydanoq sezildi.',
          initials: 'JN',
          avatarBg: 'from-amber-500 to-orange-600',
        },
        {
          name: 'Elena Morozova',
          role: 'Product Manager, Future Solutions',
          quote:
            'Ilk maslahatdan tayyor relizgacha hammasi muammosiz kechdi. G‘oyamizni aniq tushunib, qulay va zamonaviy yechim taqdim etishdi.',
          initials: 'EM',
          avatarBg: 'from-rose-500 to-pink-600',
        },
        {
          name: 'Rustam Xasanov',
          role: 'Operatsion direktor, FlowTech',
          quote:
            'Interfeys dizayni va kuchli backend yechimi tufayli mahsulotimizni qisqa muddatda ishga tushirdik. Natijadan juda mamnunmiz.',
          initials: 'RX',
          avatarBg: 'from-slate-600 to-slate-800',
        },
      ],
    },
    contact: {
      titleStart: '',
      titleBrand: 'The Senior Log',
      titleEnd: ' bilan bog‘laning – Loyihangiz shu yerdan boshlanadi',
      subtitle:
        'Keyingi qadamga tayyormisiz? Qo‘ng‘iroq belgilang yoki qisqacha so‘rov qoldiring — jamoamiz g‘oyangizni ro‘yobga chiqaradi.',
      tabQuote: 'Narx so‘rash',
      tabCall: 'Qo‘ng‘iroq belgilash',
      nameLabel: 'Ismingiz',
      namePlaceholder: 'To‘liq ismingizni kiriting',
      emailLabel: 'Email manzilingiz',
      emailPlaceholder: 'you@company.com',
      phoneLabel: 'Telegram yoki telefon',
      phonePlaceholder: '@username yoki +998 90 123 45 67',
      callTimeLabel: 'Qulay suhbat vaqti',
      callTimePlaceholder: 'Masalan: Ertaga, 15:00 (Toshkent vaqti)',
      servicesLabel: 'Kerakli xizmatlar',
      serviceOptions: [
        { key: 'bot', label: 'Botlar yaratish' },
        { key: 'desktop', label: 'Desktop dasturlar' },
        { key: 'webapp', label: 'Web-ilovalar' },
        { key: 'website', label: 'Web-sayt yaratish' },
        { key: 'extension', label: 'Brauzer kengaytmalari' },
        { key: 'api', label: 'API yaratish' },
      ],
      budgetLabel: 'Byudjetingiz',
      budgetOptions: ['< $5k', '$5k–$8k', '$10k+'],
      projectLabel: 'Loyihangiz haqida yozing',
      projectPlaceholder: 'Loyiha maqsadi, asosiy funksiyalari va muddatlari haqida qisqacha...',
      attachLabel: 'Fayl biriktirish',
      attachClick: 'Yuklash uchun bosing',
      attachOr: 'yoki faylni shu yerga tashlang',
      attachHint: 'PDF, DOCX, PNG, JPG, ZIP (15 MB gacha)',
      agreeStart: 'Men ',
      termsLink: 'Foydalanish shartlari',
      agreeAnd: ' va ',
      privacyLink: 'Maxfiylik siyosati',
      submitBtn: 'So‘rov yuborish',
      submittingBtn: 'Yuborilmoqda...',
      successTitle: 'So‘rovingiz qabul qilindi!',
      successDesc:
        'The Senior Log’ga murojaat qilganingiz uchun rahmat. Mutaxassisimiz tez orada siz bilan bog‘lanadi.',
      errorMissing: 'Iltimos, ismingiz va email yoki telefon raqamingizni kiriting.',
      errorAgree: 'Shartlar va maxfiylik siyosatiga rozilik bildirishingiz zarur.',
      errorServer: 'Yuborishda xatolik yuz berdi. Birozdan so‘ng qayta urinib ko‘ring.',
      trustedBy: 'Bizga ishonishadi',
      reviewsText: '5.0 (42 ta sharh)',
      followUs: 'Ijtimoiy tarmoqlar',
    },
    network: {
      titleStart: 'Hamkorlik ',
      titleGradient: 'Ekotizimimiz',
      subtitle:
        'The Senior Log’da biz ixtisoslashgan bo‘limlarimiz bilan birgalikda dizayn, avtomatlashtirish va muhandislikda eng yuqori natijani ta’minlaymiz.',
      partners: [
        {
          id: 'assist',
          name: 'TSL Automation Lab',
          description:
            'Biznes ehtiyojlariga moslashtirilgan aqlli botlar, CRM bog‘lamalari va maxsus integratsiyalar yaratuvchi bo‘lim.',
          accent: 'green',
          shortCode: 'AL',
        },
        {
          id: 'design',
          name: 'TSL Design Studio',
          description:
            'Foydalanuvchi tajribasi va konversiyani oshiradigan zamonaviy UI/UX dizayn hamda interaktiv prototiplar studiyasi.',
          accent: 'purple',
          shortCode: 'DS',
        },
      ],
    },
    faq: {
      titleStart: 'Ko‘p beriladigan ',
      titleGradient: 'Savollar',
      subtitle:
        'Savolingizga javob topa olmadingizmi? Jamoamiz bilan bog‘laning va loyihangiz bo‘yicha bepul maslahat oling.',
      ctaButton: 'Bepul konsultatsiya',
      items: [
        {
          question: 'The Senior Log maxsus dasturiy ta’minotni qanday tartibda ishlab chiqadi?',
          answer:
            'Biz avval biznes jarayonlaringizni tahlil qilib, aniq texnik arxitektura va dizayn yaratamiz. So‘ngra haftalik sprintlar orqali natijani muntazam namoyish qilib boramiz.',
        },
        {
          question: 'Qanday asosiy xizmatlarni taklif qilasiz?',
          answer:
            'Web-ilovalar (React, Next.js), Telegram/WhatsApp/Discord botlar, mobil (iOS/Android) va desktop (Electron/.NET) ilovalar, brauzer kengaytmalari hamda API integratsiyalari.',
        },
        {
          question: 'Mavjud tizimlarga tashqi servis va to‘lov tizimlarini ulay olasizmi?',
          answer:
            'Ha, Click, Payme, Stripe, 1C, amoCRM, Bitrix24, ombor va logistika tizimlari bilan istalgan API integratsiyalarni xavfsiz tarzda amalga oshiramiz.',
        },
        {
          question: 'Qaysi sohalar bilan ko‘proq ishlaysiz?',
          answer:
            'Logistika va yuk tashish, e-commerce, savdo avtomatlashtirish (POS), fintech, ta’lim platformalari va B2B SaaS loyihalari bilan faol ishlaymiz.',
        },
        {
          question: 'Loyihani boshlash uchun nima qilish kerak?',
          answer:
            'Saytdagi formani to‘ldiring yoki bepul konsultatsiyaga yoziling. 24 soat ichida bog‘lanib, loyiha muddati va byudjetini aniq baholab beramiz.',
        },
      ],
    },
    ctaBanner: {
      titleGradient: 'Biznesingizni keyingi',
      titleWhite: 'bosqichga olib chiqishga tayyormisiz?',
      subtitle:
        'Biznesingizga moslashtirilgan innovatsion va kengaytiriladigan raqamli mahsulotlarni yaratish uchun The Senior Log bilan hamkorlik qiling.',
      ctaButton: 'Bepul konsultatsiya',
      marqueeTop: [
        'DASTURIY TA’MINOT',
        '98% MUVAFFAQIYAT',
        'BOTLAR VA AVTOMATIZATSIYA',
        'API INTEGRATSIYALAR',
      ],
      marqueeBottom: [
        'UI/UX DIZAYN',
        'THE SENIOR LOG',
        'WEB DASTURLASH',
        'MOBIL VA DESKTOP TIZIMLAR',
      ],
    },
    footer: {
      tagline: 'Biznesingizni zamonaviy dasturiy ta’minot yechimlari bilan kuchaytiramiz.',
      followUs: 'Ijtimoiy tarmoqlar',
      colCompany: 'Kompaniya',
      colServices: 'Xizmatlar',
      colSupport: 'Qo‘llab-quvvatlash',
      linksCompany: [
        { label: 'Biz haqimizda', href: '#performance' },
        { label: 'Xizmatlar', href: '#services' },
        { label: 'Aloqa', href: '#contact' },
      ],
      linksServices: [
        { label: 'Web-dasturlash', href: '#services' },
        { label: 'Mobil ilovalar', href: '#services' },
        { label: 'Maxsus IT yechimlar', href: '#solutions' },
        { label: 'API integratsiyalar', href: '#services' },
        { label: 'Avtomatlashtirish vositalari', href: '#services' },
      ],
      linksSupport: [
        { label: 'Yordam markazi', href: '#faq' },
        { label: 'Savol-javoblar', href: '#faq' },
        { label: 'Maxfiylik siyosati', href: '#privacy', modal: 'privacy' },
        { label: 'Foydalanish shartlari', href: '#terms', modal: 'terms' },
        { label: 'Narx so‘rash', href: '#contact' },
      ],
      copyright: '© 2026 The Senior Log (TSL). Barcha huquqlar himoyalangan.',
      privacy: 'Maxfiylik',
      terms: 'Shartlar',
      cookies: 'Cookies',
    },
    legal: {
      privacyTitle: 'Maxfiylik siyosati',
      privacyBody: [
        'The Senior Log (TSL) foydalanuvchilar tomonidan theseniorlog.uz sayti orqali yuborilgan shaxsiy va loyiha ma’lumotlarining maxfiyligini qat’iy himoya qiladi.',
        'Taqdim etilgan kontakt ma’lumotlari va fayllar faqat loyihani baholash hamda siz bilan bog‘lanish maqsadida qo‘llaniladi.',
        'Ma’lumotlaringiz sizning roziligingizsiz uchinchi shaxslarga berilmaydi.',
      ],
      termsTitle: 'Foydalanish shartlari',
      termsBody: [
        'theseniorlog.uz saytidagi barcha narx va tavsiflar tanishtiruv xususiyatiga ega bo‘lib, ommaviy oferta hisoblanmaydi.',
        'Loyihaning aniq muddati, qiymati va shartlari maslahatlashuvdan so‘ng alohida shartnoma asosida belgilanadi.',
      ],
      cookiesTitle: 'Cookie fayllardan foydalanish',
      cookiesBody: [
        'Saytimiz faqat tanlangan tilni (/ru, /uz, /en) eslab qolish va interfeysning barqaror ishlashini ta’minlash uchun texnik cookie fayllardan foydalanadi.',
      ],
    },
  },

  en: {
    meta: {
      title: 'The Senior Log (TSL) — Cutting-Edge Software, Bots & Web Engineering',
      description:
        'The Senior Log (TSL) builds scalable web applications, Telegram & Discord bots, mobile and desktop software, browser extensions, and custom API integrations.',
      ogTitle: 'The Senior Log (TSL) — Transform Your Business With Cutting-Edge Software',
      ogDescription:
        'Custom web, mobile, desktop, bot automation, and API engineering tailored for fast-growing businesses.',
    },
    nav: {
      home: 'Home',
      services: 'Services',
      pricing: 'Pricing',
      about: 'About Us',
      contact: 'Contact',
      requestQuote: 'Request a Quote',
      solutionsLink: 'Digital Solutions',
      networkLink: 'Our Network',
      faqLink: 'FAQs',
    },
    hero: {
      customersCount: '450+',
      customersLabel: 'Satisfied Customers',
      titleLine1Start: 'Transform ',
      titleLine1Gradient: 'Your Business',
      titleLine2: 'With Cutting-Edge',
      titleLine3Start: 'Software ',
      titleLine3Gradient: 'Development',
      subtitle:
        'From web and mobile applications to third-party API integrations and smart bot automation, we craft scalable, custom solutions built on modern stacks to power future-proof digital growth.',
      ctaSecondary: 'Explore Our Services',
      ctaPrimary: 'Get a Free Consultation',
      trustedIntro:
        'Delivering exceptional digital solutions and engineering precision to companies across diverse industries, driving measurable growth.',
    },
    solutions: {
      titleStart: 'Explore Our Powerful ',
      titleGradient: 'Digital Solution',
      subtitle:
        'Our proprietary platforms are engineered to boost operational efficiency, automate workflows, and scale modern businesses.',
      modalClose: 'Close',
      modalCta: 'Request a Demo',
      modalFeaturesTitle: 'Core Capabilities',
      items: [
        {
          id: 'tsl-bot-core',
          name: 'TSL Bot Core',
          tagline: '24/7 sales, onboarding & support automation',
          description:
            'An enterprise-grade automation engine for Telegram, WhatsApp, and Discord bots with integrated payments, CRM sync, and live analytics.',
          highlights: [
            'Turnkey workflows for sales funnels, booking, and support desks',
            'Native integration with Stripe, Click, Payme, and internal ERPs',
            'Real-time admin dashboard with conversion and engagement metrics',
          ],
          accent: 'blue',
          badgeText: 'Automation',
        },
        {
          id: 'tsl-commerce',
          name: 'TSL Commerce',
          tagline: 'Unified digital commerce & POS suite',
          description:
            'A high-speed platform connecting web storefronts, Telegram Mini Apps, inventory control, and automated contract & billing workflows.',
          highlights: [
            'Instant sync across web stores, Mini Apps, and desktop POS terminals',
            'Automated contract generation, invoicing, and client notifications',
            'Granular role-based access control for teams and multi-branch ops',
          ],
          accent: 'green',
          badgeText: 'Commerce',
        },
        {
          id: 'tsl-core',
          name: 'TSL Cloud Core',
          tagline: 'Resilient backend architecture & API gateway',
          description:
            'A scalable cloud foundation unifying your web, mobile, and desktop applications under a single high-availability API ecosystem.',
          highlights: [
            'Fault-tolerant microservices engineered for 99.9% uptime',
            'Secure REST, GraphQL, and real-time WebSocket data pipelines',
            'Automated backups, observability dashboards, and audit logging',
          ],
          accent: 'cyan',
          badgeText: 'Infrastructure',
        },
      ],
    },
    performance: {
      titleGradient: 'Our Performance',
      titleEnd: 'at a Glance',
      stats: [
        {
          value: 98,
          suffix: '%',
          description:
            'Client retention rate, driven by our commitment to delivering reliable, tailored software solutions.',
          label: 'Customer Satisfaction',
        },
        {
          value: 500,
          suffix: '+',
          description:
            'Digital products, automations, and business modules shipped, generating measurable operational growth.',
          label: 'Business Impact',
        },
        {
          value: 40,
          suffix: '%',
          description:
            'Average reduction in operational complexity and manual work after deploying TSL software.',
          label: 'Efficiency',
        },
      ],
    },
    services: {
      titleStart: 'Our Expert Services: ',
      titleGradient: 'Tailored for Your Success',
      subtitle:
        'At The Senior Log, we provide end-to-end engineering services designed to elevate your business—from custom software architecture to seamless integrations.',
      ctaButton: 'Get a Quote',
      items: [
        {
          id: 'bot',
          formKey: 'bot',
          title: 'Bot Development',
          description:
            'Create custom Discord, WhatsApp, and Telegram bots with Mini Apps to automate tasks and boost user engagement.',
          stack: 'Node.js, Python, Aiogram, Telegram Mini Apps',
        },
        {
          id: 'webapp',
          formKey: 'webapp',
          title: 'Web App Development',
          description:
            'Build fast, scalable web applications and SaaS dashboards using React, Next.js, TypeScript, and TailwindCSS.',
          stack: 'React, Next.js, TypeScript, TailwindCSS',
        },
        {
          id: 'desktop',
          formKey: 'desktop',
          title: 'Desktop Development',
          description:
            'Develop powerful cross-platform desktop apps for Windows and macOS using ElectronJS, .NET, and React.',
          stack: 'Electron, .NET, React, OTA Updates',
        },
        {
          id: 'mobile',
          formKey: 'mobile',
          title: 'Mobile App Development',
          description:
            'Create feature-rich mobile applications for iOS and Android with React Native and native performance.',
          stack: 'React Native, Expo, Kotlin, Swift',
        },
        {
          id: 'extension',
          formKey: 'extension',
          title: 'Extension Development',
          description:
            'Develop custom browser extensions for Google Chrome and Microsoft Edge to expand your workflow capabilities.',
          stack: 'Chrome Manifest V3, Edge Add-ons, WebExtensions',
        },
        {
          id: 'api',
          formKey: 'api',
          title: 'API Development',
          description:
            'Architect secure, low-latency APIs with Node.js, FastAPI, REST, GraphQL, and WebSockets to power your ecosystem.',
          stack: 'Node.js, FastAPI, PostgreSQL, Redis, WebSockets',
        },
      ],
    },
    pricing: {
      titleStart: 'Flexible ',
      titleGradient: 'Plans for Every Need',
      subtitle:
        'Choose the right engagement model for your business—whether you need continuous dedicated engineering or a custom project scope.',
      planName: 'Monthly Plan',
      spotsBadge: '• 5 Spots Available',
      planDescription:
        'Designed for businesses with continuous development needs, offering senior velocity and fast support to keep your roadmap on track.',
      price: '$3000',
      period: '/per month',
      subscribeBtn: 'Subscribe',
      bookCallBtn: 'Book a Consultation',
      features: [
        'Proactive Maintenance',
        'Priority Access',
        'Monthly Strategy Sessions',
        'Bug Fixing Guarantee',
        'Flexible Task Allocation',
        'Performance Tracking',
      ],
    },
    testimonials: {
      titleStart: 'What Our ',
      titleGradient: 'Clients Are Saying',
      subtitle:
        'Hear from the founders and engineering leaders who trust The Senior Log to build and scale their digital infrastructure.',
      loadMore: 'Load More',
      showLess: 'Show Less',
      items: [
        {
          name: 'Emily Wright',
          role: 'CEO of AppVenture',
          quote:
            'The mobile app TSL developed transformed our user experience. It is fast, intuitive, and essential for enhancing customer satisfaction.',
          initials: 'EW',
          avatarBg: 'from-blue-500 to-indigo-600',
        },
        {
          name: 'Jerry Tang',
          role: 'Head of Growth at Sweetpets',
          quote:
            'Their attention to detail and responsive communication made the entire engineering process seamless and enjoyable from day one.',
          initials: 'JT',
          avatarBg: 'from-emerald-500 to-teal-600',
        },
        {
          name: 'Melissa Grant',
          role: 'Founder of BotBoost Enterprises',
          quote:
            'The Senior Log has been a game-changer for our automation needs. Their custom bots significantly improved our operational efficiency.',
          initials: 'MG',
          avatarBg: 'from-violet-500 to-purple-600',
        },
        {
          name: 'Michael Harris',
          role: 'Senior Developer at Nexus Digital',
          quote:
            'The API integration they delivered was flawless. Their understanding of complex systems saved us both engineering time and infrastructure cost.',
          initials: 'MH',
          avatarBg: 'from-sky-500 to-blue-600',
        },
        {
          name: 'Sarah Thompson',
          role: 'CTO at Tech Innovators',
          quote:
            "The team's expertise in web development truly exceeded our expectations. They delivered a flawless product aligned perfectly with our business goals.",
          initials: 'ST',
          avatarBg: 'from-indigo-500 to-blue-700',
          featured: true,
        },
        {
          name: 'Andrew Scott',
          role: 'IT Director at SoftWave Solutions',
          quote:
            'The desktop application they built for us has been a breakthrough—reliable, fast, and tailored to streamline our internal business operations.',
          initials: 'AS',
          avatarBg: 'from-cyan-500 to-sky-600',
        },
        {
          name: 'James Cooper',
          role: 'CTO at DataStream Solutions',
          quote:
            'Their bot engineering exceeded expectations. Custom workflows dramatically improved how we manage daily operations and client intake.',
          initials: 'JC',
          avatarBg: 'from-amber-500 to-orange-600',
        },
        {
          name: 'John Martinez',
          role: 'Project Manager at Future Solutions',
          quote:
            'From the initial discovery call to final deployment, everything was smooth and stress-free. Our product feels polished and effortless to use.',
          initials: 'JM',
          avatarBg: 'from-rose-500 to-pink-600',
        },
        {
          name: 'David Lee',
          role: 'Operations Manager at FlowTech Systems',
          quote:
            'Their thoughtful approach to desktop and API design optimized our entire workflow. We could not be happier with the launch.',
          initials: 'DL',
          avatarBg: 'from-slate-600 to-slate-800',
        },
      ],
    },
    contact: {
      titleStart: 'Connect with ',
      titleBrand: 'The Senior Log',
      titleEnd: ' – Your Journey Starts Here',
      subtitle:
        "Ready to take the next step? Book a call or fill out our form to connect with our team. We're here to turn your vision into reality.",
      tabQuote: 'Get a Quote',
      tabCall: 'Book a Call',
      nameLabel: 'Name',
      namePlaceholder: 'Enter full name',
      emailLabel: 'Your Email',
      emailPlaceholder: 'you@company.com',
      phoneLabel: 'Telegram or Phone',
      phonePlaceholder: '@username or +998 90 123 45 67',
      callTimeLabel: 'Preferred Call Window',
      callTimePlaceholder: 'e.g., Tomorrow at 15:00 (UTC+5)',
      servicesLabel: 'Services you need',
      serviceOptions: [
        { key: 'bot', label: 'Bot Development' },
        { key: 'desktop', label: 'Desktop Development' },
        { key: 'webapp', label: 'Web App Development' },
        { key: 'website', label: 'Website Development' },
        { key: 'extension', label: 'Extension Development' },
        { key: 'api', label: 'API Development' },
      ],
      budgetLabel: 'Your Budget',
      budgetOptions: ['< $5k', '$5k–$8k', '$10k+'],
      projectLabel: 'Tell us about your project',
      projectPlaceholder: 'Share your project goals, features, and timeline...',
      attachLabel: 'Attach files',
      attachClick: 'Click to upload',
      attachOr: 'or drag and drop',
      attachHint: 'PDF, DOCX, PNG, JPG, ZIP up to 15MB',
      agreeStart: 'I agree to the ',
      termsLink: 'Terms & Conditions',
      agreeAnd: ' and ',
      privacyLink: 'Privacy Policy',
      submitBtn: 'Submit a request',
      submittingBtn: 'Submitting...',
      successTitle: 'Request received!',
      successDesc:
        'Thank you for reaching out to The Senior Log. A senior engineer will review your request and reply shortly.',
      errorMissing: 'Please provide your name and email or phone.',
      errorAgree: 'Please agree to the Terms & Conditions and Privacy Policy.',
      errorServer: 'Failed to submit your request. Please try again shortly.',
      trustedBy: 'Trusted by',
      reviewsText: '5.0 (42 Reviews)',
      followUs: 'Follow us Social Media',
    },
    network: {
      titleStart: 'Our Collaborative ',
      titleGradient: 'Network',
      subtitle:
        'At The Senior Log, we believe in the power of specialization—dedicated divisions working together to deliver tailored digital solutions.',
      partners: [
        {
          id: 'assist',
          name: 'TSL Automation Lab',
          description:
            'Our engineering unit building custom bots, CRM pipelines, and workflow integrations tailored for maximum efficiency.',
          accent: 'green',
          shortCode: 'AL',
        },
        {
          id: 'design',
          name: 'TSL Design Studio',
          description:
            'Product-focused UI/UX design systems and interactive prototypes crafted to elevate user engagement and conversion.',
          accent: 'purple',
          shortCode: 'DS',
        },
      ],
    },
    faq: {
      titleStart: 'Frequently Asked ',
      titleGradient: 'Questions',
      subtitle:
        "We're here to help! If you didn't find the answer you were looking for, feel free to reach out to our team for personalized support.",
      ctaButton: 'Get a Free Consultation',
      items: [
        {
          question: 'How does The Senior Log approach custom software development?',
          answer:
            'We work closely with our clients to audit requirements, architect clean scalable systems, and deliver in transparent weekly sprints aligned with business KPIs.',
        },
        {
          question: 'What services does The Senior Log provide?',
          answer:
            'We build custom web platforms (React, Next.js), Telegram/WhatsApp/Discord bots, desktop software (Electron, .NET), mobile apps, browser extensions, and production APIs.',
        },
        {
          question: 'Can you integrate third-party tools into existing systems?',
          answer:
            'Yes—we integrate payment gateways (Stripe, Click, Payme), CRMs, ERPs, logistics systems, and custom webhooks into your current infrastructure without downtime.',
        },
        {
          question: 'What industries does The Senior Log work with?',
          answer:
            'We serve logistics & supply chain, fintech, retail & POS automation, e-commerce, edtech, and B2B SaaS organizations worldwide.',
        },
        {
          question: 'How do I get started with The Senior Log?',
          answer:
            'Submit your project details using the quote form above or book a free consultation call. Within 24 hours we will propose a clear roadmap and estimate.',
        },
      ],
    },
    ctaBanner: {
      titleGradient: 'Ready to Take Your',
      titleWhite: 'Business to the Next Level?',
      subtitle:
        "Partner with The Senior Log to build innovative, scalable software tailored to your exact needs. Let's create something exceptional together.",
      ctaButton: 'Get a Free Consultation',
      marqueeTop: [
        'SOFTWARE DEVELOPMENT',
        '98% SUCCESS RATE',
        'BOT AUTOMATION',
        'API INTEGRATIONS',
      ],
      marqueeBottom: [
        'UI/UX DESIGN',
        'THE SENIOR LOG',
        'WEB DEVELOPMENT',
        'MOBILE & DESKTOP APPS',
      ],
    },
    footer: {
      tagline: 'Transform your business with cutting-edge software engineering.',
      followUs: 'Follow us Social Media',
      colCompany: 'Company',
      colServices: 'Services',
      colSupport: 'Support',
      linksCompany: [
        { label: 'About Us', href: '#performance' },
        { label: 'Our Services', href: '#services' },
        { label: 'Contact Us', href: '#contact' },
      ],
      linksServices: [
        { label: 'Web Development', href: '#services' },
        { label: 'Mobile App Development', href: '#services' },
        { label: 'Custom Software Solutions', href: '#solutions' },
        { label: 'API Integrations', href: '#services' },
        { label: 'Automation Tools', href: '#services' },
      ],
      linksSupport: [
        { label: 'Help Center', href: '#faq' },
        { label: 'FAQs', href: '#faq' },
        { label: 'Privacy Policy', href: '#privacy', modal: 'privacy' },
        { label: 'Terms & Conditions', href: '#terms', modal: 'terms' },
        { label: 'Request a Quote', href: '#contact' },
      ],
      copyright: '© 2026 The Senior Log (TSL). All Rights Reserved.',
      privacy: 'Privacy',
      terms: 'Terms',
      cookies: 'Cookies',
    },
    legal: {
      privacyTitle: 'Privacy Policy',
      privacyBody: [
        'The Senior Log (TSL) respects your privacy and protects all personal and project information submitted via theseniorlog.uz.',
        'Contact details, project descriptions, and attachments are used solely to evaluate your inquiry and communicate regarding your project.',
        'We never sell or share your information with third parties without your explicit authorization.',
      ],
      termsTitle: 'Terms & Conditions',
      termsBody: [
        'Information and pricing displayed on theseniorlog.uz are provided for general informational purposes.',
        'Final timelines, deliverables, and commercial terms are established in a mutual service agreement following technical discovery.',
      ],
      cookiesTitle: 'Cookie Policy',
      cookiesBody: [
        'This website uses essential browser storage strictly to remember your preferred language route (/ru, /uz, /en) and ensure smooth interface performance.',
      ],
    },
  },
};
