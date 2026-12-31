/*
 * Весь контент гида ExamAssist. Отсюда собираются и сайт, и PDF-презентации.
 * Цены и правила проверены в декабре 2026. После правок пересоберите PDF:
 * node scripts/pdf/build.mjs (см. комментарий в файле).
 */

export const PRICES_CHECKED = "декабрь 2026";

/* Заполните instagram / telegram, и кнопки появятся сами. */
export const CONTACTS = {
  instagram: "",
  telegram: "https://t.me/duoassist",
  website: "https://examassist.org",
  websiteLabel: "examassist.org",
};

export const STATS = [
  { value: "800+", label: "успешных кейсов" },
  { value: "100%", label: "результативность" },
  { value: "5 лет", label: "на рынке" },
  { value: "8.5", label: "IELTS у специалистов" },
];

export const TYPING_URL = "https://blindtyping.com";
/* Книга о произношении на трёх языках. */
export const BOOKS = [
  { lang: "ru", label: "На русском", pdf: "/pdf/ExamAssist-Proiznoshenie-RU.pdf" },
  { lang: "kk", label: "На казахском", pdf: "/pdf/ExamAssist-Aitylym-KZ.pdf" },
  { lang: "en", label: "На английском", pdf: "/pdf/ExamAssist-Pronunciation-EN.pdf" },
];

export const INDEPENDENT =
  "ExamAssist готовит и сопровождает. Мы не представляем организаторов экзаменов и не продаём экзамены: их вы оплачиваете сами на официальном сайте.";

/* ---------- Типы ---------- */

export interface PriceOption {
  id: string;
  label: string;
  note: string;
  add: number;
}
export interface Pricing {
  currency: "$" | "¥";
  /* Варианты базовой цены: страна, формат или число предметов. */
  baseLabel: string;
  bases: { id: string; label: string; price: number }[];
  options: PriceOption[];
  fees: { label: string; value: string }[];
  tip: string;
}
export interface AppStep {
  name: string;
  device: "computer" | "phone" | "account";
  when: string;
  what: string;
  steps: string[];
  url: string;
  urlLabel: string;
}
export interface Video {
  id: string;
  title: string;
  source: string;
}
export interface Task {
  group: string;
  title: string;
  meta?: string;
  text: string;
  how: string;
}
export interface CheckGroup {
  when: string;
  items: string[];
}
export interface RegStep {
  title: string;
  text: string;
  press?: string;
}
export interface Exam {
  id: string;
  short: string;
  name: string;
  lead: string;
  facts: { label: string; value: string }[];
  site: string;
  siteLabel: string;
  pdf: string;
  pricing: Pricing;
  apps: AppStep[];
  videos: Video[];
  links: { title: string; note: string; url: string }[];
  tasksTitle: string;
  tasks: Task[];
  checklist: CheckGroup[];
  allowed: string[];
  banned: string[];
  registration: {
    prepare: string[];
    steps: RegStep[];
    mistakes: string[];
  };
  after: string[];
}

export interface ExamPage {
  slug: string;
  title: string;
  subtitle: string;
  logos: { src?: string; text?: string; alt: string }[];
  exams: string[];
}

export const PAGES: ExamPage[] = [
  {
    slug: "toefl",
    title: "TOEFL",
    subtitle: "Онлайн-экзамен, 2 часа",
    logos: [{ src: "/logos/toefl.svg", alt: "TOEFL" }],
    exams: ["toefl"],
  },
  {
    slug: "duolingo",
    title: "Duolingo",
    subtitle: "Онлайн-экзамен, 2 часа с проверкой",
    logos: [{ src: "/logos/duolingo-english-test.svg", alt: "Duolingo English Test" }],
    exams: ["det"],
  },
  {
    slug: "csca",
    title: "CSCA",
    subtitle: "Онлайн-экзамен, 60–90 минут на предмет",
    logos: [{ src: "/logos/csca.png", alt: "CSCA" }],
    exams: ["csca"],
  },
  {
    slug: "gmat-gre",
    title: "GMAT / GRE",
    subtitle: "Онлайн-экзамен для MBA, магистратуры и PhD",
    logos: [
      { text: "GMAT", alt: "GMAT" },
      { text: "GRE", alt: "GRE" },
    ],
    exams: ["gmat", "gre"],
  },
];

/* ---------- Как мы помогаем ---------- */

export const SUPPORT = [
  {
    title: "До экзамена приезжаем к вам",
    items: [
      "Подключаем технику, ставим основную и вторую камеру",
      "Проверяем интернет, приложения и комнату",
      "Проводим инструктаж: формат, правила, что скажет проктор",
      "Делаем пробный прогон в формате экзамена",
    ],
  },
  {
    title: "После экзамена остаёмся на связи",
    items: [
      "Помогаем скачать результат и отправить баллы в вуз",
      "Если был сбой, помогаем составить обращение в поддержку",
      "Подсказываем, когда и как пересдать",
    ],
  },
];

/* ---------- Экзамены ---------- */

export const EXAMS: Exam[] = [
  {
    id: "toefl",
    short: "TOEFL",
    name: "TOEFL iBT",
    lead: "Онлайн-экзамен по английскому для университетов. С января 2026 года тест адаптивный и короче, баллы идут по шкале 1–6, рядом показывают привычные 0–120.",
    facts: [
      { label: "Длительность", value: "2 часа" },
      { label: "Результат", value: "≈ 3 дня" },
      { label: "Шкала", value: "1–6" },
      { label: "Действует", value: "2 года" },
    ],
    site: "https://www.ets.org/toefl",
    siteLabel: "ets.org/toefl",
    pdf: "/pdf/ExamAssist-TOEFL.pdf",
    pricing: {
      currency: "$",
      baseLabel: "Тест",
      bases: [
        { id: "kz", label: "TOEFL онлайн, Казахстан", price: 180 },
      ],
      options: [
        {
          id: "late",
          label: "Экзамен в ближайшие 7 дней",
          note: "Срочная регистрация. Если до экзамена больше 7 полных дней, доплаты нет.",
          add: 49,
        },
        {
          id: "resched",
          label: "Перенести дату",
          note: "Не позже чем за 4 полных дня, вместе с техническим специалистом.",
          add: 69,
        },
      ],
      fees: [
        { label: "Отчёт в ещё один вуз", value: "$29" },
        { label: "Пересмотр Speaking или Writing", value: "$80" },
        { label: "Ускоренный результат (Express Scoring), если ETS предложит его при записи", value: "$129" },
      ],
      tip: "Запишитесь хотя бы за 8 дней, и $49 останутся у вас.",
    },
    apps: [
      {
        name: "Entrust IDVaaS",
        device: "phone",
        when: "Сразу после регистрации, минимум за 2 дня",
        what: "Подтверждает вашу личность до онлайн-экзамена.",
        steps: [
          "Скачайте Entrust IDVaaS в App Store или Google Play",
          "Отсканируйте QR-код из письма ETS",
          "Сфотографируйте паспорт без обложки и сделайте селфи",
          "Приложите телефон к паспорту, чтобы считать чип",
        ],
        url: "https://www.ets.org/toefl/test-takers/ibt/transcript/id-verification.html",
        urlLabel: "Инструкция ETS",
      },
      {
        name: "TOEFL Test App",
        device: "computer",
        when: "За 2–3 дня до экзамена",
        what: "В этом приложении идёт сам тест. Обычный браузер не подойдёт.",
        steps: [
          "Войдите в My TOEFL Home на сайте ETS",
          "Установите приложение и пройдите проверку оборудования",
          "Закройте Zoom, TeamViewer, AnyDesk и Grammarly",
        ],
        url: "https://www.ets.org/toefl/test-takers/ibt/about/testing-options/at-home.html",
        urlLabel: "Требования ETS",
      },
      {
        name: "Телефон как вторая камера",
        device: "phone",
        when: "Репетиция за день",
        what: "iOS 12 или Android 8 и новее, полный заряд и зарядка рядом.",
        steps: [
          "Поставьте телефон сбоку, на расстоянии вытянутой руки",
          "В кадре должны быть экран, клавиатура, обе руки и ваш профиль",
          "На экзамене QR-код для подключения появится на экране",
        ],
        url: "https://www.youtube.com/watch?v=vXJao7t2px0",
        urlLabel: "Видео о второй камере",
      },
    ],
    videos: [
      { id: "xPvzUh3vu2k", title: "Правила и рекомендации TOEFL", source: "YouTube" },
      { id: "2LA5j2AI8PE", title: "Установка приложения TOEFL", source: "YouTube" },
      { id: "c4CLkfr9J-k", title: "Проверка личности", source: "YouTube" },
      { id: "vXJao7t2px0", title: "Настройка второй камеры", source: "YouTube" },
      { id: "oy2fh-Rhm0E", title: "Ошибки, которые нельзя повторять", source: "YouTube" },
    ],
    links: [
      {
        title: "Официальная подготовка ETS",
        note: "Примеры заданий и тренировочные тесты",
        url: "https://www.ets.org/toefl/test-takers/ibt/prepare.html",
      },
    ],
    tasksTitle: "Speaking и Writing",
    tasks: [
      {
        group: "Speaking",
        title: "Listen and Repeat",
        text: "Слышите фразу и повторяете её точно.",
        how: "Повторяйте смысловыми кусками, а не по словам. Держите ту же мелодию.",
      },
      {
        group: "Speaking",
        title: "Take an Interview",
        text: "Отвечаете на вопросы интервьюера без подготовки.",
        how: "Ответ, причина, пример из жизни. Одна мысль на один ответ.",
      },
      {
        group: "Writing",
        title: "Build a Sentence",
        text: "Собираете предложение из готовых слов.",
        how: "Сначала найдите подлежащее и сказуемое, остальное встанет само.",
      },
      {
        group: "Writing",
        title: "Write an Email",
        text: "Пишете письмо по заданной ситуации.",
        how: "Цель в первой строке, затем каждый пункт задания, затем вежливый финал.",
      },
      {
        group: "Writing",
        title: "Academic Discussion",
        text: "Добавляете своё мнение в учебную дискуссию.",
        how: "Займите позицию и приведите довод, которого у других ещё нет.",
      },
    ],
    checklist: [
      {
        when: "За неделю",
        items: [
          "Имя в аккаунте ETS совпадает с паспортом буква в букву",
          "Личность подтверждена в Entrust IDVaaS",
          "Проверка оборудования пройдена",
        ],
      },
      {
        when: "За день",
        items: [
          "Репетиция со второй камерой сделана",
          "Окна занавешены, на столе пусто",
        ],
      },
      {
        when: "Перед стартом",
        items: [
          "Паспорт на столе",
          "Ноутбук и телефон подключены к зарядке",
          "Лишние программы закрыты, дверь закрыта",
        ],
      },
    ],
    allowed: [
      "Документ",
      "Компьютер",
      "Телефон, если он работает второй камерой",
      "Религиозный головной убор, если уши видны",
    ],
    banned: [
      "Наушники и гарнитура",
      "Часы, украшения, маска на лице",
      "Разговоры с собой, взгляд мимо экрана, выход из кадра",
      "Перерывы",
    ],
    registration: {
      prepare: ["Действующий паспорт", "Банковская карта", "Почта, которую вы проверяете"],
      steps: [
        {
          title: "Создайте аккаунт ETS",
          text: "Имя, фамилия и дата рождения латиницей, точно как в паспорте. Позже исправить их сложно.",
          press: "Create account",
        },
        {
          title: "Начните запись на тест",
          text: "В личном кабинете выберите TOEFL iBT.",
          press: "Register for a test",
        },
        {
          title: "Выберите онлайн-экзамен",
          text: "Нажмите Home Edition, это онлайн-экзамен.",
          press: "Home Edition",
        },
        {
          title: "Выберите дату вместе с техническим специалистом",
          text: "Дальше 7 полных дней от сегодня доплаты нет. Ближе добавится $49. Время показано по вашему часовому поясу, проверьте его.",
        },
        {
          title: "Укажите вузы",
          text: "До четырёх отчётов входят в цену, если выбрать вузы до 22:00 накануне экзамена.",
        },
        {
          title: "Оплатите и найдите письмо",
          text: "Придёт подтверждение и письмо с QR-кодом для Entrust IDVaaS. Пройдите проверку личности в тот же день.",
        },
      ],
      mistakes: [
        "Имя не совпало с паспортом",
        "Проверку в Entrust оставили на день экзамена",
        "Записались за 3–5 дней и доплатили $49",
      ],
    },
    after: [
      "Баллы появятся в аккаунте ETS примерно через 3 дня",
      "PDF-отчёт придёт ещё через 1–2 дня",
      "Результат действует 2 года",
    ],
  },
  {
    id: "det",
    short: "Duolingo",
    name: "Duolingo English Test",
    lead: "Самый быстрый онлайн-экзамен по английскому: сдаёте в любой день, задания подстраиваются под ваш уровень.",
    facts: [
      { label: "Длительность", value: "2 часа с проверкой" },
      { label: "Результат", value: "до 48 часов" },
      { label: "Шкала", value: "10–160" },
      { label: "Действует", value: "2 года" },
    ],
    site: "https://englishtest.duolingo.com",
    siteLabel: "englishtest.duolingo.com",
    pdf: "/pdf/ExamAssist-Duolingo.pdf",
    pricing: {
      currency: "$",
      baseLabel: "Сколько попыток",
      bases: [
        { id: "one", label: "Один тест", price: 70 },
        { id: "two", label: "Пакет из двух", price: 118 },
      ],
      options: [
        {
          id: "fast",
          label: "Результат за 12 часов",
          note: "Обычный результат приходит в течение 48 часов без доплаты. Выбирается при покупке теста.",
          add: 39,
        },
      ],
      fees: [{ label: "Отправка баллов в любые вузы", value: "бесплатно" }],
      tip: "Дедлайн через неделю и больше? Ускорение не нужно.",
    },
    apps: [
      {
        name: "Duolingo English Test для компьютера",
        device: "computer",
        when: "За 2–3 дня до экзамена",
        what: "Тест идёт только в этом приложении, в браузере его не открыть. Windows 10 и новее или macOS 10.15 и новее.",
        steps: [
          "Скачайте приложение с официального сайта",
          "Войдите в тот же аккаунт, где купили тест",
          "Запустите проверку камеры, микрофона и интернета",
        ],
        url: "https://englishtest.duolingo.com/download",
        urlLabel: "Скачать приложение",
      },
      {
        name: "Мобильное приложение DET",
        device: "phone",
        when: "Когда тест покажет QR-код",
        what: "Превращает телефон во вторую камеру. Это не обычный Duolingo с уроками, а отдельное приложение.",
        steps: [
          "Отсканируйте QR-код с экрана камерой телефона",
          "Обведите телефоном комнату: стол, стены, всё вокруг",
          "Поднесите телефон к каждому уху, чтобы показать, что наушников нет",
          "Поставьте телефон сбоку: видны экран и клавиатура",
        ],
        url: "https://blog.englishtest.duolingo.com/duolingo-english-test-setup-secondary-camera-room-scan/",
        urlLabel: "Инструкция Duolingo",
      },
    ],
    videos: [
      { id: "VttOg1fbsa8", title: "Из чего состоит экзамен", source: "YouTube" },
      { id: "iUoD3HtkZco", title: "Как поставить телефон", source: "YouTube" },
      { id: "drzzC6fzO9c", title: "Сканирование комнаты", source: "YouTube" },
      { id: "DnDQVrzWhxg", title: "Сканирование ушей", source: "YouTube" },
    ],
    links: [
      {
        title: "Бесплатный пробный тест",
        note: "На официальном сайте, в вашем аккаунте",
        url: "https://englishtest.duolingo.com",
      },
    ],
    tasksTitle: "Speaking и Writing",
    tasks: [
      {
        group: "Speaking",
        title: "Speak About the Photo",
        meta: "20 сек подготовка, 90 сек ответ",
        text: "Описываете фотографию.",
        how: "Общая картина, детали, ваше предположение. Говорите до конца времени.",
      },
      {
        group: "Speaking",
        title: "Read, Then Speak",
        meta: "20 сек подготовка, 90 сек ответ",
        text: "Читаете тему с подвопросами и отвечаете.",
        how: "Идите по подвопросам по порядку, это готовый план.",
      },
      {
        group: "Speaking",
        title: "Interactive Speaking",
        meta: "6–8 вопросов по 35 сек",
        text: "Разговор: вопрос звучит один за другим.",
        how: "Начинайте сразу. Ответ, причина, пример.",
      },
      {
        group: "Writing",
        title: "Write About the Photo",
        meta: "3 фото по 1 мин",
        text: "Описываете фото письменно.",
        how: "Два-три точных предложения лучше пяти с ошибками.",
      },
      {
        group: "Writing",
        title: "Interactive Writing",
        meta: "5 мин и 3 мин",
        text: "Пишете ответ, затем продолжаете его по новому вопросу.",
        how: "Во второй части добавьте новую мысль, не повторяйте первую.",
      },
      {
        group: "Для вуза",
        title: "Writing и Speaking Sample",
        meta: "5 мин и 3 мин",
        text: "Эссе и видеоответ, которые вуз увидит вместе с баллом.",
        how: "Смотрите в камеру и держите одну ясную линию.",
      },
    ],
    checklist: [
      {
        when: "За неделю",
        items: [
          "Аккаунт создан, имя как в паспорте",
          "Приложение на компьютере установлено",
          "Бесплатный пробный тест пройден",
        ],
      },
      {
        when: "За день",
        items: [
          "Найдено устойчивое место для телефона сбоку",
          "Второй монитор отключён",
          "Тетради, бумага и наушники убраны со стола",
        ],
      },
      {
        when: "Перед стартом",
        items: [
          "Паспорт на столе",
          "Телефон заряжен или подключён к зарядке",
          "Уведомления выключены, дверь закрыта",
        ],
      },
    ],
    allowed: [
      "Документ",
      "Компьютер",
      "Телефон, если он работает второй камерой",
    ],
    banned: [
      "Заметки, бумага, ручка",
      "Наушники и любые аудиоустройства",
      "Второй монитор",
      "Трогать телефон после установки, смотреть мимо экрана, вставать",
    ],
    registration: {
      prepare: ["Действующий паспорт", "Банковская карта", "Компьютер с камерой и микрофоном", "Смартфон"],
      steps: [
        {
          title: "Откройте официальный сайт",
          text: "Наберите englishtest.duolingo.com вручную. Посредники и «скидочные» сайты часто оказываются обманом.",
          press: "Get started",
        },
        {
          title: "Создайте аккаунт",
          text: "Имя латиницей, точно как в паспорте. Аккаунт обычного Duolingo тоже подходит.",
        },
        {
          title: "Купите тест",
          text: "$70 за попытку. Здесь же можно добавить результат за 12 часов, это ещё $39.",
          press: "Buy a test",
        },
        {
          title: "Скачайте приложение на компьютер",
          text: "После покупки нажмите кнопку старта, и сайт предложит загрузку. Начинать тест сразу не нужно.",
          press: "Start test",
        },
        {
          title: "Выберите дату вместе с техническим специалистом",
          text: "На сайте дату не бронируют, тест доступен круглосуточно. Поэтому сначала согласуйте день и время с нами.",
        },
        {
          title: "Отправьте результат в вуз",
          text: "Баллы появятся в аккаунте. Выберите университет и отправьте, это бесплатно.",
        },
      ],
      mistakes: [
        "Скачали обычный Duolingo вместо приложения теста",
        "Не проверили вторую камеру заранее",
        "Оставили на столе листы и тетради",
      ],
    },
    after: [
      "Результат придёт в течение 48 часов, с доплатой в течение 12",
      "Отправка баллов в вузы бесплатная",
      "Результат действует 2 года",
    ],
  },
  {
    id: "csca",
    short: "CSCA",
    name: "CSCA",
    lead: "Вступительный онлайн-экзамен для иностранцев на бакалавриат в Китае, включая государственную стипендию. Набор предметов определяет ваш вуз.",
    facts: [
      { label: "На предмет", value: "60–90 минут" },
      { label: "Результат", value: "до 10 раб. дней" },
      { label: "Шкала", value: "0–100" },
      { label: "Предметы", value: "от 1 до 4" },
    ],
    site: "https://www.csca.cn",
    siteLabel: "csca.cn",
    pdf: "/pdf/ExamAssist-CSCA.pdf",
    pricing: {
      currency: "¥",
      baseLabel: "Сколько предметов",
      bases: [
        { id: "one", label: "Один предмет", price: 450 },
        { id: "two", label: "Два и больше", price: 700 },
      ],
      options: [],
      fees: [
        { label: "Третий и четвёртый предмет", value: "входят в 700 ¥" },
        { label: "Срочная регистрация", value: "не предусмотрена" },
      ],
      tip: "Срочной записи нет: окно регистрации длится около недели. Пропустили, ждёте следующую сессию.",
    },
    apps: [
      {
        name: "Компьютер с Windows 11",
        device: "computer",
        when: "Проверить до оплаты",
        what: "Нужен именно Windows 11. Mac не подходит.",
        steps: [
          "Камера от 720p, рабочие динамики и микрофон",
          "Один монитор, минимум 4 ГБ памяти",
          "Не меньше 2 ГБ свободного места, лучше не на диске C",
        ],
        url: "https://www.csca.cn",
        urlLabel: "Требования на csca.cn",
      },
      {
        name: "Экзаменационный клиент CSCA",
        device: "computer",
        when: "Как только откроется загрузка в кабинете",
        what: "Программа, в которой идёт тест и работает наблюдение.",
        steps: [
          "Скачайте клиент из личного кабинета csca.cn",
          "Установите с правами администратора",
          "Пройдите проверку оборудования и сети",
        ],
        url: "https://www.csca.cn",
        urlLabel: "Личный кабинет",
      },
      {
        name: "Телефон или планшет на штативе",
        device: "phone",
        when: "Репетиция за день",
        what: "Второй телефон стоит сзади, под углом 45°, и снимает вас весь экзамен.",
        steps: [
          "Лучше купите штатив до 150 см",
          "Поставьте телефон сзади под углом 45°, примерно в 1,5 м от себя, на высоте 1,2–1,5 м",
          "Видны верх тела, обе руки, стол и экран. Телефон на зарядке",
          "Держите запасной интернет на другом телефоне",
        ],
        url: "https://www.csca.cn",
        urlLabel: "Правила на csca.cn",
      },
    ],
    videos: [
      { id: "MKJ_TA9UHhE", title: "Регистрация на CSCA шаг за шагом", source: "YouTube" },
      { id: "ZrVLNTzz1f0", title: "Регистрация для бакалавриата 2026–27", source: "YouTube" },
      { id: "d8A4gs_iu18", title: "Математика: разбор варианта на русском", source: "YouTube" },
      { id: "TqbaBnRyvtI", title: "Математика: программа и темы", source: "YouTube" },
      { id: "wkrrGQZMcT0", title: "Математика: вопросы января 2026", source: "YouTube" },
    ],
    links: [
      { title: "Официальный сайт CSCA", note: "Календарь сессий, программы предметов, правила", url: "https://www.csca.cn" },
    ],
    tasksTitle: "Предметы",
    tasks: [
      {
        group: "Китайский",
        title: "Professional Chinese",
        meta: "80 вопросов, 90 минут",
        text: "Гуманитарная или STEM-версия, зависит от программы.",
        how: "Учите лексику своего направления, а не общий китайский.",
      },
      {
        group: "Точные науки",
        title: "Mathematics",
        meta: "48 вопросов, 60 минут",
        text: "На китайском или английском.",
        how: "Калькулятора нет. 75 секунд на вопрос, сложные оставляйте на второй круг.",
      },
      {
        group: "Точные науки",
        title: "Physics",
        meta: "48 вопросов, 60 минут",
        text: "На китайском или английском.",
        how: "Соберите формулы на одну страницу и повторяйте её каждый день.",
      },
      {
        group: "Точные науки",
        title: "Chemistry",
        meta: "48 вопросов, 60 минут",
        text: "На китайском или английском.",
        how: "Сначала таблица Менделеева и типы реакций, потом расчёты.",
      },
    ],
    checklist: [
      {
        when: "До регистрации",
        items: [
          "Вуз подтвердил список предметов и язык",
          "Есть компьютер с Windows 11",
          "Даты регистрации проверены на csca.cn",
        ],
      },
      {
        when: "За день",
        items: [
          "Клиент установлен, проверка пройдена",
          "Штатив куплен, вторая камера проверена",
          "Готов запасной интернет",
          "Admission ticket распечатан",
        ],
      },
      {
        when: "Перед стартом",
        items: [
          "Оригинал загранпаспорта на столе",
          "Admission ticket на столе",
          "Второй монитор отключён, дверь закрыта",
        ],
      },
    ],
    allowed: [
      "Оригинал загранпаспорта",
      "Распечатанный Admission ticket",
      "Второй телефон сзади под углом 45°",
      "Черновик только в том виде, который указан в Admission ticket",
    ],
    banned: [
      "Mac, нужен именно Windows 11",
      "Калькулятор",
      "Беспроводные наушники",
      "Внешний монитор и защитная плёнка на экране",
      "Закрывать или отключать любую из камер",
    ],
    registration: {
      prepare: [
        "Загранпаспорт, другие документы не принимают",
        "Цифровое фото 33 × 48 мм на белом фоне",
        "Личная почта: один адрес на одного человека",
        "Карта, WeChat Pay или Alipay",
      ],
      steps: [
        {
          title: "Уточните предметы в вузе",
          text: "Требования зависят от программы. Лишний предмет не поможет, а недостающий закроет поступление.",
        },
        {
          title: "Создайте аккаунт на csca.cn",
          text: "Кнопка регистрации вверху сайта, рядом переключатель на английский.",
          press: "Sign Up",
        },
        {
          title: "Заполните профиль",
          text: "Имя точно как в загранпаспорте. Загрузите фото и скан паспорта.",
        },
        {
          title: "Выберите сессию вместе с техническим специалистом",
          text: "Отметьте предметы. Регистрация открыта около недели. Следующая сессия 23–24 января 2027, даты записи смотрите на главной csca.cn.",
          press: "Register Now",
        },
        {
          title: "Оплатите",
          text: "450 ¥ за один предмет или 700 ¥ за два и больше.",
        },
        {
          title: "Скачайте и распечатайте Admission ticket",
          text: "Он появится в кабинете перед экзаменом. Распечатанный лист показывают проктору.",
        },
      ],
      mistakes: [
        "Пропустили короткое окно регистрации",
        "Зарегистрировались на сайте-посреднике",
        "Узнали про запрет Mac в день экзамена",
        "Не распечатали Admission ticket",
      ],
    },
    after: [
      "Результат появится в кабинете в течение 10 рабочих дней",
      "За каждый предмет отдельный балл от 0 до 100",
      "Проверьте, в каком виде вуз принимает результат",
    ],
  },
  {
    id: "gmat",
    short: "GMAT",
    name: "GMAT",
    lead: "Онлайн-экзамен для MBA и бизнес-магистратуры. Три секции по 45 минут, эссе и геометрии больше нет.",
    facts: [
      { label: "Длительность", value: "2 ч 15 мин" },
      { label: "Результат", value: "предв. сразу" },
      { label: "Шкала", value: "205–805" },
      { label: "Действует", value: "5 лет" },
    ],
    site: "https://www.mba.com",
    siteLabel: "mba.com",
    pdf: "/pdf/ExamAssist-GMAT.pdf",
    pricing: {
      currency: "$",
      baseLabel: "Тест",
      bases: [
        { id: "online", label: "GMAT онлайн", price: 300 },
      ],
      options: [],
      fees: [
        { label: "Перенос больше чем за 60 дней", value: "$60" },
        { label: "Перенос за 15–60 дней", value: "$120" },
        { label: "Перенос за 14 дней и меньше", value: "$180" },
        { label: "Меньше чем за 24 часа", value: "перенести нельзя" },
      ],
      tip: "За срочную запись доплаты нет, зато поздний перенос стоит до $180. Поэтому выбирайте дату вместе с техническим специалистом.",
    },
    apps: [
      {
        name: "OnVUE",
        device: "computer",
        when: "Проверка системы до оплаты и за день",
        what: "Программа, в которой идёт онлайн-GMAT.",
        steps: [
          "Запустите проверку системы на том же компьютере и в той же сети",
          "Скачайте OnVUE по ссылке из кабинета mba.com",
          "Отключите VPN и второй монитор",
        ],
        url: "https://www.mba.com",
        urlLabel: "Кабинет mba.com",
      },
      {
        name: "Белая доска",
        device: "account",
        when: "Купить за неделю",
        what: "Физическая доска до 30 × 50 см, до двух маркеров и губка. Есть и экранная доска.",
        steps: ["Без клеток и надписей", "Проверьте маркеры до входа", "Бумага запрещена"],
        url: "https://www.gmac.com/resources/learners/how-to-apply/exams-preparation/gmat-whiteboard",
        urlLabel: "Требования GMAC",
      },
    ],
    videos: [
      { id: "jE6n6PQpAys", title: "GMAT онлайн: что будет в день экзамена", source: "YouTube" },
      { id: "yPGn61t5Arw", title: "Онлайн-GMAT: правила и риски", source: "GMAT Ninja" },
      { id: "SrOucvgoc90", title: "Quant в новом GMAT", source: "Manhattan Prep" },
      { id: "xEmQZTeo6hg", title: "Verbal в новом GMAT", source: "Manhattan Prep" },
      { id: "TQ6uBGuptkI", title: "Data Insights: Two-Part Analysis", source: "GMAT Ninja" },
    ],
    links: [
      { title: "GMAT Official Starter Kit", note: "70 вопросов и 2 полных пробных теста, бесплатно", url: "https://www.mba.com/gmatfocusprep" },
      { title: "Вся официальная подготовка", note: "Пробные тесты 3–6, Official Guide", url: "https://www.mba.com/prep-for-the-exam" },
    ],
    tasksTitle: "Секции",
    tasks: [
      {
        group: "45 минут",
        title: "Quantitative Reasoning",
        meta: "21 вопрос",
        text: "Арифметика и алгебра, без калькулятора.",
        how: "Чуть больше 2 минут на вопрос. Подставляйте числа, если алгебра затягивает.",
      },
      {
        group: "45 минут",
        title: "Verbal Reasoning",
        meta: "23 вопроса",
        text: "Чтение и критическое мышление.",
        how: "Сначала найдите вывод автора, потом читайте варианты.",
      },
      {
        group: "45 минут",
        title: "Data Insights",
        meta: "20 вопросов",
        text: "Таблицы, графики, достаточность данных. Калькулятор есть.",
        how: "Прочитайте вопрос до таблицы, чтобы знать, что искать.",
      },
    ],
    checklist: [
      {
        when: "За неделю",
        items: ["Имя на mba.com как в паспорте", "Куплена доска нужного размера", "Официальный пробный тест пройден"],
      },
      {
        when: "За день",
        items: ["Проверка системы OnVUE пройдена", "Решён порядок секций", "Комната и стол готовы"],
      },
      {
        when: "Перед стартом",
        items: ["Паспорт рядом", "VPN и второй монитор отключены", "Телефон убран после регистрации"],
      },
    ],
    allowed: [
      "Белая доска до 30 × 50 см и до двух маркеров",
      "Экранная доска внутри теста",
      "Экранный калькулятор только в Data Insights",
    ],
    banned: ["Бумага и ручка", "Наушники, часы, телефон во время теста", "Второй монитор", "Выход из кадра вне перерыва"],
    registration: {
      prepare: ["Действующий паспорт", "Банковская карта", "Почта"],
      steps: [
        { title: "Создайте аккаунт на mba.com", text: "Имя точно как в паспорте.", press: "Create account" },
        { title: "Откройте запись", text: "Выберите GMAT Exam в кабинете.", press: "Schedule exam" },
        { title: "Выберите онлайн-экзамен", text: "Онлайн стоит $300. Сначала проверьте компьютер." },
        { title: "Выберите дату вместе с техническим специалистом", text: "Онлайн-экзамен доступен круглосуточно." },
        { title: "Оплатите", text: "Придёт письмо с деталями. Проверьте часовой пояс." },
      ],
      mistakes: ["Перенос в последние две недели за $180", "Доска больше разрешённой", "Рабочий ноутбук с корпоративной защитой"],
    },
    after: ["Предварительный балл виден сразу", "Официальный отчёт появится в кабинете mba.com", "Результат действует 5 лет"],
  },
  {
    id: "gre",
    short: "GRE",
    name: "GRE General Test",
    lead: "Онлайн-экзамен для магистратуры, PhD и многих MBA. Меньше двух часов.",
    facts: [
      { label: "Длительность", value: "≈ 1 ч 58 мин" },
      { label: "Результат", value: "8–10 дней" },
      { label: "Шкала", value: "260–340" },
      { label: "Действует", value: "5 лет" },
    ],
    site: "https://www.ets.org/gre",
    siteLabel: "ets.org/gre",
    pdf: "/pdf/ExamAssist-GRE.pdf",
    pricing: {
      currency: "$",
      baseLabel: "Тест",
      bases: [{ id: "gre", label: "GRE онлайн", price: 249 }],
      options: [],
      fees: [
        { label: "Перенос даты", value: "платный, не позже чем за 4 дня" },
        { label: "POWERPREP Online, 2 пробных теста", value: "бесплатно" },
        { label: "POWERPREP PLUS, тест с оценкой", value: "$44.95" },
      ],
      tip: "Два бесплатных теста POWERPREP ближе всего к реальному экзамену. Начните с них.",
    },
    apps: [
      {
        name: "ETS Secure Browser",
        device: "computer",
        when: "За 2–3 дня до экзамена",
        what: "Онлайн-GRE идёт только в этом браузере.",
        steps: [
          "Скачайте браузер со страницы GRE at Home",
          "Запустите внутри него Equipment Check",
          "Закройте программы удалённого доступа",
        ],
        url: "https://www.ets.org/gre/test-takers/general-test/test-day/at-home-test-day.html",
        urlLabel: "Страница ETS",
      },
      {
        name: "Телефон или планшет",
        device: "phone",
        when: "Репетиция за день",
        what: "Показать экран проктору и поставить второй камерой по инструкции на экране.",
        steps: ["Зарядите и освободите место", "Веб-камера должна показать комнату на 360°", "Уши видны весь тест"],
        url: "https://www.ets.org/gre/test-takers/general-test/test-day/at-home-test-day.html",
        urlLabel: "Правила ETS",
      },
    ],
    videos: [
      { id: "YLEEAtHY3fc", title: "Введение в GRE и план подготовки", source: "GregMat" },
      { id: "L_vHOjDnh6I", title: "Quant: с чего начать", source: "GRE Ninja" },
      { id: "NXxz2uAiACk", title: "Quant: арифметика и алгебра", source: "GRE Ninja" },
      { id: "ODcHjbeiftA", title: "Verbal: стратегия Text Completion", source: "GregMat" },
    ],
    links: [
      { title: "POWERPREP Online", note: "2 официальных пробных теста, бесплатно", url: "https://www.ets.org/gre/powerprep" },
      { title: "Подготовка от ETS", note: "Разбор секций и примеры вопросов", url: "https://www.ets.org/gre/prepare" },
    ],
    tasksTitle: "Секции",
    tasks: [
      { group: "Письмо", title: "Analytical Writing", meta: "1 эссе, 30 минут", text: "Аргумент по общей теме.", how: "3 минуты на план, 2 на проверку. Одна позиция, два-три примера." },
      { group: "Язык", title: "Verbal Reasoning", meta: "27 вопросов, 41 минута", text: "Чтение и слова в контексте.", how: "Придумайте своё слово для пропуска до чтения вариантов." },
      { group: "Математика", title: "Quantitative Reasoning", meta: "27 вопросов, 47 минут", text: "Школьная математика, калькулятор на экране.", how: "Проверяйте ноль, дробь и отрицательное число." },
    ],
    checklist: [
      { when: "За неделю", items: ["Имя в аккаунте ETS как в паспорте", "Тест POWERPREP пройден", "Secure Browser установлен"] },
      { when: "За день", items: ["Equipment Check пройден", "Готова доска или лист в прозрачном файле", "Комната и стол свободны"] },
      { when: "Перед стартом", items: ["Письмо со ссылкой At Home Check-In открыто за 15 минут", "Паспорт рядом", "Дверь закрыта, программы закрыты"] },
    ],
    allowed: ["Белая доска или лист в прозрачном файле, стираемый маркер", "Экранный калькулятор", "Религиозный головной убор, если уши видны"],
    banned: ["Наушники и маска", "Обычная бумага и ручка", "Незапланированные перерывы", "Программы удалённого доступа"],
    registration: {
      prepare: ["Действующий паспорт", "Банковская карта", "Почта"],
      steps: [
        { title: "Создайте аккаунт ETS", text: "Имя точно как в паспорте.", press: "Create account" },
        { title: "Начните запись", text: "Выберите GRE General Test.", press: "Register" },
        { title: "Выберите онлайн-экзамен", text: "Нажмите Test at home, это онлайн-экзамен.", press: "Test at home" },
        { title: "Выберите дату вместе с техническим специалистом", text: "Онлайн-экзамен доступен круглосуточно." },
        { title: "Оплатите $249", text: "В письме будет ссылка At Home Check-In. Войти к проктору можно только по ней." },
      ],
      mistakes: ["Искали вход к проктору в браузере, а не в письме", "Не проверили оборудование", "Опечатка в имени"],
    },
    after: ["Баллы Verbal и Quant видны сразу после теста", "Официальный результат через 8–10 дней", "Результат действует 5 лет"],
  },
];

/** PDF презентации: русский файл без суффикса, казахский с -KZ, английский с -EN. */
const SUFFIX: Record<string, string> = { kk: "-KZ", en: "-EN" };
export const deckPdf = (pdf: string, lang: string) => pdf.replace(".pdf", `${SUFFIX[lang] ?? ""}.pdf`);

export const getExams = (ids: string[]) => ids.map((id) => EXAMS.find((e) => e.id === id)!);

/* ---------- Подарок и партнёрство ---------- */

export const GIFT = {
  title: "Говори чище",
  titleLine2: "за 3 дня",
  subtitle: "Английское произношение по методу CLEAR",
  inside: [
    "Метод CLEAR: пять рычагов понятной речи",
    "Звуки, на которых спотыкаются русско- и казахоязычные",
    "Ритм, паузы и слитная речь",
    "План на 3 дня: утром, днём и вечером по 15 минут",
  ],
};

export const REFERRAL = {
  amount: "10 000 ₸",
  whatsappMessage: "Здравствуйте! Хочу стать партнёром ExamAssist и получать 10 000 ₸ за клиента.",
};
