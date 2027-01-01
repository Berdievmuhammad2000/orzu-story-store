
"use client";

import { useState } from "react";

const whatsappNumber = "992904044474";
const instagramUrl = "https://www.instagram.com/orzustory.tj/";

const products = [
  {
    name: "JOYNAMAZ LILAC",
    color: "Сиреневый",
    image: "IMG-20270101-WA5828.jpg",
    description: "Элегантный сиреневый джойнамаз с цветочным орнаментом.",
    hex: "#A77BB5",
  },
  {
    name: "JOYNAMAZ BLUE",
    color: "Синий",
    image: "IMG-20270101-WA5912.jpg",
    description: "Изящный джойнамаз в синем оттенке.",
    hex: "#527DA5",
  },
  {
    name: "JOYNAMAZ SKY",
    color: "Голубой",
    image: "IMG-20270101-WA6271.jpg",
    description: "Нежный голубой оттенок с декоративным оформлением.",
    hex: "#A9D2E0",
  },
  {
    name: "JOYNAMAZ PINK",
    color: "Розовый",
    image: "IMG-20270101-WA6384.jpg",
    description: "Утончённый розовый джойнамаз.",
    hex: "#EBA6B5",
  },
  {
    name: "JOYNAMAZ MILK",
    color: "Молочный",
    image: "IMG-20270101-WA7963.jpg",
    description: "Мягкий молочный оттенок для элегантного образа.",
    hex: "#F4EBDD",
  },
  {
    name: "JOYNAMAZ BEIGE",
    color: "Бежевый",
    image: "IMG-20270101-WA8721.jpg",
    description: "Спокойный бежевый оттенок с цветочным дизайном.",
    hex: "#D8C49D",
  },
  {
    name: "JOYNAMAZ BLACK",
    color: "Чёрный",
    image: "IMG-20270101-WA9076.jpg",
    description: "Классический тёмный вариант коллекции.",
    hex: "#171717",
  },
];

const benefits = [
  ["01", "Доставка", "По всему Таджикистану"],
  ["02", "Внимание к качеству", "Забота о каждой детали"],
  ["03", "Красивые подарки", "Для особенных моментов"],
  ["04", "Поддержка", "Помощь при оформлении заказа"],
];

export default function Home() {
  const [selected, setSelected] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");

  const product = selected === null ? null : products[selected];

  function sendOrder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!product) return;

    const message = [
      "НОВЫЙ ЗАКАЗ — ORZU STORY",
      "",
      `Товар: ${product.name}`,
      `Цвет: ${product.color}`,
      `Количество: ${quantity}`,
      "",
      `Имя: ${name}`,
      `Телефон: ${phone}`,
      `Адрес доставки: ${address}`,
      `Комментарий: ${note || "Нет"}`,
      "",
      "Прошу подтвердить заказ.",
    ].join("\n");

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  }

  return (
    <main className="min-h-screen bg-[#FAF8F3] text-[#30291F]">
      <header className="sticky top-0 z-40 border-b border-[#E8E0D3] bg-[#FAF8F3]/95 px-5 py-5 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <a href="#" className="text-xl font-semibold tracking-[0.2em]">
            ORZU STORY
          </a>
          <a
            href="#catalog"
            className="border border-[#B39569] px-4 py-2 text-xs tracking-wider"
          >
            КАТАЛОГ
          </a>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="mb-5 text-xs tracking-[0.3em] text-[#A1845D]">
            КРАСОТА • ТРАДИЦИИ • ЗАБОТА
          </p>
          <h1 className="text-4xl font-light leading-tight md:text-6xl">
            Особенные вещи
            <br />
            для особенных
            <br />
            моментов.
          </h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-[#776F63]">
            ORZU STORY — пространство красивых и продуманных вещей
            для поклонения, подарков и повседневной жизни.
          </p>
          <a
            href="#joynamaz"
            className="mt-8 inline-block bg-[#30291F] px-8 py-4 text-xs tracking-widest text-white"
          >
            ВЫБРАТЬ ДЖОЙНАМАЗ
          </a>
        </div>

        <div className="border border-[#E8E0D3] bg-[#F1EDE5] p-3">
          <img
            src="/products/IMG-20270101-WA4231.jpg"
            alt="Коллекция джойнамазов ORZU STORY"
            className="max-h-[550px] w-full object-contain"
          />
          <p className="py-3 text-center text-xs tracking-widest text-[#89785F]">
            КОЛЛЕКЦИЯ ORZU STORY
          </p>
        </div>
      </section>

      <section id="catalog" className="bg-[#F1EDE5] px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-center text-xs tracking-[0.3em] text-[#A1845D]">
            НАША ПРОДУКЦИЯ
          </p>
          <h2 className="mt-4 text-center text-3xl font-light">
            Каталог ORZU STORY
          </h2>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <a href="#joynamaz" className="border border-[#E2D8C8] bg-[#FAF8F3] p-7">
              <span className="text-sm text-[#B39569]">01</span>
              <h3 className="mt-5 text-xl">Джойнамазы</h3>
              <p className="mt-3 text-sm text-[#776F63]">
                Коллекция ковриков для намаза.
              </p>
              <p className="mt-5 text-xs tracking-wider text-[#A1845D]">
                СМОТРЕТЬ ТОВАРЫ →
              </p>
            </a>
            <div className="border border-[#E2D8C8] bg-[#FAF8F3] p-7">
              <span className="text-sm text-[#B39569]">02</span>
              <h3 className="mt-5 text-xl">Тасбехи</h3>
              <p className="mt-3 text-sm text-[#776F63]">
                Аксессуары для ежедневного зикра.
              </p>
              <p className="mt-5 text-xs text-[#A1845D]">СКОРО</p>
            </div>
            <div className="border border-[#E2D8C8] bg-[#FAF8F3] p-7">
              <span className="text-sm text-[#B39569]">03</span>
              <h3 className="mt-5 text-xl">Подарочные наборы</h3>
              <p className="mt-3 text-sm text-[#776F63]">
                Особенные подарки для близких.
              </p>
              <p className="mt-5 text-xs text-[#A1845D]">СКОРО</p>
            </div>
          </div>
        </div>
      </section>

      <section id="joynamaz" className="mx-auto max-w-6xl px-5 py-20">
        <div className="text-center">
          <p className="text-xs tracking-[0.3em] text-[#A1845D]">
            ПЕРВАЯ КОЛЛЕКЦИЯ
          </p>
          <h2 className="mt-4 text-3xl font-light md:text-5xl">
            JOYNAMAZ
          </h2>
          <p className="mt-3 text-sm tracking-widest text-[#A1845D]">
            КОВРИКИ ДЛЯ НАМАЗА
          </p>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#776F63]">
            Выберите понравившийся цвет, изучите фотографию
            и оформите заказ прямо на сайте.
          </p>
        </div>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((item, index) => (
            <article
              key={item.name}
              className="overflow-hidden border border-[#E8E0D3] bg-white"
            >
              <div className="bg-[#F1EDE5] p-3">
                <img
                  src={`/products/${item.image}`}
                  alt={`${item.name} — ${item.color}`}
                  className="h-[340px] w-full object-contain"
                />
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2">
                  <span
                    className="h-4 w-4 rounded-full border border-[#D8CEBF]"
                    style={{ backgroundColor: item.hex }}
                  />
                  <span className="text-xs text-[#897F71]">
                    {item.color}
                  </span>
                </div>

                <h3 className="mt-3 text-xl">{item.name}</h3>
                <p className="mt-3 min-h-12 text-sm leading-6 text-[#776F63]">
                  {item.description}
                </p>

                <div className="mt-4 border-t border-[#E8E0D3] pt-4 text-sm">
                  <div className="flex justify-between py-1">
                    <span className="text-[#897F71]">Размер</span>
                    <span>70 × 110 см</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-[#897F71]">Материал</span>
                    <span>Уточняется</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-[#897F71]">Цена</span>
                    <span>Уточняется</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelected(index);
                    setQuantity(1);
                  }}
                  className="mt-6 w-full bg-[#30291F] px-5 py-4 text-xs tracking-widest text-white transition hover:bg-[#A1845D]"
                >
                  ЗАКАЗАТЬ
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#F1EDE5] px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-center text-xs tracking-[0.3em] text-[#A1845D]">
            ПОЧЕМУ ORZU STORY
          </p>
          <h2 className="mt-4 text-center text-3xl font-light">
            Забота в каждой детали
          </h2>
          <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
            {benefits.map((item) => (
              <div key={item[0]} className="text-center">
                <p className="text-sm text-[#B39569]">{item[0]}</p>
                <h3 className="mt-3 text-sm font-medium">{item[1]}</h3>
                <p className="mt-2 text-xs leading-5 text-[#776F63]">
                  {item[2]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 text-center">
        <p className="text-xs tracking-[0.3em] text-[#A1845D]">
          НАША ФИЛОСОФИЯ
        </p>
        <h2 className="mt-5 text-3xl font-light">
          Внимание к каждой детали
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#776F63]">
          Мы стремимся выбирать красивые, практичные и особенные
          вещи, которые приносят радость вам и вашим близким.
        </p>
      </section>

      <section id="contacts" className="bg-[#30291F] px-5 py-16 text-center text-white">
        <p className="text-xs tracking-[0.3em] text-[#D1B98F]">
          ORZU STORY
        </p>
        <h2 className="mt-5 text-3xl font-light">
          Выберите то, что вам близко
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#D6CEC1]">
          Оформляйте заказ через наш сайт или свяжитесь с нами.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="bg-[#D1B98F] px-7 py-4 text-xs tracking-widest text-[#30291F]"
          >
            WHATSAPP
          </a>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="border border-[#D1B98F] px-7 py-4 text-xs tracking-widest text-white"
          >
            INSTAGRAM
          </a>
        </div>
      </section>

      <footer className="bg-[#241F19] px-5 py-5 text-center text-xs tracking-wider text-[#B9AD9B]">
        © 2027 ORZU STORY. ВСЕ ПРАВА ЗАЩИЩЕНЫ.
      </footer>

      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="my-auto w-full max-w-lg bg-[#FAF8F3] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <p className="text-xs tracking-[0.2em] text-[#A1845D]">
                ORZU STORY • ЗАКАЗ
              </p>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="text-2xl text-[#776F63]"
                aria-label="Закрыть"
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
                  Цвет: {product.color}
                </p>
              </div>
            </div>

            <form onSubmit={sendOrder} className="mt-6 space-y-4">
              <label className="block text-sm">
                Ваше имя
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Введите имя"
                  className="mt-2 w-full border border-[#D8CEBF] bg-white px-4 py-3 outline-none focus:border-[#A1845D]"
                />
              </label>

              <label className="block text-sm">
                Номер телефона
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+992 ..."
                  className="mt-2 w-full border border-[#D8CEBF] bg-white px-4 py-3 outline-none focus:border-[#A1845D]"
                />
              </label>

              <label className="block text-sm">
                Количество
                <input
                  required
                  type="number"
                  min="1"
                  max="50"
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(Math.max(1, Number(e.target.value)))
                  }
                  className="mt-2 w-full border border-[#D8CEBF] bg-white px-4 py-3 outline-none focus:border-[#A1845D]"
                />
              </label>

              <label className="block text-sm">
                Адрес доставки
                <textarea
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Город, улица, адрес"
                  rows={2}
                  className="mt-2 w-full border border-[#D8CEBF] bg-white px-4 py-3 outline-none focus:border-[#A1845D]"
                />
              </label>

              <label className="block text-sm">
                Комментарий (необязательно)
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Дополнительная информация"
                  rows={2}
                  className="mt-2 w-full border border-[#D8CEBF] bg-white px-4 py-3 outline-none focus:border-[#A1845D]"
                />
              </label>

              <button
                type="submit"
                className="w-full bg-[#30291F] px-5 py-4 text-xs tracking-widest text-white transition hover:bg-[#A1845D]"
              >
                ОТПРАВИТЬ ЗАКАЗ В WHATSAPP
              </button>

              <p className="text-center text-xs leading-5 text-[#897F71]">
                После нажатия откроется WhatsApp с заполненным
                сообщением. Подтвердите отправку в приложении.
              </p>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
