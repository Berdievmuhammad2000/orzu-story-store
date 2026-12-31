
import {
  ShoppingBag,
  Search,
  Menu,
  ArrowRight,
  Heart,
  Truck,
  ShieldCheck,
  Star,
} from "lucide-react";

const products = [
  {
    name: "Классический намазлык",
    category: "Намазлыки",
    price: "—",
    color: "Бежевый",
    image:
      "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=700",
  },
  {
    name: "Элегантный намазлык",
    category: "Намазлыки",
    price: "—",
    color: "Молочный",
    image:
      "https://images.unsplash.com/photo-1603866718457-e3b3e5b7b6c5?w=700",
  },
  {
    name: "Подарочный набор",
    category: "Подарки",
    price: "—",
    color: "Премиум",
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=700",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf8f3] text-[#30291f]">

      <div className="bg-[#b39569] py-2 text-center text-xs tracking-widest text-white">
        ДОСТАВКА ПО ВСЕМУ ТАДЖИКИСТАНУ
      </div>

      <header className="sticky top-0 z-50 border-b border-[#e9e1d4] bg-[#faf8f3]/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">

          <button aria-label="Меню">
            <Menu size={23} />
          </button>

          <a href="#" className="text-center">
            <div className="font-serif text-2xl font-semibold tracking-[0.18em] text-[#a5824d]">
              ORZU
            </div>
            <div className="text-[9px] tracking-[0.55em]">
              STORY
            </div>
          </a>

          <button aria-label="Корзина">
            <ShoppingBag size={23} />
          </button>
        </div>
      </header>

      <section className="relative overflow-hidden px-6 py-16 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          <div>
            <p className="mb-5 text-xs tracking-[0.3em] text-[#a5824d]">
              КОЛЛЕКЦИЯ ORZU STORY
            </p>

            <h1 className="font-serif text-5xl leading-tight md:text-7xl">
              Красота
              <br />
              в каждой
              <br />
              <span className="italic text-[#b39569]">
                детали.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-sm leading-7 text-[#81796e]">
              Откройте коллекцию исламских товаров,
              созданных с заботой о комфорте,
              красоте и духовном уюте.
            </p>

            <a
              href="#catalog"
              className="mt-9 inline-flex items-center gap-4 bg-[#a5824d] px-8 py-4 text-xs tracking-widest text-white transition hover:bg-[#80633b]"
            >
              СМОТРЕТЬ КАТАЛОГ
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=1000"
              alt="Коллекция ORZU STORY"
              className="h-[390px] w-full object-cover md:h-[530px]"
            />
            <div className="absolute bottom-5 right-5 bg-[#faf8f3] px-6 py-4">
              <p className="font-serif text-lg text-[#a5824d]">
                ORZU STORY
              </p>
              <p className="text-[10px] tracking-widest">
                СТИЛЬ И ТРАДИЦИИ
              </p>
            </div>
          </div>

        </div>
      </section>

      <section id="catalog" className="mx-auto max-w-7xl px-5 py-16">

        <div className="mb-10 text-center">
          <p className="text-xs tracking-[0.3em] text-[#a5824d]">
            НАША КОЛЛЕКЦИЯ
          </p>
          <h2 className="mt-3 font-serif text-4xl">
            Популярные товары
          </h2>
          <p className="mt-3 text-sm text-[#81796e]">
            Подборка товаров ORZU STORY
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 md:grid-cols-3">
          {products.map((product, index) => (
            <article key={index} className="group">
              <div className="relative overflow-hidden bg-[#eee8de]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-[340px] w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <button
                  aria-label="В избранное"
                  className="absolute right-4 top-4 bg-white p-3"
                >
                  <Heart size={18} />
                </button>
              </div>

              <p className="mt-5 text-xs tracking-widest text-[#a5824d]">
                {product.category}
              </p>

              <h3 className="mt-2 font-serif text-xl">
                {product.name}
              </h3>

              <p className="mt-2 text-sm text-[#81796e]">
                {product.color}
              </p>
            </article>
          ))}
        </div>

      </section>

      <section className="border-y border-[#e9e1d4] bg-[#f1ede5] px-5 py-14">
        <div className="mx-auto grid max-w-6xl gap-10 text-center md:grid-cols-3">

          <div>
            <Truck className="mx-auto mb-4 text-[#a5824d]" size={30} />
            <h3 className="font-serif text-lg">Доставка</h3>
            <p className="mt-2 text-sm text-[#81796e]">
              По всему Таджикистану
            </p>
          </div>

          <div>
            <ShieldCheck className="mx-auto mb-4 text-[#a5824d]" size={30} />
            <h3 className="font-serif text-lg">Забота о качестве</h3>
            <p className="mt-2 text-sm text-[#81796e]">
              Внимание к каждому заказу
            </p>
          </div>

          <div>
            <Star className="mx-auto mb-4 text-[#a5824d]" size={30} />
            <h3 className="font-serif text-lg">ORZU STORY</h3>
            <p className="mt-2 text-sm text-[#81796e]">
              Красота в каждой детали
            </p>
          </div>

        </div>
      </section>

      <footer className="bg-[#30291f] px-5 py-12 text-center text-white">

        <h2 className="font-serif text-3xl tracking-widest text-[#d4b98e]">
          ORZU STORY
        </h2>

        <p className="mt-4 text-sm text-[#d5cabc]">
          Исламские товары для вашей семьи
        </p>

        <div className="mt-8 border-t border-white/20 pt-6 text-xs text-[#bdb3a5]">
          © 2026 ORZU STORY. Все права защищены.
        </div>

      </footer>

    </main>
  );
}
