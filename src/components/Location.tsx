export default function Location() {
  return (
    <section id="location" className="bg-parchment py-24 px-8 md:px-14 lg:px-20 xl:px-28">
      <div className="max-w-5xl">
        <div className="flex flex-col md:flex-row gap-16 md:gap-24 items-start">
          {/* Info */}
          <div className="flex-1">
            <p className="text-amber text-xs tracking-[0.25em] uppercase mb-8 font-sans">
              Kunjungi Kami
            </p>
            <h2 className="font-serif text-deepbrown text-4xl md:text-5xl lg:text-[3.25rem] leading-[1.1] tracking-tight mb-12">
              Kami tidak
              <br />
              kemana-mana.
            </h2>

            <div className="space-y-8 font-sans">
              <div>
                <p className="text-amber text-xs tracking-[0.2em] uppercase mb-2.5">
                  Alamat
                </p>
                <p className="text-mochbrown text-base leading-[1.8]">
                  Jl. Patimura No. 17
                  <br />
                  Pontianak Kota, Kalimantan Barat
                </p>
              </div>
              <div>
                <p className="text-amber text-xs tracking-[0.2em] uppercase mb-2.5">
                  Jam Buka
                </p>
                <p className="text-mochbrown text-base">
                  Setiap hari, 07.00 — 22.00 WIB
                </p>
              </div>
            </div>

            <p className="mt-14 font-serif text-deepbrown text-xl md:text-2xl italic leading-snug">
              &ldquo;Kursi selalu ada.
              <br />
              Kopi selalu panas.&rdquo;
            </p>
          </div>

          {/* Map placeholder */}
          <div className="w-full md:w-[44%] flex-shrink-0">
            <a
              href="#"
              className="block bg-deepbrown text-cream text-center py-28 md:py-36 px-8 text-xs tracking-[0.2em] uppercase font-sans hover:bg-mochbrown transition-colors duration-200"
            >
              Lihat di Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
