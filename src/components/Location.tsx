import Image from 'next/image';
import WavyDivider from '@/components/WavyDivider';
import Reveal from '@/components/Reveal';
import PaperFrame from '@/components/PaperFrame';

const IMG_FILTER = 'saturate(0.8) sepia(0.16) contrast(1.02)';

export default function Location() {
  return (
    <section id="location" className="relative bg-sand text-deepbrown">
      <WavyDivider fill="#E6D6B8" />

      <div
        className="max-w-[1180px] mx-auto"
        style={{ padding: 'clamp(64px,9vw,128px) clamp(20px,5vw,64px)' }}
      >
        <div
          className="grid items-center"
          style={{
            gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
            gap: 'clamp(40px,6vw,80px)',
          }}
        >
          <Reveal>
            <div className="text-xs font-semibold tracking-[0.34em] uppercase text-cinnamon mb-[clamp(22px,3vw,32px)]">
              Kunjungi Kami
            </div>
            <h2
              className="font-serif font-extrabold tracking-[-0.02em] text-deepbrown m-0"
              style={{
                fontSize: 'clamp(36px,5.5vw,72px)',
                lineHeight: 1.0,
                marginBottom: 'clamp(32px,4vw,44px)',
              }}
            >
              Kami tidak
              <br />
              kemana-mana.
            </h2>

            <div
              className="flex flex-col gap-[20px]"
              style={{ marginBottom: 'clamp(32px,4vw,44px)' }}
            >
              <div>
                <div className="text-[10.5px] font-semibold tracking-[0.26em] uppercase text-cinnamon mb-[7px]">
                  Alamat
                </div>
                <div
                  className="text-mochbrown"
                  style={{ fontSize: 'clamp(15px,1.3vw,18px)', lineHeight: 1.5 }}
                >
                  Jl. Patimura No. 17, Pontianak Kota, Kalimantan Barat
                </div>
              </div>
              <div>
                <div className="text-[10.5px] font-semibold tracking-[0.26em] uppercase text-cinnamon mb-[7px]">
                  Jam Buka
                </div>
                <div
                  className="text-mochbrown"
                  style={{ fontSize: 'clamp(15px,1.3vw,18px)', lineHeight: 1.5 }}
                >
                  Setiap hari, 07.00 — 22.00 WIB
                </div>
              </div>
            </div>

            <blockquote
              className="font-serif italic font-medium text-deepbrown border-l-2 border-amber pl-[22px] m-0"
              style={{
                fontSize: 'clamp(22px,2.6vw,32px)',
                lineHeight: 1.25,
                marginBottom: 'clamp(32px,4vw,40px)',
              }}
            >
              &ldquo;Kursi selalu ada. Kopi selalu panas.&rdquo;
            </blockquote>

            <a
              href="https://maps.google.com/?q=Jl.+Patimura+No.+17+Pontianak"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-[12px] text-xs font-semibold tracking-[0.2em] uppercase text-deepbrown no-underline border-[1.5px] border-deepbrown rounded-[2px] px-[30px] py-[16px] [transition:all_.4s_cubic-bezier(.2,.7,.2,1)] hover:bg-amber hover:border-amber"
            >
              Lihat di Google Maps <span className="text-[15px]">→</span>
            </a>
          </Reveal>

          <Reveal>
            <PaperFrame rotate={-1} shadow="0 26px 54px rgba(43,31,20,0.26)">
              <Image
                width={1100}
                height={733}
                unoptimized
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1100&q=80"
                alt="Lokasi kedai"
                className="block w-full object-cover"
                style={{ height: 'clamp(320px,42vw,480px)', filter: IMG_FILTER }}
              />
              {/* '78 badge */}
              <div
                className="absolute flex items-center justify-center rounded-full border-[1.5px] border-amber bg-sand"
                style={{
                  top: '-18px',
                  right: '-10px',
                  width: '88px',
                  height: '88px',
                  transform: 'rotate(8deg)',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.18)',
                }}
              >
                <span className="font-serif font-extrabold text-[24px] text-rust">
                  &lsquo;78
                </span>
              </div>
            </PaperFrame>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
