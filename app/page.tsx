const products = [
  {
    name: "Джойнамазы",
    description: "Красивые коврики для намаза в разных цветах и дизайнах.",
    number: "01",
  },
  {
    name: "Тасбехи",
    description: "Аксессуары для ежедневного зикра и поклонения.",
    number: "02",
  },
  {
    name: "Подарочные наборы",
    description: "Особенные подарки для близких и дорогих людей.",
    number: "03",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAF8F3] text-[#30291F]">
      <header className="border-b border-[#E8E0D3] px-5 py-5">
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
            href="#catalog"
            className="mt-8 inline-block bg-[#30291F] px-8 py-4 text-xs tracking-widest text-white"
          >
            ОТКРЫТЬ КАТАЛОГ
          </a>
        </div>

        <div className="border border-[#E8E0D3] bg-[#F1EDE5] p-3">
          <img
            src="/products/prayer-mats.jpg"
            alt="Коллекция джойнамазов ORZU STORY"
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
              <article
                key={product.number}
                className="border border-[#E2D8C8] bg-[#FAF8F3] p-7"
              >
                <p className="text-sm tracking-widest text-[#B39569]">
                  {product.number}
                </p>
                <h3 className="mt-8 text-xl">{product.name}</h3>
                <p className="mt-4 min-h-16 text-sm leading-6 text-[#776F63]">
                  {product.description}
                </p>
                <p className="mt-6 border-t border-[#E8E0D3] pt-4 text-xs tracking-wider text-[#A1845D]">
                  ИНФОРМАЦИЯ О ТОВАРАХ — ПО ЗАПРОСУ
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 text-center">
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
