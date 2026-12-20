/**
 * ВСЕ данные клиента — только здесь. Для нового клиента меняйте этот файл + фото в /public/images.
 */
export type Lang = "ru" | "kz";
export type L = Record<Lang, string>;

const wa = "77003205363";

export const client = {
  name: "New Smile Dental Clinic",
  shortName: "New Smile",
  city: { ru: "Семей", kz: "Семей" } as L,
  address: {
    ru: "г. Семей, ул. Панфилова, 82 (каб. 8–10)",
    kz: "Семей қ., Панфилов к-сі, 82 (8–10 кабинеттер)",
  } as L,
  phone: "+7 700 320 53 63",
  phoneHref: "tel:+77003205363",
  whatsapp: wa,
  instagram: "newsmile_semey",
  instagramUrl: "https://instagram.com/newsmile_semey",
  mapUrl: "https://2gis.kz/semey/firm/70000001079612699",
  accent: "#1E40AF",
  images: { logo: "/images/logo.png", hero: "/images/hero.jpg", doctor: "/images/doctor.jpg" },
  waMessage: {
    ru: "Здравствуйте! Хочу записаться на бесплатную консультацию.",
    kz: "Сәлеметсіз бе! Тегін кеңеске жазылғым келеді.",
  } as L,

  tagline: {
    ru: "Ваша улыбка в надёжных руках",
    kz: "Күлкіңіз сенімді қолдарда",
  } as L,
  subtitle: {
    ru: "Стоматология в Семее для детей и взрослых. Опытные врачи, современное оборудование.",
    kz: "Семейдегі балалар мен ересектерге арналған стоматология. Тәжірибелі дәрігерлер, заманауи жабдық.",
  } as L,
  trust: {
    ru: "Более 10 000 здоровых улыбок",
    kz: "10 000-нан астам сау күлкі",
  } as L,

  promo: {
    title: { ru: "Консультация и полный рентген зубов — БЕСПЛАТНО", kz: "Кеңес және тістің толық рентгені — ТЕГІН" } as L,
    note: { ru: "Акция для новых пациентов. Запишитесь в WhatsApp.", kz: "Жаңа пациенттерге арналған акция. WhatsApp-қа жазылыңыз." } as L,
  },

  installment: {
    title: { ru: "Рассрочка Kaspi 0-0-12", kz: "Kaspi 0-0-12 бөліп төлеу" } as L,
    text: {
      ru: "Лечите зубы сейчас, платите потом: 12 месяцев без переплат и первоначального взноса.",
      kz: "Тісіңізді қазір емдетіңіз, кейін төлеңіз: 12 ай бойы артық төлемсіз және алғашқы жарнасыз.",
    } as L,
    url: `https://wa.me/${wa}?text=${encodeURIComponent("Здравствуйте! Хочу узнать про рассрочку Kaspi 0-0-12.")}`,
  },

  prices: {
    title: { ru: "Прайс", kz: "Бағалар" } as L,
    items: [
      { name: { ru: "Лечение зубов", kz: "Тісті емдеу" } as L, price: { ru: "от 15 000 ₸", kz: "15 000 ₸-ден" } as L },
      { name: { ru: "Профессиональная чистка", kz: "Кәсіби тазалау" } as L, price: { ru: "от 15 000 ₸", kz: "15 000 ₸-ден" } as L },
      { name: { ru: "Металлокерамика", kz: "Металлокерамика" } as L, price: { ru: "25 000 ₸", kz: "25 000 ₸" } as L },
      { name: { ru: "Циркониевые коронки", kz: "Цирконий тәждер" } as L, price: { ru: "60 000 ₸", kz: "60 000 ₸" } as L },
      { name: { ru: "Детская стоматология", kz: "Балалар стоматологиясы" } as L, price: { ru: "по записи", kz: "алдын ала жазылу бойынша" } as L },
    ],
  },

  doctor: {
    name: { ru: "Қызырова Назерке Сансызбайқызы", kz: "Қызырова Назерке Сансызбайқызы" } as L,
    role: { ru: "Детский и взрослый стоматолог", kz: "Балалар мен ересектер стоматологы" } as L,
    exp: { ru: "Стаж 6+ лет", kz: "Тәжірибесі 6+ жыл" } as L,
    hours: { ru: "Пн–Пт 09:00–18:00", kz: "Дс–Жм 09:00–18:00" } as L,
  },

  schedule: [
    { day: { ru: "Пн–Пт", kz: "Дс–Жм" } as L, time: { ru: "09:00–19:00", kz: "09:00–19:00" } as L },
    { day: { ru: "Сб", kz: "Сб" } as L, time: { ru: "09:00–15:00", kz: "09:00–15:00" } as L },
    { day: { ru: "Вс", kz: "Жс" } as L, time: { ru: "Выходной", kz: "Демалыс" } as L },
  ],

  ui: {
    book: { ru: "Записаться в WhatsApp", kz: "WhatsApp-қа жазылу" } as L,
    doctorTitle: { ru: "Ваш врач", kz: "Сіздің дәрігеріңіз" } as L,
    contactsTitle: { ru: "Адрес и график", kz: "Мекенжай және жұмыс кестесі" } as L,
    route: { ru: "Маршрут в 2ГИС", kz: "2ГИС бойынша маршрут" } as L,
    call: { ru: "Позвонить", kz: "Қоңырау шалу" } as L,
    // /bio
    bioConsult: { ru: "Бесплатная консультация в WhatsApp", kz: "WhatsApp-та тегін кеңес" } as L,
    bioSite: { ru: "Сайт и прайс", kz: "Сайт және бағалар" } as L,
  },
};

export const waLink = (lang: Lang, text?: string) =>
  `https://wa.me/${client.whatsapp}?text=${encodeURIComponent(text ?? client.waMessage[lang])}`;
