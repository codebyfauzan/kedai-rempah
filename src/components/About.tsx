import Image from 'next/image';
import WavyDivider from '@/components/WavyDivider';
import Reveal from '@/components/Reveal';
import PaperFrame from '@/components/PaperFrame';

const IMG_FILTER = 'saturate(0.85) sepia(0.12) contrast(1.02)';

export default function About() {
  return (
    <section id="about" className="relative bg-sand text-deepbrown">
      <WavyDivider fill="#E6D6B8" />

      {/* Coffee-ring motif */}
      <div
        aria-hidden="true"
        className="absolute rounded-full"
        style={{
          top: '120px',
          right: '6%',
          width: '200px',
          height: '200px',
          border: '13px solid rgba(74,50,32,0.06)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute rounded-full"
        style={{
          top: '150px',
          right: '9%',
          width: '140px',
          height: '140px',
          border: '7px solid rgba(74,50,32,0.05)',
        }}
      />

      <div
        className="relative max-w-[1180px] mx-auto"
        style={{ padding: 'clamp(64px,9vw,128px) clamp(20px,5vw,64px)' }}
      >
        <Reveal className="text-xs font-semibold tracking-[0.34em] uppercase text-cinnamon mb-[clamp(28px,4vw,44px)]">
          Cerita Kami
        </Reveal>

        <Reveal>
          <p
            className="font-serif italic font-medium tracking-[-0.02em] text-deepbrown m-0 max-w-[14ch]"
            style={{
              fontSize: 'clamp(40px,8vw,108px)',
              lineHeight: 0.98,
              marginBottom: 'clamp(48px,7vw,88px)',
            }}
          >
            Kopi lama, cerita baru.
          </p>
        </Reveal>

        <div
          className="grid items-start"
          style={{
            gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
            gap: 'clamp(40px,6vw,80px)',
          }}
        >
          <Reveal>
            <h2
              className="font-serif font-bold tracking-[-0.015em] text-deepbrown m-0"
              style={{
                fontSize: 'clamp(28px,3.6vw,46px)',
                lineHeight: 1.08,
                marginBottom: 'clamp(28px,4vw,40px)',
              }}
            >
              Sejak 1978, kopi adalah cara kami berbicara.
            </h2>
            <div
              className="flex flex-col gap-[22px] text-mochbrown"
              style={{ fontSize: 'clamp(15px,1.2vw,17px)', lineHeight: 1.75 }}
            >
              <p className="m-0">
                Didirikan oleh seorang tetua kampung yang percaya bahwa kopi
                bukan sekadar minuman — ia adalah bahasa. Bahasa yang tidak
                membutuhkan kata-kata, cukup satu cangkir dan waktu yang tidak
                terburu-buru.
              </p>
              <p className="m-0">
                Kini Kedai Rempah &lsquo;78 diteruskan oleh generasi berikutnya.
                Resep yang sama. Tangan yang berbeda. Semangat yang tidak pernah
                padam.
              </p>
              <p
                className="m-0 font-serif italic text-deepbrown"
                style={{ fontSize: 'clamp(18px,1.5vw,22px)' }}
              >
                Kami tidak terburu-buru. Kopi kami tidak terburu-buru. Kamu pun
                tidak perlu.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <PaperFrame rotate={0.8}>
              <Image
                width={1100}
                height={733}
                unoptimized
                src="https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?auto=format&fit=crop&w=1100&q=80"
                alt="Menyeduh kopi"
                className="block w-full object-cover"
                style={{ height: 'clamp(340px,46vw,520px)', filter: IMG_FILTER }}
              />
            </PaperFrame>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
