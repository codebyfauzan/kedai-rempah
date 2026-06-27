import WavyDivider from '@/components/WavyDivider';

export default function Footer() {
  return (
    <footer className="relative bg-void text-cream overflow-hidden">
      <WavyDivider fill="#0F0A05" />

      {/* Decorative ring */}
      <div
        aria-hidden="true"
        className="absolute rounded-full"
        style={{
          bottom: '-60px',
          left: '-40px',
          width: '260px',
          height: '260px',
          border: '16px solid rgba(196,133,58,0.05)',
        }}
      />

      <div
        className="relative max-w-[1180px] mx-auto"
        style={{
          padding:
            'clamp(60px,8vw,110px) clamp(20px,5vw,64px) clamp(34px,4vw,48px)',
        }}
      >
        <div
          className="text-center"
          style={{ marginBottom: 'clamp(48px,6vw,72px)' }}
        >
          <div
            className="font-serif font-black tracking-[-0.025em] text-parchment"
            style={{ fontSize: 'clamp(44px,9vw,118px)', lineHeight: 0.92 }}
          >
            Kedai Rempah{' '}
            <span className="italic text-amber">&lsquo;78</span>
          </div>
          <p
            className="font-serif italic text-amber"
            style={{
              fontSize: 'clamp(17px,2vw,24px)',
              margin: 'clamp(16px,2vw,22px) 0 0',
            }}
          >
            Kopi lama, cerita baru.
          </p>
        </div>

        <div
          className="flex items-center gap-[18px] text-amber/50"
          style={{ marginBottom: 'clamp(44px,5vw,60px)' }}
        >
          <span className="flex-1 h-px bg-[linear-gradient(90deg,transparent,currentColor)]" />
          <span className="text-[15px]">✦</span>
          <span className="flex-1 h-px bg-[linear-gradient(90deg,currentColor,transparent)]" />
        </div>

        <div
          className="grid"
          style={{
            gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))',
            gap: 'clamp(28px,4vw,48px)',
            marginBottom: 'clamp(48px,6vw,72px)',
          }}
        >
          <div>
            <div className="text-[10.5px] font-semibold tracking-[0.26em] uppercase text-cinnamon mb-[12px]">
              Didirikan
            </div>
            <div className="font-serif text-[22px] text-parchment">
              Est. 1978
            </div>
          </div>
          <div>
            <div className="text-[10.5px] font-semibold tracking-[0.26em] uppercase text-cinnamon mb-[12px]">
              Alamat
            </div>
            <div className="text-[15px] leading-[1.6] text-tag">
              Jl. Patimura No. 17,
              <br />
              Pontianak Kota
            </div>
          </div>
          <div>
            <div className="text-[10.5px] font-semibold tracking-[0.26em] uppercase text-cinnamon mb-[12px]">
              Jam Buka
            </div>
            <div className="text-[15px] leading-[1.6] text-tag">
              07.00 – 22.00 WIB
              <br />
              setiap hari
            </div>
          </div>
          <div>
            <div className="text-[10.5px] font-semibold tracking-[0.26em] uppercase text-cinnamon mb-[12px]">
              Ikuti
            </div>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener"
              className="text-[15px] text-cream no-underline pb-[3px] bg-[linear-gradient(var(--color-amber),var(--color-amber))] bg-no-repeat bg-[position:0_100%] bg-[length:0%_1px] [transition:background-size_.4s_ease] hover:bg-[length:100%_1px]"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="text-center text-xs tracking-[0.04em] text-tag/50">
          © 2026 Kedai Rempah &lsquo;78. Semua hak dilindungi.
        </div>
      </div>
    </footer>
  );
}
