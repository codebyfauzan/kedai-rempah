export default function About() {
  return (
    <section id="about" className="bg-parchment">
      <div className="flex flex-col md:flex-row min-h-[75vh]">
        {/* Story */}
        <div className="flex-1 flex flex-col justify-center px-8 md:px-14 lg:px-20 xl:px-28 py-20 md:py-24">
          <div className="max-w-xl">
            <p className="text-amber text-xs tracking-[0.25em] uppercase mb-8 font-sans">
              Cerita Kami
            </p>
            <h2 className="font-serif text-deepbrown text-4xl md:text-5xl lg:text-[3.25rem] leading-[1.1] tracking-tight mb-10">
              Sejak 1978, kopi
              <br />
              adalah cara kami
              <br />
              berbicara.
            </h2>
            <div className="space-y-5 text-mochbrown font-sans text-base leading-[1.9]">
              <p>
                Didirikan oleh seorang tetua kampung yang percaya bahwa kopi bukan
                sekadar minuman — ia adalah bahasa. Bahasa yang tidak membutuhkan
                kata-kata, cukup satu cangkir dan waktu yang tidak terburu-buru.
              </p>
              <p>
                Kini Kedai Rempah &lsquo;78 diteruskan oleh generasi berikutnya.
                Resep yang sama. Tangan yang berbeda. Semangat yang tidak pernah
                padam.
              </p>
              <p>
                Kami tidak terburu-buru. Kopi kami tidak terburu-buru. Kamu pun
                tidak perlu.
              </p>
            </div>
          </div>
        </div>

        {/* Solid block */}
        <div className="w-full h-56 md:h-auto md:w-[38%] lg:w-[40%] bg-mochbrown flex-shrink-0" />
      </div>
    </section>
  );
}
