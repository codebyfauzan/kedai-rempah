export default function Hero() {
  return (
    <section className="min-h-screen bg-parchment flex flex-col md:flex-row">
      {/* Solid block — visual accent, appears first on mobile */}
      <div className="order-first md:order-none h-52 md:h-auto md:w-[42%] lg:w-[44%] bg-deepbrown flex-shrink-0" />

      {/* Content — left on desktop, below block on mobile */}
      <div className="order-last md:order-first flex-1 flex flex-col justify-start px-8 md:px-14 lg:px-20 xl:px-28 pt-12 pb-20 md:pt-40 md:pb-24">
        <div className="max-w-xl">
          <p className="text-amber text-xs tracking-[0.22em] uppercase mb-7 font-sans">
            Est. 1978 — Pontianak
          </p>
          <h1 className="font-serif text-deepbrown text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.5rem] leading-[0.88] tracking-tight mb-9">
            Kedai
            <br />
            Rempah
            <br />
            &lsquo;78
          </h1>
          <p className="text-mochbrown text-lg font-sans leading-relaxed mb-12 italic">
            Kopi lama, cerita baru.
          </p>
          <a
            href="#menu"
            className="inline-block bg-deepbrown text-cream px-8 py-3.5 text-xs tracking-[0.18em] uppercase font-sans hover:bg-mochbrown transition-colors duration-200"
          >
            Lihat Menu Kami
          </a>
        </div>
      </div>
    </section>
  );
}
