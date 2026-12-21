/*
 * Весь контент гида ExamAssist для клиентов после брони.
 * Тексты меняйте здесь — страница соберётся сама.
 */

/* Контакты: заполните instagram / telegram — кнопки появятся сами. */
export const CONTACTS = {
  instagram: "", // например "https://instagram.com/examassist"
  telegram: "", // например "https://t.me/examassist"
  website: "https://examassist.org",
  websiteLabel: "examassist.org",
};

/* Страницы экзаменов: клиент выбирает одну из 4 кнопок на главной. */
export interface ExamPage {
  slug: string;
  logos: { src?: string; text?: string; alt: string }[];
  title: string;
  subtitle: string;
  exams: string[];
  speaking?: "det" | "toefl";
}

export const PAGES: ExamPage[] = [
  {
    slug: "toefl",
    logos: [{ src: "/logos/toefl.svg", alt: "TOEFL" }],
    title: "TOEFL",
    subtitle: "iBT · формат 2026",
    exams: ["toefl"],
    speaking: "toefl",
  },
  {
    slug: "duolingo",
    logos: [{ src: "/logos/duolingo-english-test.svg", alt: "Duolingo English Test" }],
    title: "Duolingo",
    subtitle: "English Test",
    exams: ["det"],
    speaking: "det",
  },
  {
    slug: "csca",
    logos: [{ src: "/logos/csca.png", alt: "CSCA" }],
    title: "CSCA",
    subtitle: "Поступление в Китай",
    exams: ["csca"],
  },
  {
    slug: "gmat-gre",
    logos: [
      { text: "GMAT", alt: "GMAT" },
      { text: "GRE", alt: "GRE" },
    ],
    title: "GMAT / GRE",
    subtitle: "MBA и магистратура",
    exams: ["gmat", "gre"],
  },
];

export const GIFT = {
  title: "Speak Clear",
  titleLine2: "in 21 Days",
  subtitleEn: "The Fast-Track Pronunciation Method",
  descriptionRu:
    "Авторская книга ExamAssist: как заметно улучшить английское произношение за короткий срок. Пошаговая система с упражнениями — от отдельных звуков до уверенной, естественной речи.",
  inside: [
    "Звуки, которые выдают акцент: TH, L/R, W/V",
    "Ударение в словах и фразах",
    "Интонация вопроса и утверждения",
    "Слитная речь (linked speech)",
    "Shadowing: план на 21 день",
    "Упражнения для Speaking на TOEFL и Duolingo",
  ],
  whatsappMessage: "Здравствуйте! Хочу получить подарок — книгу «Speak Clear in 21 Days».",
};

export const REFERRAL = {
  amount: "10 000 ₸",
  steps: [
    "Расскажите о ExamAssist друзьям и знакомым",
    "Человек приходит к нам по вашей рекомендации",
    "Вы получаете 10 000 ₸ за каждого клиента",
  ],
  whatsappMessage: "Здравствуйте! Хочу стать партнёром ExamAssist и получать 10 000 ₸ за клиентов.",
};

export const STATS = [
  { value: "800+", label: "успешных кейсов" },
  { value: "100%", label: "результативность" },
  { value: "5 лет", label: "на рынке" },
  { value: "8.5", label: "IELTS у наших специалистов" },
];

export interface Video {
  title: string;
  note: string;
  url: string;
}

export interface Exam {
  id: string;
  name: string;
  short: string;
  badge: string;
  stats: { value: string; label: string }[];
  sections: string[];
  note: string;
  officialUrl: string;
  officialLabel: string;
  videos: Video[];
  checklist: { title: string; text: string }[];
}

const COMMON_CHECK = {
  passport: {
    title: "Паспорт или удостоверение личности",
    text: "обязательно — без документа экзамен не начнётся. Данные должны совпадать с регистрацией.",
  },
  internet: {
    title: "Стабильный интернет",
    text: "желательно проводное подключение или сильный Wi‑Fi.",
  },
  hardware: {
    title: "Компьютер, камера, микрофон",
    text: "проверьте заранее, что всё работает.",
  },
  desk: {
    title: "Чистый стол",
    text: "уберите всё лишнее — только ноутбук и подставка для телефона.",
  },
  phone: {
    title: "Телефон заряжен минимум на 80%",
    text: "он используется как вторая камера.",
  },
  clothes: {
    title: "Тёмная одежда с закрытой шеей",
    text: "стандартное требование прокторинга.",
  },
};

export const EXAMS: Exam[] = [
  {
    id: "det",
    name: "Duolingo English Test",
    short: "Duolingo",
    badge: "10–160 баллов",
    stats: [
      { value: "$70", label: "стоимость" },
      { value: "~1 час", label: "длительность" },
      { value: "48 ч", label: "результаты" },
      { value: "2 года", label: "срок действия" },
    ],
    sections: ["Vocabulary", "Reading", "Listening", "Writing", "Speaking"],
    note: "DET — современная альтернатива IELTS. Сдаётся полностью онлайн из дома, задания подстраиваются под ваш уровень по ходу теста. Принимается университетами США, Канады, Великобритании и других стран.",
    officialUrl: "https://englishtest.duolingo.com",
    officialLabel: "englishtest.duolingo.com",
    videos: [
      { title: "Содержимое экзамена DET", note: "Что вас ждёт на экзамене", url: "https://youtu.be/VttOg1fbsa8" },
      { title: "Установка телефона (прокторинг)", note: "Как правильно разместить камеру", url: "https://youtu.be/iUoD3HtkZco" },
      { title: "Сканирование комнаты", note: "Как показать комнату оператору", url: "https://youtu.be/drzzC6fzO9c" },
      { title: "Сканирование ушей", note: "Важный момент прокторинга", url: "https://youtu.be/DnDQVrzWhxg" },
    ],
    checklist: [
      COMMON_CHECK.passport,
      { title: "Приложение Duolingo English Test", text: "скачайте на компьютер заранее." },
      COMMON_CHECK.phone,
      COMMON_CHECK.clothes,
      COMMON_CHECK.internet,
      COMMON_CHECK.desk,
      COMMON_CHECK.hardware,
    ],
  },
  {
    id: "toefl",
    name: "TOEFL iBT",
    short: "TOEFL",
    badge: "Шкала 1–6 (+ 0–120)",
    stats: [
      { value: "1–6", label: "новая шкала с 2026" },
      { value: "до ~2 ч", label: "длительность" },
      { value: "~3 дня", label: "результаты" },
      { value: "2 года", label: "срок действия" },
    ],
    sections: ["Reading", "Listening", "Writing", "Speaking"],
    note: "С 21 января 2026 года TOEFL iBT идёт в обновлённом формате: тест стал адаптивным и короче, появились новые задания, а баллы выставляются по шкале 1–6 (CEFR). Два года в отчёте также показывают привычные 0–120.",
    officialUrl: "https://www.ets.org/toefl",
    officialLabel: "ets.org/toefl",
    videos: [
      { title: "Правила и рекомендации TOEFL", note: "Общий обзор перед экзаменом", url: "https://youtu.be/xPvzUh3vu2k" },
      { title: "Установка приложения TOEFL", note: "Технические шаги перед экзаменом", url: "https://www.youtube.com/watch?v=2LA5j2AI8PE" },
      { title: "Проверка личности", note: "Верификация перед стартом", url: "https://www.youtube.com/watch?v=c4CLkfr9J-k" },
      { title: "Настройка второй камеры", note: "Как правильно установить телефон", url: "https://www.youtube.com/watch?v=vXJao7t2px0" },
      { title: "Ошибки, которые нельзя повторять", note: "Обязательно изучите до экзамена", url: "https://www.youtube.com/watch?v=oy2fh-Rhm0E" },
    ],
    checklist: [
      COMMON_CHECK.passport,
      { title: "Регистрация через ETS", text: "должна быть подтверждена в личном кабинете." },
      { title: "Верификация через телефон", text: "пройдите за 24 часа до экзамена." },
      COMMON_CHECK.clothes,
      COMMON_CHECK.phone,
      COMMON_CHECK.hardware,
      COMMON_CHECK.internet,
      COMMON_CHECK.desk,
    ],
  },
  {
    id: "gmat",
    name: "GMAT",
    short: "GMAT",
    badge: "205–805 баллов",
    stats: [
      { value: "$275 / $300", label: "центр / онлайн" },
      { value: "2 ч 15 мин", label: "длительность" },
      { value: "сразу", label: "неофициальный балл" },
      { value: "5 лет", label: "срок действия" },
    ],
    sections: ["Quantitative Reasoning", "Verbal Reasoning", "Data Insights"],
    note: "GMAT (бывшая Focus Edition) — экзамен для поступления на MBA и бизнес-магистратуры. Три секции по 45 минут, все три влияют на итоговый балл. Эссе (AWA) и геометрии больше нет. Можно сдавать онлайн или в тестовом центре.",
    officialUrl: "https://www.mba.com",
    officialLabel: "mba.com",
    videos: [],
    checklist: [
      COMMON_CHECK.passport,
      { title: "Регистрация на mba.com", text: "проверьте дату, время и формат — онлайн или центр." },
      { title: "Онлайн-формат: доска для заметок", text: "заранее узнайте на mba.com, какие доски и маркеры разрешены." },
      COMMON_CHECK.hardware,
      COMMON_CHECK.internet,
      COMMON_CHECK.desk,
    ],
  },
  {
    id: "gre",
    name: "GRE General Test",
    short: "GRE",
    badge: "260–340 баллов",
    stats: [
      { value: "$249", label: "стоимость" },
      { value: "~1 ч 58 мин", label: "длительность" },
      { value: "8–10 дней", label: "официальные результаты" },
      { value: "5 лет", label: "срок действия" },
    ],
    sections: ["Verbal Reasoning", "Quantitative Reasoning", "Analytical Writing"],
    note: "GRE нужен для магистратуры и PhD. Verbal и Quant оцениваются от 130 до 170 каждая, Analytical Writing — от 0 до 6. Сдаётся дома с онлайн-прокторингом или в тестовом центре.",
    officialUrl: "https://www.ets.org/gre",
    officialLabel: "ets.org/gre",
    videos: [],
    checklist: [
      COMMON_CHECK.passport,
      { title: "Регистрация через ETS", text: "проверьте дату и формат в личном кабинете." },
      { title: "GRE at Home: требования к комнате", text: "тихое, хорошо освещённое помещение, сидеть за столом — не на кровати." },
      COMMON_CHECK.hardware,
      COMMON_CHECK.internet,
      COMMON_CHECK.desk,
    ],
  },
  {
    id: "csca",
    name: "CSCA",
    short: "CSCA",
    badge: "0–100 за предмет",
    stats: [
      { value: "450 / 700 ¥", label: "1 предмет / 2 и более" },
      { value: "60–90 мин", label: "на предмет" },
      { value: "до 10 дней", label: "результаты" },
      { value: "тест", label: "только выбор ответа" },
    ],
    sections: [
      "Профессиональный китайский (гуманитарный / STEM)",
      "Математика",
      "Физика",
      "Химия",
    ],
    note: "CSCA (China Scholastic Competency Assessment) — экзамен для иностранцев, поступающих на бакалавриат в Китай, в том числе на стипендию правительства Китая. Математику, физику и химию можно сдавать на китайском или английском (48 вопросов, 60 минут), профессиональный китайский — 80 вопросов, 90 минут. Калькулятор не разрешён. Какие предметы сдавать, решает ваш университет.",
    officialUrl: "https://www.csca.cn",
    officialLabel: "csca.cn",
    videos: [],
    checklist: [
      COMMON_CHECK.passport,
      { title: "Список предметов от университета", text: "уточните, какие предметы и на каком языке требует ваша программа." },
      { title: "Регистрация на официальном сайте CSCA", text: "проверьте дату и формат — дома онлайн или в центре." },
      { title: "Без калькулятора", text: "тренируйте устный счёт и вычисления на бумаге заранее." },
      COMMON_CHECK.hardware,
      COMMON_CHECK.internet,
      COMMON_CHECK.desk,
    ],
  },
];

export const RULES = [
  { title: "Камера", text: "вы всегда в центре кадра." },
  { title: "Лицо", text: "уши, глаза и рот открыты — не закрывайте их волосами или руками." },
  { title: "Взгляд", text: "не отводите глаза от экрана ноутбука." },
  { title: "Движения", text: "не смотрите по сторонам и вниз." },
  { title: "Тишина", text: "не издавайте звуков и не шепчите до начала speaking-задания." },
  { title: "Без записей", text: "заметки на бумаге запрещены, если правила экзамена прямо их не разрешают." },
  { title: "Без аксессуаров", text: "снимите часы, серьги и украшения." },
  { title: "Камеру не закрывать", text: "ничем и никогда." },
  { title: "В комнате только вы", text: "во время теста рядом не должно быть других людей." },
  { title: "Внимание", text: "не отвлекайтесь и не выходите из кадра до окончания теста." },
];

export const BEFORE = [
  "Настраиваем технику: компьютер, камеры, микрофон, подставку для телефона.",
  "Проверяем интернет и рабочее место по требованиям вашего экзамена.",
  "Проводим пробный прогон всех разделов в формате экзамена.",
  "Объясняем формат вопросов, стратегию ответов и процедуру прокторинга.",
];

export const AFTER: Record<string, { label: string; value: string }[]> = {
  det: [
    { label: "Результаты", value: "в течение 48 часов" },
    { label: "Срок действия", value: "2 года" },
    { label: "Отправка в вузы", value: "бесплатно" },
  ],
  toefl: [
    { label: "Результаты", value: "около 3 дней" },
    { label: "Шкала", value: "1–6 (+ 0–120)" },
    { label: "Срок действия", value: "2 года" },
  ],
  gmat: [
    { label: "Неофициальный балл", value: "сразу после теста" },
    { label: "Срок действия", value: "5 лет" },
  ],
  gre: [
    { label: "Официальные результаты", value: "через 8–10 дней" },
    { label: "Срок действия", value: "5 лет" },
  ],
  csca: [
    { label: "Результаты", value: "в течение 10 рабочих дней" },
    { label: "Баллы", value: "0–100 за каждый предмет" },
  ],
};

/* ---------- Speaking & Writing ---------- */

export const DET_AI = [
  { icon: "🎯", title: "Чёткость звуков", text: "Произносите ясно каждое слово." },
  { icon: "⏱", title: "Средний темп речи", text: "Не слишком быстро и не слишком медленно." },
  { icon: "🔄", title: "Непрерывность речи", text: "Говорите без длинных пауз — оценка выше." },
];

export const DET_TASKS = [
  {
    title: "Опишите картинку — 30 секунд",
    text: "Вам показывают фотографию — опишите, что видите. Сначала общее, затем детали.",
    hintLabel: "Шаблон",
    hint: "“In this picture I can see… There is / There are… In the background… It looks like…”",
  },
  {
    title: "Повторите предложение — точно",
    text: "Вы слышите фразу и повторяете её дословно. ИИ сравнивает вашу речь с оригиналом.",
    hintLabel: "Совет",
    hint: "Слушайте ритм и интонацию, а не только слова. Повторяйте с той же мелодикой.",
  },
  {
    title: "Ответьте на вопрос — 20 секунд",
    text: "Личный вопрос о вашей жизни, предпочтениях или мнении. Правильного ответа нет — важна речь.",
    hintLabel: "Структура",
    hint: "Мнение (3 сек) → причина (10 сек) → пример из жизни (7 сек)",
  },
];

export const TOEFL_TASKS = [
  {
    part: "Speaking",
    title: "Listen and Repeat",
    text: "Слушаете короткие фразы и повторяете их как можно точнее. Важны произношение, ритм и интонация.",
    hint: "Тренируйте shadowing: повторяйте за диктором с задержкой в полсекунды.",
  },
  {
    part: "Speaking",
    title: "Take an Interview",
    text: "Отвечаете на вопросы интервьюера на повседневные и учебные темы.",
    hint: "Мнение → причина → пример. Говорите полными предложениями, без длинных пауз.",
  },
  {
    part: "Writing",
    title: "Build a Sentence",
    text: "Собираете грамматически верное предложение из предложенных слов.",
    hint: "Сначала найдите подлежащее и сказуемое, затем расставьте остальное.",
  },
  {
    part: "Writing",
    title: "Write an Email",
    text: "Пишете письмо по ситуации: просьба, жалоба, предложение.",
    hint: "Приветствие → цель письма → 2–3 пункта → вежливое завершение.",
  },
  {
    part: "Writing",
    title: "Academic Discussion",
    text: "Пишете свой ответ в учебной онлайн-дискуссии.",
    hint: "Чётко займите позицию и добавьте аргумент, которого нет у других участников.",
  },
];





export const TYPING_URL = "https://blindtyping.com";


/* ---------- Официальная подготовка (по экзаменам) ---------- */

export interface PrepLink {
  title: string;
  note: string;
  url: string;
  kind: "video" | "official";
  free?: boolean;
}

export const PREP: Record<string, PrepLink[]> = {
  det: [
    { kind: "video", title: "Содержимое экзамена DET", note: "Что вас ждёт на экзамене", url: "https://youtu.be/VttOg1fbsa8" },
    { kind: "video", title: "Установка телефона", note: "Как правильно разместить вторую камеру", url: "https://youtu.be/iUoD3HtkZco" },
    { kind: "video", title: "Сканирование комнаты", note: "Как показать комнату оператору", url: "https://youtu.be/drzzC6fzO9c" },
    { kind: "video", title: "Сканирование ушей", note: "Важный момент прокторинга", url: "https://youtu.be/DnDQVrzWhxg" },
    { kind: "official", title: "Официальный сайт Duolingo English Test", note: "Описание теста, требования, покупка", url: "https://englishtest.duolingo.com" },
  ],
  toefl: [
    { kind: "video", title: "Правила и рекомендации TOEFL", note: "Общий обзор перед экзаменом", url: "https://youtu.be/xPvzUh3vu2k" },
    { kind: "video", title: "Установка приложения TOEFL", note: "Технические шаги перед экзаменом", url: "https://www.youtube.com/watch?v=2LA5j2AI8PE" },
    { kind: "video", title: "Проверка личности", note: "Верификация перед стартом", url: "https://www.youtube.com/watch?v=c4CLkfr9J-k" },
    { kind: "video", title: "Настройка второй камеры", note: "Как правильно установить телефон", url: "https://www.youtube.com/watch?v=vXJao7t2px0" },
    { kind: "video", title: "Ошибки, которые нельзя повторять", note: "Изучите до экзамена", url: "https://www.youtube.com/watch?v=oy2fh-Rhm0E" },
    { kind: "official", title: "Официальная подготовка TOEFL", note: "Материалы и практика от ETS", url: "https://www.ets.org/toefl/test-takers/ibt/prepare.html" },
  ],
  gmat: [
    { kind: "official", free: true, title: "GMAT Official Starter Kit", note: "70 реальных вопросов + 2 полных пробных экзамена", url: "https://www.mba.com/gmatfocusprep" },
    { kind: "official", free: true, title: "Official Practice Exams 1 и 2", note: "Тот же алгоритм, тайминг и шкала, что на экзамене", url: "https://mba.com/exams-and-exam-prep/gmat-exam-prep/gmat-official-practice-exams-and-questions" },
    { kind: "official", title: "Вся официальная подготовка GMAT", note: "Official Guide, банки вопросов, экзамены 3–6", url: "https://www.mba.com/prep-for-the-exam" },
  ],
  gre: [
    { kind: "official", free: true, title: "POWERPREP Online", note: "2 бесплатных пробных теста в формате GRE", url: "https://www.ets.org/gre/powerprep" },
    { kind: "official", title: "Официальная подготовка GRE", note: "Разбор секций, примеры вопросов и эссе", url: "https://www.ets.org/gre/prepare" },
  ],
  csca: [
    { kind: "official", title: "Официальный сайт CSCA", note: "Даты сессий, предметы, регистрация и результаты", url: "https://www.csca.cn" },
  ],
};

/* ---------- Регистрация и покупка экзамена ---------- */

export interface RegStep {
  title: string;
  text: string;
  tip?: string;
}

export interface Registration {
  examId: string;
  name: string;
  url: string;
  urlLabel: string;
  prepare: string[];
  steps: RegStep[];
  mistakes: string[];
}

export const REGISTRATION: Record<string, Registration[]> = {
  duolingo: [
    {
      examId: "det",
      name: "Duolingo English Test",
      url: "https://englishtest.duolingo.com",
      urlLabel: "englishtest.duolingo.com",
      prepare: ["Паспорт", "Банковская карта для оплаты", "Компьютер с камерой и микрофоном", "Телефон (вторая камера)"],
      steps: [
        { title: "Откройте официальный сайт", text: "Перейдите на englishtest.duolingo.com и нажмите Get started / Sign up.", tip: "Вводите адрес вручную — остерегайтесь поддельных сайтов." },
        { title: "Создайте аккаунт", text: "Зарегистрируйтесь через почту или Google. Имя указывайте латиницей — точно как в паспорте." },
        { title: "Купите тест", text: "Нажмите Buy test, оплатите $70 банковской картой. Квитанция придёт на почту." },
        { title: "Установите приложение", text: "Скачайте официальное приложение Duolingo English Test на компьютер и проверьте камеру, микрофон и звук." },
        { title: "Пройдите тест в удобное время", text: "Дату выбирать не нужно — тест сдаётся в любое время, когда вы готовы." },
        { title: "Получите результат", text: "Результат приходит примерно через 48 часов. Отправка баллов в университеты — из личного кабинета." },
      ],
      mistakes: ["Имя в аккаунте не совпадает с паспортом", "Покупка теста на неофициальном сайте", "Не проверили технику до начала"],
    },
  ],
  toefl: [
    {
      examId: "toefl",
      name: "TOEFL iBT",
      url: "https://www.ets.org/mytoefl",
      urlLabel: "ets.org/mytoefl",
      prepare: ["Паспорт", "Банковская карта (Visa / Mastercard)", "Электронная почта", "Компьютер для Home Edition"],
      steps: [
        { title: "Создайте ETS-аккаунт", text: "Зайдите на ets.org/mytoefl и нажмите Create account. Имя и дата рождения — точно как в паспорте, латиницей." },
        { title: "Начните регистрацию", text: "В личном кабинете выберите Register for a test → TOEFL iBT." },
        { title: "Выберите формат", text: "Home Edition (из дома) или тестовый центр. Для Home Edition проверьте требования к компьютеру и комнате." },
        { title: "Выберите дату и время", text: "Выберите свободный слот в календаре. Популярные даты разбирают заранее — бронируйте за 2–3 недели." },
        { title: "Оплатите", text: "Оплатите картой. Стоимость зависит от страны — итог виден перед оплатой." },
        { title: "Проверьте подтверждение", text: "На почту придёт письмо с датой и инструкциями. Пройдите проверки, которые ETS просит выполнить до экзамена." },
      ],
      mistakes: ["Опечатка в имени — с ней не допустят к экзамену", "Не прошли проверку оборудования для Home Edition", "Оставили бронь на последний момент"],
    },
  ],
  "gmat-gre": [
    {
      examId: "gmat",
      name: "GMAT",
      url: "https://www.mba.com",
      urlLabel: "mba.com",
      prepare: ["Паспорт", "Банковская карта", "Электронная почта"],
      steps: [
        { title: "Создайте аккаунт на mba.com", text: "Нажмите Sign in / Register и заполните профиль. Имя — точно как в паспорте." },
        { title: "Выберите Schedule the exam", text: "В личном кабинете перейдите к записи на GMAT." },
        { title: "Выберите формат", text: "Онлайн из дома ($300) или тестовый центр ($275)." },
        { title: "Выберите дату и время", text: "Выберите удобный слот. Для центра — ближайший город." },
        { title: "Оплатите и получите подтверждение", text: "После оплаты придёт письмо с деталями записи." },
      ],
      mistakes: ["Имя в профиле не совпадает с паспортом", "Не проверили требования к онлайн-формату"],
    },
    {
      examId: "gre",
      name: "GRE",
      url: "https://www.ets.org/mygre",
      urlLabel: "ets.org/mygre",
      prepare: ["Паспорт", "Банковская карта", "Электронная почта"],
      steps: [
        { title: "Создайте ETS-аккаунт", text: "На ets.org/mygre нажмите Create account. Имя — точно как в паспорте." },
        { title: "Выберите Register / Find test centers", text: "Выберите GRE General Test." },
        { title: "Выберите формат", text: "GRE at Home или тестовый центр." },
        { title: "Выберите дату и время", text: "Выберите свободный слот." },
        { title: "Оплатите $249", text: "После оплаты придёт подтверждение на почту." },
      ],
      mistakes: ["Опечатка в имени", "Не проверили требования GRE at Home к комнате и компьютеру"],
    },
  ],
  csca: [
    {
      examId: "csca",
      name: "CSCA",
      url: "https://www.csca.cn",
      urlLabel: "csca.cn",
      prepare: [
        "Загранпаспорт — единственный принимаемый документ",
        "Цифровое фото на белом фоне",
        "Личная почта (один аккаунт = один кандидат)",
        "Карта, WeChat Pay или Alipay",
      ],
      steps: [
        { title: "Узнайте требования университета", text: "Уточните, какие предметы и на каком языке нужны вашей программе.", tip: "Математику, физику и химию можно сдавать на китайском или английском." },
        { title: "Создайте аккаунт на csca.cn", text: "Нажмите Sign Up вверху сайта (переключатель китайский / английский — рядом). Используйте личную почту, которой будете пользоваться долго." },
        { title: "Заполните профиль", text: "Имя — точно как в загранпаспорте. Загрузите фото по требованиям сайта." },
        { title: "Выберите предметы и сессию", text: "Отметьте нужные предметы, язык и дату сессии. Даты регистрации публикуются на главной странице csca.cn." },
        { title: "Оплатите", text: "450 ¥ за один предмет или 700 ¥ за два и более — картой, WeChat Pay или Alipay." },
        { title: "Скачайте допуск", text: "После подтверждения скачайте admission ticket и сохраните подтверждение оплаты." },
      ],
      mistakes: ["Регистрация на неофициальном сайте", "Имя не совпадает с паспортом", "Пропустили окно регистрации"],
    },
  ],
};

/* ---------- Правила прокторинга (общая страница) ---------- */

export const PROCTOR = {
  wear: [
    { icon: "👕", title: "Тёмная одежда", text: "Однотонная, с закрытой шеей." },
    { icon: "👂", title: "Открытые уши", text: "Волосы убраны, уши видны камере." },
    { icon: "⌚", title: "Без аксессуаров", text: "Снимите часы, серьги, украшения." },
    { icon: "🧢", title: "Без головных уборов", text: "Кроме религиозных — по правилам экзамена." },
  ],
  need: [
    { icon: "🪪", title: "Паспорт", text: "Оригинал, данные совпадают с регистрацией." },
    { icon: "💻", title: "Компьютер", text: "Камера, микрофон, динамики — проверены заранее." },
    { icon: "📱", title: "Телефон", text: "Заряд от 80% — если нужна вторая камера." },
    { icon: "📶", title: "Интернет", text: "Проводной или сильный Wi‑Fi." },
    { icon: "🚪", title: "Комната", text: "Тихая, закрытая дверь, хороший свет." },
    { icon: "🧹", title: "Чистый стол", text: "Только ноутбук и подставка для телефона." },
  ],
  rules: [
    { icon: "🎯", title: "В центре кадра", text: "Вы всё время видны камере." },
    { icon: "👀", title: "Взгляд на экран", text: "Не смотрите по сторонам и вниз." },
    { icon: "🤫", title: "Тишина", text: "Не говорите и не шепчите вне speaking-заданий." },
    { icon: "📝", title: "Без записей", text: "Если правила экзамена прямо их не разрешают." },
    { icon: "🙈", title: "Камеру не закрывать", text: "Ничем и никогда." },
    { icon: "🧍", title: "Вы один в комнате", text: "Рядом не должно быть других людей." },
    { icon: "🚫", title: "Не выходить из кадра", text: "До окончания теста." },
    { icon: "✋", title: "Руки и лицо открыты", text: "Не закрывайте рот, глаза и уши." },
  ],
};
