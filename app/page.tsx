"use client";

import { useState } from "react";

type Lang = "ru" | "tj";
type OrderStep = "details" | "payment" | "city";

const whatsappNumber = "992904044474";
const dushanbeCityNumber = "904044474";
const instagramDirect = "https://ig.me/m/orzustory.tj";

const products = [
  {
    name: "JOYNAMAZ BEIGE",
    color: { ru: "Бежевый", tj: "Бежӣ" },
    image: "IMG-20270101-WA5828.jpg",
    description: {
      ru: "Спокойный бежевый оттенок с цветочным дизайном.",
      tj: "Ҷойнамози зебо бо ранги бежӣ.",
    },
    hex: "#D8C49D",
  },
  {
    name: "JOYNAMAZ SKY",
    color: { ru: "Голубой", tj: "Осмонӣ" },
    image: "IMG-20270101-WA6384.jpg",
    description: {
      ru: "Нежный голубой оттенок с декоративным оформлением.",
      tj: "Ҷойнамози нозук бо ранги осмонӣ.",
    },
    hex: "#A9D2E0",
  },
  {
    name: "JOYNAMAZ PINK",
    color: { ru: "Розовый", tj: "Гулобӣ" },
    image: "IMG-20270101-WA6271.jpg",
    description: {
      ru: "Утончённый розовый джойнамаз.",
      tj: "Ҷойнамози зебо бо ранги гулобӣ.",
    },
    hex: "#EBA6B5",
  },
  {
    name: "JOYNAMAZ LILAC",
    color: { ru: "Сиреневый", tj: "Бунафш" },
    image: "IMG-20270101-WA5912.jpg",
    description: {
      ru: "Элегантный сиреневый джойнамаз.",
      tj: "Ҷойнамози зебои бунафш.",
    },
    hex: "#A77BB5",
  },
  {
    name: "JOYNAMAZ BLACK",
    color: { ru: "Чёрный", tj: "Сиёҳ" },
    image: "IMG-20270101-WA7963.jpg",
    description: {
      ru: "Классический тёмный вариант коллекции.",
      tj: "Ҷойнамози классикӣ бо ранги сиёҳ.",
    },
    hex: "#171717",
  },
  {
    name: "JOYNAMAZ MILK",
    color: { ru: "Молочный", tj: "Ширранг" },
    image: "IMG-20270101-WA8721.jpg",
    description: {
      ru: "Мягкий молочный оттенок.",
      tj: "Ҷойнамози зебо бо ранги ширранг.",
    },
    hex: "#F4EBDD",
  },
  {
    name: "JOYNAMAZ BLUE",
    color: { ru: "Синий", tj: "Кабуд" },
    image: "IMG-20270101-WA9076.jpg",
    description: {
      ru: "Изящный джойнамаз в синем оттенке.",
      tj: "Ҷойнамози зебо бо ранги кабуд.",
    },
    hex: "#527DA5",
  },
];

const translations = {
  ru: {
    catalog: "КАТАЛОГ",
    heroLabel: "КРАСОТА • ТРАДИЦИИ • ЗАБОТА",
    heroTitle: "Особенные вещи для особенных моментов.",
    heroText: "ORZU STORY — пространство красивых и продуманных вещей для поклонения, подарков и повседневной жизни.",
    choose: "ВЫБРАТЬ ДЖОЙНАМАЗ",
    collection: "КОЛЛЕКЦИЯ ORZU STORY",
    ourProducts: "НАША ПРОДУКЦИЯ",
    catalogTitle: "Каталог ORZU STORY",
    prayerMats: "Джойнамазы",
    prayerDescription: "Коллекция ковриков для намаза.",
    viewProducts: "СМОТРЕТЬ ТОВАРЫ →",
    tasbehs: "Тасбехи",
    tasbehDescription: "Аксессуары для ежедневного зикра.",
    gifts: "Подарочные наборы",
    giftDescription: "Особенные подарки для близких.",
    soon: "СКОРО",
    firstCollection: "ПЕРВАЯ КОЛЛЕКЦИЯ",
    mats: "КОВРИКИ ДЛЯ НАМАЗА",
    collectionText: "Выберите понравившийся цвет, изучите фотографию и оформите заказ прямо на сайте.",
    size: "Размер",
    material: "Материал",
    price: "Цена",
    pending: "Уточняется",
    order: "ЗАКАЗАТЬ",
    why: "ПОЧЕМУ ORZU STORY",
    care: "Забота в каждой детали",
    delivery: "Доставка",
    deliveryText: "По всему Таджикистану",
    quality: "Внимание к качеству",
    qualityText: "Забота о каждой детали",
    presents: "Красивые подарки",
    presentsText: "Для особенных моментов",
    support: "Поддержка",
    supportText: "Помощь при оформлении заказа",
    philosophy: "НАША ФИЛОСОФИЯ",
    philosophyTitle: "Внимание к каждой детали",
    philosophyText: "Мы стремимся выбирать красивые, практичные и особенные вещи, которые приносят радость вам и вашим близким.",
    contactTitle: "Выберите то, что вам близко",
    contactText: "Оформляйте заказ через наш сайт или свяжитесь с нами.",
    whatsapp: "WHATSAPP",
    instagram: "INSTAGRAM DIRECT",
    footer: "ВСЕ ПРАВА ЗАЩИЩЕНЫ.",
    orderTitle: "ОФОРМЛЕНИЕ ЗАКАЗА",
    yourName: "Ваше имя",
    namePlaceholder: "Введите имя",
    yourPhone: "Номер телефона",
    phonePlaceholder: "+992 ...",
    quantity: "Количество",
    address: "Адрес доставки",
    addressPlaceholder: "Город, улица, адрес",
    comment: "Комментарий (необязательно)",
    commentPlaceholder: "Дополнительная информация",
    continue: "ПРОДОЛЖИТЬ",
    back: "← НАЗАД",
    cancel: "ОТМЕНИТЬ",
    paymentTitle: "ВЫБЕРИТЕ СПОСОБ ЗАКАЗА",
    paymentText: "Как вы хотите оформить оплату?",
    payNow: "ОПЛАТИТЬ ЧЕРЕЗ DUSHANBE CITY",
    payLater: "ЗАКАЗАТЬ БЕЗ ПРЕДОПЛАТЫ",
    cityTitle: "ОПЛАТА DUSHANBE CITY",
    cityNumber: "Номер для перевода",
    copy: "СКОПИРОВАТЬ НОМЕР",
    copied: "НОМЕР СКОПИРОВАН",
    cityInfo: "Перед переводом уточните итоговую сумму заказа у продавца. После перевода отправьте подтверждение оплаты в WhatsApp.",
    paid: "Я ОПЛАТИЛ(А) — ОТПРАВИТЬ ПОДТВЕРЖДЕНИЕ",
    payLaterInfo: "Ваш заказ будет отправлен продавцу. Оплату и детали доставки согласуем отдельно.",
    sendInfo: "После нажатия откроется WhatsApp. Проверьте сообщение и нажмите «Отправить».",
    color: "Цвет",
    close: "Закрыть",
    noComment: "Нет",
    orderMessage: "НОВЫЙ ЗАКАЗ — ORZU STORY",
    product: "Товар",
    orderColor: "Цвет",
    orderQuantity: "Количество",
    customer: "Имя",
    orderPhone: "Телефон",
    orderAddress: "Адрес доставки",
    orderComment: "Комментарий",
    confirmation: "Прошу подтвердить заказ.",
    paymentChoice: "Способ оформления",
    paymentNowMessage: "Планирую оплатить через Dushanbe City. Прошу подтвердить итоговую сумму заказа.",
    paymentLaterMessage: "Хочу оформить заказ без предварительной оплаты. Прошу подтвердить заказ и условия оплаты.",
    paidMessage: "Я произвёл(а) перевод через Dushanbe City. Отправляю подтверждение оплаты.",
  },
  tj: {
    catalog: "МАҲСУЛОТ",
    heroLabel: "ЗЕБОӢ • АНЪАНА • ҒАМХОРӢ",
    heroTitle: "Чизҳои махсус барои лаҳзаҳои махсус.",
    heroText: "ORZU STORY — мағозаи ашёи зебо ва интихобшуда барои ибодат, туҳфа ва зиндагии ҳаррӯза.",
    choose: "ИНТИХОБИ ҶОЙНОМОЗ",
    collection: "КОЛЛЕКСИЯИ ORZU STORY",
    ourProducts: "МАҲСУЛОТИ МО",
    catalogTitle: "Феҳристи ORZU STORY",
    prayerMats: "Ҷойнамозҳо",
    prayerDescription: "Маҷмӯаи ҷойнамозҳо барои намоз.",
    viewProducts: "ДИДАНИ МАҲСУЛОТ →",
    tasbehs: "Тасбеҳҳо",
    tasbehDescription: "Лавозимот барои зикри ҳаррӯза.",
    gifts: "Маҷмӯаҳои туҳфавӣ",
    giftDescription: "Туҳфаҳои махсус барои наздикон.",
    soon: "БА НАЗДИКӢ",
    firstCollection: "КОЛЛЕКСИЯИ АВВАЛ",
    mats: "ҶОЙНОМОЗҲО",
    collectionText: "Ранги писандидаатонро интихоб кунед, аксро бинед ва мустақиман аз сомона фармоиш диҳед.",
    size: "Андоза",
    material: "Мавод",
    price: "Нарх",
    pending: "Муайян карда мешавад",
    order: "ФАРМОИШ",
    why: "ЧАРО ORZU STORY",
    care: "Ғамхорӣ дар ҳар ҷузъиёт",
    delivery: "Расонидан",
    deliveryText: "Дар саросари Тоҷикистон",
    quality: "Диққат ба сифат",
    qualityText: "Ғамхорӣ ба ҳар ҷузъиёт",
    presents: "Туҳфаҳои зебо",
    presentsText: "Барои лаҳзаҳои махсус",
    support: "Дастгирӣ",
    supportText: "Кӯмак ҳангоми фармоиш",
    philosophy: "ФАЛСАФАИ МО",
    philosophyTitle: "Диққат ба ҳар ҷузъиёт",
    philosophyText: "Мо мекӯшем ашёи зебо, амалӣ ва махсусро интихоб кунем, ки ба шумо ва наздиконатон хурсандӣ меоранд.",
    contactTitle: "Он чизеро интихоб кунед, ки ба шумо писанд аст",
    contactText: "Тавассути сомонаи мо фармоиш диҳед ё бо мо тамос гиред.",
    whatsapp: "WHATSAPP",
    instagram: "INSTAGRAM DIRECT",
    footer: "ҲАМАИ ҲУҚУҚҲО ҲИФЗ ШУДААНД.",
    orderTitle: "РАСМИКУНОНИИ ФАРМОИШ",
    yourName: "Номи шумо",
    namePlaceholder: "Номи худро нависед",
    yourPhone: "Рақами телефон",
    phonePlaceholder: "+992 ...",
    quantity: "Миқдор",
    address: "Суроғаи расонидан",
    addressPlaceholder: "Шаҳр, кӯча, суроға",
    comment: "Шарҳ (ихтиёрӣ)",
    commentPlaceholder: "Маълумоти иловагӣ",
    continue: "ИДОМА ДОДАН",
    back: "← БА ҚАФО",
    cancel: "БЕКОР КАРДАН",
    paymentTitle: "УСУЛИ ФАРМОИШРО ИНТИХОБ КУНЕД",
    paymentText: "Тарзи пардохтро интихоб кунед.",
    payNow: "ПАРДОХТ ТАВАССУТИ DUSHANBE CITY",
    payLater: "БЕ ПЕШАКӢ ФАРМОИШ ДОДАН",
    cityTitle: "ПАРДОХТИ DUSHANBE CITY",
    cityNumber: "Рақам барои интиқол",
    copy: "НУСХАБАРДОРИИ РАҚАМ",
    copied: "РАҚАМ НУСХАБАРДОРӢ ШУД",
    cityInfo: "Пеш аз интиқол маблағи ниҳоии фармоишро аз фурӯшанда аниқ кунед. Пас аз пардохт тасдиқро тавассути WhatsApp фиристед.",
    paid: "ПАРДОХТ КАРДАМ — ФИРИСТОДАНИ ТАСДИҚ",
    payLaterInfo: "Фармоиши шумо ба фурӯшанда фиристода мешавад. Пардохт ва расониданро алоҳида мувофиқа мекунем.",
    sendInfo: "Пас аз пахш кардан WhatsApp кушода мешавад. Паёмро санҷида, «Фиристодан»-ро пахш кунед.",
    color: "Ранг",
    close: "Пӯшидан",
    noComment: "Нест",
    orderMessage: "ФАРМОИШИ НАВ — ORZU STORY",
    product: "Маҳсулот",
    orderColor: "Ранг",
    orderQuantity: "Миқдор",
    customer: "Ном",
    orderPhone: "Телефон",
    orderAddress: "Суроғаи расонидан",
    orderComment: "Шарҳ",
    confirmation: "Лутфан фармоишро тасдиқ кунед.",
    paymentChoice: "Тарзи фармоиш",
    paymentNowMessage: "Мехоҳам тавассути Dushanbe City пардохт кунам. Лутфан маблағи ниҳоии фармоишро тасдиқ кунед.",
    paymentLaterMessage: "Мехоҳам бе пардохти пешакӣ фармоиш диҳам. Лутфан фармоиш ва шартҳои пардохтро тасдиқ кунед.",
    paidMessage: "Ман тавассути Dushanbe City маблағро интиқол додам. Тасдиқи пардохтро мефиристам.",
  },
};

function BenefitIcon({ type }: { type: string }) {
  const common = {
    width: 38,
    height: 38,
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (type === "delivery") {
    return (
      <svg {...common}>
        <path d="M5 13h23v20H5z" />
        <path d="M28 20h8l7 8v5H28z" />
        <circle cx="14" cy="35" r="4" />
        <circle cx="36" cy="35" r="4" />
        <path d="M31 20v8h12" />
      </svg>
    );
  }

  if (type === "quality") {
    return (
      <svg {...common}>
        <path d="M24 5 40 11v12c0 10-7 16-16 20C15 39 8 33 8 23V11z" />
        <path d="m16 24 6 6 11-12" />
      </svg>
    );
  }

  if (type === "presents") {
    return (
      <svg {...common}>
        <path d="M7 21h34v22H7z" />
        <path d="M5 15h38v8H5z" />
        <path d="M24 15v28" />
        <path d="M24 15c-12 0-17-11-8-11 6 0 8 11 8 11Z" />
        <path d="M24 15c12 0 17-11 8-11-6 0-8 11-8 11Z" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M7 9h34v25H22l-10 8v-8H7z" />
      <path d="M15 18h18M15 25h12" />
    </svg>
  );
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("ru");
  const [selected, setSelected] = useState<number | null>(null);
  const [step, setStep] = useState<OrderStep>("details");
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);

  const t = translations[lang];
  const product = selected === null ? null : products[selected];

  function closeOrder() {
    setSelected(null);
    setStep("details");
    setCopied(false);
  }

  function orderMessage(payment: "now" | "later" | "paid") {
    if (!product) return "";

    const paymentText =
      payment === "now"
        ? t.paymentNowMessage
        : payment === "paid"
          ? t.paidMessage
          : t.paymentLaterMessage;

    return [
      t.orderMessage,
      "",
      `${t.product}: ${product.name}`,
      `${t.orderColor}: ${product.color[lang]}`,
      `${t.orderQuantity}: ${quantity}`,
      "",
      `${t.customer}: ${name}`,
      `${t.orderPhone}: ${phone}`,
      `${t.orderAddress}: ${address}`,
      `${t.orderComment}: ${note || t.noComment}`,
      "",
      `${t.paymentChoice}: ${
        payment === "now"
          ? t.payNow
          : payment === "paid"
            ? t.payNow
            : t.payLater
      }`,
      paymentText,
      "",
      t.confirmation,
    ].join("\n");
  }

  function sendWhatsApp(payment: "now" | "later" | "paid") {
    const message = orderMessage(payment);
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
    closeOrder();
  }

  async function copyPaymentNumber() {
    try {
      await navigator.clipboard.writeText(dushanbeCityNumber);
      setCopied(true);
    } catch {
      setCopied(false);
      window.prompt("Скопируйте номер Dushanbe City:", dushanbeCityNumber);
    }
  }

  function continueToPayment(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStep("payment");
  }

  const benefitItems = [
    { key: "delivery", icon: "delivery" },
    { key: "quality", icon: "quality" },
    { key: "presents", icon: "presents" },
    { key: "support", icon: "support" },
  ] as const;

  return (
    <main className="min-h-screen bg-[#FAF8F3] text-[#30291F]">
      <header className="sticky top-0 z-40 border-b border-[#E8E0D3] bg-[#FAF8F3]/95 px-5 py-5 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <a href="#" className="text-xl font-semibold tracking-[0.2em]">
            ORZU STORY
          </a>
          <div className="flex items-center gap-3">
            <div className="flex border border-[#D8CEBF] text-xs">
              <button
                onClick={() => setLang("ru")}
                className={`px-3 py-2 ${lang === "ru" ? "bg-[#30291F] text-white" : ""}`}
              >
                RU
              </button>
              <button
                onClick={() => setLang("tj")}
                className={`px-3 py-2 ${lang === "tj" ? "bg-[#30291F] text-white" : ""}`}
              >
                TJ
              </button>
            </div>
            <a
              href="#catalog"
              className="border border-[#B39569] px-4 py-2 text-xs tracking-wider"
            >
              {t.catalog}
            </a>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="mb-5 text-xs tracking-[0.3em] text-[#A1845D]">
            {t.heroLabel}
          </p>
          <h1 className="text-4xl font-light leading-tight md:text-6xl">
            {t.heroTitle}
          </h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-[#776F63]">
            {t.heroText}
          </p>
          <a
            href="#joynamaz"
            className="mt-8 inline-block bg-[#30291F] px-8 py-4 text-xs tracking-widest text-white"
          >
            {t.choose}
          </a>
        </div>
        <div className="border border-[#E8E0D3] bg-[#F1EDE5] p-3">
          <img
            src="/products/IMG-20270101-WA4231.jpg"
            alt="ORZU STORY"
            className="max-h-[550px] w-full object-contain"
          />
          <p className="py-3 text-center text-xs tracking-widest text-[#89785F]">
            {t.collection}
          </p>
        </div>
      </section>

      <section id="catalog" className="bg-[#F1EDE5] px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-center text-xs tracking-[0.3em] text-[#A1845D]">
            {t.ourProducts}
          </p>
          <h2 className="mt-4 text-center text-3xl font-light">
            {t.catalogTitle}
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <a href="#joynamaz" className="border border-[#E2D8C8] bg-[#FAF8F3] p-7">
              <span className="text-sm text-[#B39569]">01</span>
              <h3 className="mt-5 text-xl">{t.prayerMats}</h3>
              <p className="mt-3 text-sm text-[#776F63]">{t.prayerDescription}</p>
              <p className="mt-5 text-xs tracking-wider text-[#A1845D]">{t.viewProducts}</p>
            </a>
            <div className="border border-[#E2D8C8] bg-[#FAF8F3] p-7">
              <span className="text-sm text-[#B39569]">02</span>
              <h3 className="mt-5 text-xl">{t.tasbehs}</h3>
              <p className="mt-3 text-sm text-[#776F63]">{t.tasbehDescription}</p>
              <p className="mt-5 text-xs text-[#A1845D]">{t.soon}</p>
            </div>
            <div className="border border-[#E2D8C8] bg-[#FAF8F3] p-7">
              <span className="text-sm text-[#B39569]">03</span>
              <h3 className="mt-5 text-xl">{t.gifts}</h3>
              <p className="mt-3 text-sm text-[#776F63]">{t.giftDescription}</p>
              <p className="mt-5 text-xs text-[#A1845D]">{t.soon}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="joynamaz" className="mx-auto max-w-6xl px-5 py-20">
        <div className="text-center">
          <p className="text-xs tracking-[0.3em] text-[#A1845D]">{t.firstCollection}</p>
          <h2 className="mt-4 text-3xl font-light md:text-5xl">JOYNAMAZ</h2>
          <p className="mt-3 text-sm tracking-widest text-[#A1845D]">{t.mats}</p>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#776F63]">
            {t.collectionText}
          </p>
        </div>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((item, index) => (
            <article key={item.name} className="overflow-hidden border border-[#E8E0D3] bg-white">
              <div className="bg-[#F1EDE5] p-3">
                <img
                  src={`/products/${item.image}`}
                  alt={`${item.name} ${item.color[lang]}`}
                  className="h-[340px] w-full object-contain"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block h-4 w-4 shrink-0 rounded-full border border-[#D8CEBF]"
                    style={{ backgroundColor: item.hex }}
                  />
                  <span className="text-xs text-[#897F71]">{item.color[lang]}</span>
                </div>
                <h3 className="mt-3 text-xl">{item.name}</h3>
                <p className="mt-3 min-h-12 text-sm leading-6 text-[#776F63]">
                  {item.description[lang]}
                </p>
                <div className="mt-4 border-t border-[#E8E0D3] pt-4 text-sm">
                  <div className="flex justify-between py-1">
                    <span className="text-[#897F71]">{t.size}</span>
                    <span>70 × 110 см</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-[#897F71]">{t.material}</span>
                    <span>{t.pending}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-[#897F71]">{t.price}</span>
                    <span>{t.pending}</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSelected(index);
                    setStep("details");
                    setQuantity(1);
                  }}
                  className="mt-6 w-full bg-[#30291F] px-5 py-4 text-xs tracking-widest text-white transition hover:bg-[#A1845D]"
                >
                  {t.order}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#F1EDE5] px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-center text-xs tracking-[0.3em] text-[#A1845D]">{t.why}</p>
          <h2 className="mt-4 text-center text-3xl font-light">{t.care}</h2>

          <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
            {benefitItems.map((item, index) => (
              <div key={item.key} className="flex flex-col items-center text-center">
                <div className="text-[#A1845D]">
                  <BenefitIcon type={item.icon} />
                </div>
                <p className="mt-3 text-sm text-[#B39569]">0{index + 1}</p>
                <h3 className="mt-2 text-sm font-medium">
                  {t[item.key]}
                </h3>
                <p className="mt-2 text-xs leading-5 text-[#776F63]">
                  {t[`${item.key}Text` as keyof typeof t]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 text-center">
        <p className="text-xs tracking-[0.3em] text-[#A1845D]">{t.philosophy}</p>
        <h2 className="mt-5 text-3xl font-light">{t.philosophyTitle}</h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#776F63]">
          {t.philosophyText}
        </p>
      </section>

      <section id="contacts" className="bg-[#30291F] px-5 py-16 text-center text-white">
        <p className="text-xs tracking-[0.3em] text-[#D1B98F]">ORZU STORY</p>
        <h2 className="mt-5 text-3xl font-light">{t.contactTitle}</h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#D6CEC1]">
          {t.contactText}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="bg-[#D1B98F] px-7 py-4 text-xs tracking-widest text-[#30291F]"
          >
            {t.whatsapp}
          </a>
          <a
            href={instagramDirect}
            target="_blank"
            rel="noreferrer"
            className="border border-[#D1B98F] px-7 py-4 text-xs tracking-widest text-white"
          >
            {t.instagram}
          </a>
        </div>
      </section>

      <footer className="bg-[#241F19] px-5 py-5 text-center text-xs tracking-wider text-[#B9AD9B]">
        © 2027 ORZU STORY. {t.footer}
      </footer>

      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4"
          onClick={closeOrder}
        >
          <div
            className="my-auto w-full max-w-lg bg-[#FAF8F3] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <p className="text-xs tracking-[0.2em] text-[#A1845D]">
                ORZU STORY • {t.orderTitle}
              </p>
              <button
                type="button"
                onClick={closeOrder}
                className="text-2xl text-[#776F63]"
                aria-label={t.close}
              >
                ×
              </button>
            </div>

            <div className="mt-5 flex items-center gap-4">
              <img
                src={`/products/${product.image}`}
                alt={product.name}
                className="h-24 w-20 bg-[#F1EDE5] object-contain"
              />
              <div>
                <h3 className="text-lg">{product.name}</h3>
                <p className="mt-1 text-sm text-[#776F63]">
                  {t.color}: {product.color[lang]}
                </p>
              </div>
            </div>

            {step === "details" && (
              <form onSubmit={continueToPayment} className="mt-6 space-y-4">
                <label className="block text-sm">
                  {t.yourName}
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="mt-2 w-full border border-[#D8CEBF] bg-white px-4 py-3 outline-none focus:border-[#A1845D]"
                  />
                </label>

                <label className="block text-sm">
                  {t.yourPhone}
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.phonePlaceholder}
                    className="mt-2 w-full border border-[#D8CEBF] bg-white px-4 py-3 outline-none focus:border-[#A1845D]"
                  />
                </label>

                <label className="block text-sm">
                  {t.quantity}
                  <input
                    required
                    type="number"
                    min="1"
                    max="50"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                    className="mt-2 w-full border border-[#D8CEBF] bg-white px-4 py-3 outline-none focus:border-[#A1845D]"
                  />
                </label>

                <label className="block text-sm">
                  {t.address}
                  <textarea
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={t.addressPlaceholder}
                    rows={2}
                    className="mt-2 w-full border border-[#D8CEBF] bg-white px-4 py-3 outline-none focus:border-[#A1845D]"
                  />
                </label>

                <label className="block text-sm">
                  {t.comment}
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={t.commentPlaceholder}
                    rows={2}
                    className="mt-2 w-full border border-[#D8CEBF] bg-white px-4 py-3 outline-none focus:border-[#A1845D]"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full bg-[#30291F] px-5 py-4 text-xs tracking-widest text-white transition hover:bg-[#A1845D]"
                >
                  {t.continue}
                </button>
              </form>
            )}

            {step === "payment" && (
              <div className="mt-6 space-y-4">
                <h3 className="text-center text-lg">{t.paymentTitle}</h3>
                <p className="text-center text-sm text-[#776F63]">{t.paymentText}</p>

                <button
                  type="button"
                  onClick={() => setStep("city")}
                  className="w-full bg-[#30291F] px-5 py-4 text-xs tracking-widest text-white transition hover:bg-[#A1845D]"
                >
                  {t.payNow}
                </button>

                <button
                  type="button"
                  onClick={() => sendWhatsApp("later")}
                  className="w-full border border-[#B39569] px-5 py-4 text-xs tracking-widest text-[#30291F] transition hover:bg-[#F1EDE5]"
                >
                  {t.payLater}
                </button>

                <p className="text-center text-xs leading-5 text-[#897F71]">
                  {t.payLaterInfo}
                </p>

                <button
                  type="button"
                  onClick={() => setStep("details")}
                  className="w-full py-3 text-xs tracking-widest text-[#776F63]"
                >
                  {t.back}
                </button>
              </div>
            )}

            {step === "city" && (
              <div className="mt-6 space-y-5">
                <h3 className="text-center text-lg">{t.cityTitle}</h3>

                <div className="border border-[#D8CEBF] bg-white p-5 text-center">
                  <p className="text-xs tracking-widest text-[#897F71]">
                    DUSHANBE CITY
                  </p>
                  <p className="mt-4 text-3xl font-semibold tracking-widest">
                    {dushanbeCityNumber}
                  </p>
                  <p className="mt-2 text-xs text-[#897F71]">{t.cityNumber}</p>
                  <button
                    type="button"
                    onClick={copyPaymentNumber}
                    className="mt-5 w-full border border-[#B39569] px-4 py-3 text-xs tracking-widest"
                  >
                    {copied ? t.copied : t.copy}
                  </button>
                </div>

                <p className="text-sm leading-6 text-[#776F63]">
                  {t.cityInfo}
                </p>

                <button
                  type="button"
                  onClick={() => sendWhatsApp("paid")}
                  className="w-full bg-[#30291F] px-5 py-4 text-xs tracking-widest text-white transition hover:bg-[#A1845D]"
                >
                  {t.paid}
                </button>

                <button
                  type="button"
                  onClick={() => setStep("payment")}
                  className="w-full py-3 text-xs tracking-widest text-[#776F63]"
                >
                  {t.back}
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={closeOrder}
              className="mt-3 w-full py-3 text-xs tracking-widest text-[#A1845D]"
            >
              {t.cancel}
            </button>

            <p className="mt-2 text-center text-xs leading-5 text-[#897F71]">
              {t.sendInfo}
            </p>

            <a
              href={instagramDirect}
              target="_blank"
              rel="noreferrer"
              className="mt-3 block w-full border border-[#B39569] px-5 py-4 text-center text-xs tracking-widest text-[#30291F]"
            >
              {t.instagram}
            </a>
          </div>
        </div>
      )}
    </main>
  );
}
