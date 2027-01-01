
const products = [
  {
    number: "01",
    name: "Джойнамазы",
    description: "Элегантные коврики для намаза в красивых цветах и узорах.",
  },
  {
    number: "02",
    name: "Тасбехи",
    description: "Аксессуары для поклонения и ежедневного зикра.",
  },
  {
    number: "03",
    name: "Подарочные наборы",
    description: "Особенные подарки для родных и близких.",
  },
];

const benefits = [
  {
    icon: "truck",
    title: "Доставка",
    description: "По всему Таджикистану",
  },
  {
    icon: "shield",
    title: "Внимание к качеству",
    description: "Забота о каждой детали",
  },
  {
    icon: "gift",
    title: "Красивые подарки",
    description: "Для особенных моментов",
  },
  {
    icon: "message",
    title: "Поддержка",
    description: "Помощь при оформлении заказа",
  },
];

function BenefitIcon({ type }: { type: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg viewBox="0 0 48 48" width="38" height="38" {...common}>
      {type === "truck" && (
        <>
          <path d="M5 12h24v22H5zM29 20h8l7 8v6H29z" />
          <circle cx="14" cy="36" r="4" />
          <circle cx="36" cy="36" r="4" />
        </>
      )}
      {type === "shield" && (
        <>
          <path d="M24 5 39 11v11c0 10-7 17-15 21C16 39 9 32 9 22V11z" />
          <path d="m17 23 5 5 10-11" />
        </>
      )}
      {type === "gift" && (
        <>
          <rect x="7" y="20" width="34" height="23" rx="2" />
          <path d="M5 14h38v7H5zM24 14v29M24 14c-13 0-14-12-7-12 5 0 7 12 7 12Zm0 0c13 0 14-12 7-12-5 0-7 12-7 12Z" />
        </>
      )}
      {type === "message" && (
        <>
          <path d="M7 9h34v25H23L12 42v-8H7z" />
          <path d="M15 19h18M15 26h13" />
        </>
      )}
    </svg>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAF8F3] text-[#30291F]">
      <header className="border-b border-[#E8E0D3] px-5 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <a href="#" className="text-xl font-semibold tracking-[0.2em]">
            ORZU STORY
          </a>
          <a href="#catalog" className="border border-[#B39569] px-4 py-2 text-xs tracking-wider">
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
          <a href="#catalog" className="mt-8 inline-block bg-[#30291F] px-8 py-4 text-xs tracking-widest text-white">
            ОТКРЫТЬ КАТАЛОГ
          </a>
        </div>

        <div className="border border-[#E8E0D3] bg-[#F1EDE5] p-3">
          <img
            src="/products/prayer-mats.jpg"
            alt="Оригинальная коллекция джойнамазов ORZU STORY"
            className="h-[340px] w-full object-cover md:h-[460px]"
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
            {products.map((product) => (
              <article key={product.number} className="border border-[#E2D8C8] bg-[#FAF8F3] p-7">
                <p className="text-sm tracking-widest text-[#B39569]">
                  {product.number}
                </p>
                <h3 className="mt-8 text-xl">{product.name}</h3>
                <p className="mt-4 min-h-16 text-sm leading-6 text-[#776F63]">
                  {product.description}
                </p>
                <p className="mt-6 border-t border-[#E8E0D3] pt-4 text-xs tracking-wider text-[#A1845D]">
                  ИНФОРМАЦИЯ ПО ЗАПРОСУ
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="text-center text-xs tracking-[0.3em] text-[#A1845D]">
          ПОЧЕМУ ORZU STORY
        </p>
        <h2 className="mt-4 text-center text-3xl font-light">
          Забота в каждой детали
        </h2>
        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4">
          {benefits.map((item) => (
            <div key={item.title} className="flex flex-col items-center text-center">
              <div className="mb-4 text-[#B39569]">
                <BenefitIcon type={item.icon} />
              </div>
              <h3 className="text-sm font-medium">{item.title}</h3>
              <p className="mt-2 text-xs leading-5 text-[#776F63]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#F1EDE5] px-5 py-16 text-center">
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
        <p className="text-xs tracking-[0.3em] text-[#D1B98F]">ORZU STORY</p>
        <h2 className="mt-5 text-3xl font-light">
          Выберите то, что вам близко
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#D6CEC1]">
          По вопросам наличия, стоимости и доставки свяжитесь с нами
          через Instagram.
        </p>
        <p className="mt-8 text-sm tracking-widest text-[#D1B98F]">
          ЗАКАЗЫ ЧЕРЕЗ INSTAGRAM DIRECT
        </p>
      </section>

      <footer className="bg-[#241F19] px-5 py-5 text-center text-xs tracking-wider text-[#B9AD9B]">
        © 2027 ORZU STORY. ВСЕ ПРАВА ЗАЩИЩЕНЫ.
      </footer>
    </main>
  );
}
