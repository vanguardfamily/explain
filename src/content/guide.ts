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
  title: string;
  subtitle: string;
  exams: string[];
  speaking?: "det" | "toefl";
}

export const PAGES: ExamPage[] = [
  {
    slug: "toefl",
    title: "TOEFL",
    subtitle: "iBT · формат 2026",
    exams: ["toefl"],
    speaking: "toefl",
  },
  {
    slug: "duolingo",
    title: "Duolingo",
    subtitle: "English Test",
    exams: ["det"],
    speaking: "det",
  },
  {
    slug: "csca",
    title: "CSCA",
    subtitle: "Поступление в Китай",
    exams: ["csca"],
  },
  {
    slug: "gmat-gre",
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

export const PRONUNCIATION = [
  {
    mistake: "Звук /TH/ как /d/ или /t/ — «ze, dis, tink»",
    fix: "Прижмите язык к зубам: /ð/ — с голосом (the, this), /θ/ — без голоса (think, three).",
  },
  {
    mistake: "Путаница /L/ и /R/ — light/right, rice/lice",
    fix: "/L/ — кончик языка у зубов. /R/ — язык ничего не касается и загибается назад. Практика: «really late» × 10.",
  },
  {
    mistake: "«Проглатывание» конца слова — thin(k), tha(t), goo(d)",
    fix: "Произносите последний согласный чётко: thinK, thaT, gooD. Замедлитесь на финале.",
  },
  {
    mistake: "Слишком быстрая речь — проверяющий не понимает",
    fix: "Оптимум — 130–150 слов в минуту. Чёткость важнее скорости. Делайте паузы между фразами.",
  },
];

export const CONNECTORS = [
  { group: "Добавление", words: ["In addition,", "Furthermore,", "Moreover,"] },
  { group: "Противопоставление", words: ["On the other hand,", "However,", "In contrast,"] },
  { group: "Причина / следствие", words: ["As a result,", "Therefore,", "Consequently,"] },
  { group: "Пример / вывод", words: ["For instance,", "In conclusion,", "To sum up,"] },
];

export const TIPS = [
  { title: "Техника shadowing", text: "Слушайте подкаст или TED Talk и сразу повторяйте с задержкой 0,5 секунды. Лучшие материалы: NPR, BBC 6 Minute English, TED‑Ed. 10 минут в день — разница через 2 недели." },
  { title: "Записывайте себя", text: "Запишитесь на диктофон и прослушайте через 30 минут: какие звуки неправильные, где лишние паузы, сколько раз говорите «um». Записывайте прогресс каждые 3 дня." },
  { title: "Linked speech — говорите слитно", text: "“want to” → “wanna”, “going to” → “gonna”, “kind of” → “kinda”. В естественной речи слова сливаются — это повышает оценку за беглость." },
  { title: "Вместо «um» — пауза", text: "Слова-паразиты выдают неуверенность. Замените их паузой 0,5–1 секунды или фразами “Well…”, “Let me think about that…”, “That’s an interesting question…”." },
  { title: "Структура короткого ответа", text: "Пара секунд на мысль → мнение → аргумент → пример → короткий вывод. Не превышайте отведённое время." },
  { title: "Алгоритм Duolingo", text: "ИИ оценивает чёткость, темп и непрерывность. Продолжаете говорить без пауз — оценка растёт. Паузы и заминки ИИ считывает как неуверенность." },
  { title: "Техника дыхания", text: "Вдох — только между фразами: “I believe / that studying abroad / is incredibly beneficial / because it broadens your perspective.” Дышите животом." },
  { title: "Тренируйтесь у зеркала", text: "Наблюдение за губами и языком ускоряет постановку звуков. Включите видео “American accent” и повторяйте движения — так формируется моторная память." },
  { title: "Один целевой акцент", text: "Американский: CNN, NPR, TED‑Ed. Британский: BBC News, British Council. Выберите одного диктора и не смешивайте акценты." },
  { title: "Интонация", text: "В вопросе голос повышается ↗ в конце, в утверждении — понижается ↘. Слушайте подкасты и обращайте внимание на мелодику фраз." },
  { title: "Ударение в словах", text: "Двусложные существительные — ударение на 1‑й слог: PREsent, TAble. Глаголы — на 2‑й: preSENT, reCORD. Практика: PERfect (прил.) vs perFECT (гл.)." },
  { title: "Темп 130–150 слов/мин", text: "Слишком быстро — непонятно, слишком медленно — низкий балл. Произнесите “The quick brown fox jumps over the lazy dog” и засеките: цель — 8–10 раз в минуту." },
  { title: "Транскрипция (МФА)", text: "Записывайте транскрипцию новых слов: word /wɜːrd/, though /ðoʊ/, through /θruː/. Cambridge Dictionary и Merriam‑Webster показывают её, Forvo — живое произношение." },
  { title: "5 минут в день — минимум", text: "Повторяйте слова, пока чистите зубы, слушайте подкаст на прогулке, перед сном — пара заданий. 5 минут лучше, чем ноль." },
  { title: "За 24 часа до экзамена", text: "Не перегружайтесь — отдохните. Утром поговорите по‑английски 5 минут, чтобы разогреться. Проверьте микрофон. На первом задании — вдох и спокойствие." },
];

export const APPS = [
  { icon: "🎙", name: "ELSA Speak", text: "ИИ проверяет произношение", url: "https://elsaspeak.com" },
  { icon: "🗣", name: "Speechling", text: "Тренер отвечает голосом", url: "https://speechling.com" },
  { icon: "🔍", name: "YouGlish", text: "Произношение из YouTube", url: "https://youglish.com" },
  { icon: "🌍", name: "Forvo", text: "Живое произношение людей", url: "https://forvo.com" },
];

export const TYPING_URL = "https://blindtyping.com";
