import Image from 'next/image';

const HERO_FILTER = 'saturate(0.82) contrast(1.02) brightness(0.74) sepia(0.18)';

export default function Hero() {
  return (
    <header
      id="top"
      className="relative min-h-screen flex flex-col overflow-hidden"
    >
      <Image
        fill
        priority
        unoptimized
        src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1900&q=80"
        alt="Suasana kedai"
        className="object-cover"
        style={{ filter: HERO_FILTER }}
        sizes="100vw"
      />

      {/* Tonal gradient + inset vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg,rgba(22,15,8,0.62) 0%,rgba(22,15,8,0.28) 38%,rgba(22,15,8,0.55) 70%,rgba(22,15,8,0.96) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ boxShadow: 'inset 0 0 240px 60px rgba(22,15,8,0.7)' }}
      />

      {/* Est. 1978 seal */}
      <div
        aria-hidden="true"
        className="absolute flex items-center justify-center rounded-full border-[1.5px] border-cream/55 opacity-90"
        style={{
          top: 'clamp(96px,14vh,150px)',
          right: 'clamp(20px,5vw,72px)',
          width: 'clamp(96px,13vw,142px)',
          height: 'clamp(96px,13vw,142px)',
          transform: 'rotate(-7deg)',
        }}
      >
        <div className="absolute inset-[7px] rounded-full border border-cream/30" />
        <div className="text-center text-cream leading-none">
          <div className="text-[9px] tracking-[0.36em] uppercase mb-[6px] pl-[0.36em]">
            Est
          </div>
          <div className="font-serif font-extrabold tracking-[0.02em] text-[clamp(26px,4vw,38px)]">
            1978
          </div>
          <div className="text-[8px] tracking-[0.3em] uppercase mt-[6px] pl-[0.3em]">
            Pontianak
          </div>
        </div>
      </div>

      {/* Content — anchored to bottom-center */}
      <div
        className="relative z-[2] w-full max-w-[1180px] mt-auto mx-auto"
        style={{
          padding:
            'clamp(92px,14vh,150px) clamp(20px,5vw,64px) clamp(56px,9vh,108px)',
        }}
      >
        <div className="text-xs font-semibold tracking-[0.4em] uppercase text-amber mb-[clamp(20px,3vh,32px)]">
          Est. 1978 — Pontianak
        </div>

        <h1
          className="font-serif font-black tracking-[-0.025em] text-parchment m-0"
          style={{
            fontSize: 'clamp(50px,min(14vw,26vh),232px)',
            lineHeight: 0.86,
            textShadow: '0 2px 30px rgba(0,0,0,0.4)',
          }}
        >
          Kedai
          <br />
          Rempah{' '}
          <span className="italic font-extrabold text-cream">&lsquo;78</span>
        </h1>

        <div
          className="flex items-center gap-[18px] text-amber max-w-[520px]"
          style={{ margin: 'clamp(28px,4vh,40px) 0 clamp(22px,3vh,30px)' }}
        >
          <span className="text-[18px]">✦</span>
          <span className="flex-1 h-px bg-[linear-gradient(90deg,currentColor,transparent)]" />
        </div>

        <p
          className="font-serif italic font-medium text-cream m-0 max-w-[560px]"
          style={{
            fontSize: 'clamp(22px,3.4vw,34px)',
            marginBottom: 'clamp(34px,5vh,48px)',
          }}
        >
          Kopi lama, cerita baru.
        </p>

        <a
          href="#menu"
          className="group inline-flex items-center gap-[14px] text-[13px] font-semibold tracking-[0.2em] uppercase text-parchment no-underline border-[1.5px] border-amber rounded-[2px] px-[34px] py-[18px] [transition:all_.4s_cubic-bezier(.2,.7,.2,1)] hover:bg-amber hover:text-bark"
        >
          Lihat Menu Kami <span className="text-[16px]">→</span>
        </a>
      </div>
    </header>
  );
}
