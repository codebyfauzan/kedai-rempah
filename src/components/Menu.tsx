import WavyDivider from '@/components/WavyDivider';
import Reveal from '@/components/Reveal';

const ITEMS = [
  {
    name: 'Kopi Hitam Tua',
    price: 'Rp 12.000',
    desc: 'Robusta pilihan, diseduh tubruk, pahit yang jujur.',
    rotate: '-0.7deg',
  },
  {
    name: 'Kopi Susu Rempah',
    price: 'Rp 18.000',
    desc: 'Kopi susu dengan sentuhan kayu manis dan cengkeh.',
    rotate: '0.7deg',
  },
  {
    name: 'Es Kopi Kampung',
    price: 'Rp 20.000',
    desc: 'Kopi dingin dengan gula aren asli.',
    rotate: '0.5deg',
  },
  {
    name: "Teh Tarik Rempah '78",
    price: 'Rp 15.000',
    desc: 'Resep sejak hari pertama buka.',
    rotate: '-0.5deg',
  },
];

const DASHED =
  'repeating-linear-gradient(90deg,rgba(43,31,20,0.4) 0 5px,transparent 5px 10px)';

export default function Menu() {
  return (
    <section id="menu" className="relative bg-espresso text-parchment">
      <WavyDivider fill="#1C140B" />

      <div
        className="relative max-w-[1100px] mx-auto"
        style={{ padding: 'clamp(64px,9vw,128px) clamp(20px,5vw,64px)' }}
      >
        <Reveal
          className="text-center"
          style={{ marginBottom: 'clamp(48px,7vw,80px)' }}
        >
          <div className="text-xs font-semibold tracking-[0.34em] uppercase text-amber mb-[18px]">
            Daftar Seduhan
          </div>
          <h2
            className="font-serif font-extrabold tracking-[-0.02em] text-parchment m-0"
            style={{ fontSize: 'clamp(40px,6vw,76px)' }}
          >
            Menu Kami
          </h2>
          <div className="flex items-center justify-center gap-[16px] text-amber max-w-[200px] mx-auto mt-[24px]">
            <span className="flex-1 h-px bg-[linear-gradient(90deg,transparent,currentColor)]" />
            <span className="text-[16px]">✦</span>
            <span className="flex-1 h-px bg-[linear-gradient(90deg,currentColor,transparent)]" />
          </div>
        </Reveal>

        <div
          className="grid"
          style={{
            gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
            gap: 'clamp(22px,3vw,38px)',
          }}
        >
          {ITEMS.map((item) => (
            <Reveal key={item.name}>
              <div
                className="menu-tag relative bg-tag text-deepbrown px-[30px] pt-[30px] pb-[28px] shadow-[0_22px_44px_rgba(0,0,0,0.4)] [transform:rotate(var(--rot))] [transition:transform_.4s_cubic-bezier(.2,.7,.2,1),box-shadow_.4s_ease] hover:[transform:rotate(0deg)_translateY(-6px)] hover:shadow-[0_30px_56px_rgba(0,0,0,0.5)]"
                style={{ ['--rot' as string]: item.rotate }}
              >
                <span className="absolute top-[9px] left-[9px] w-[11px] h-[11px] rounded-full bg-espresso/55" />
                <div className="flex justify-between items-baseline gap-[18px]">
                  <h3
                    className="font-serif font-bold tracking-[-0.01em] m-0"
                    style={{ fontSize: 'clamp(22px,2.4vw,28px)' }}
                  >
                    {item.name}
                  </h3>
                  <span
                    className="font-serif font-extrabold text-rust whitespace-nowrap"
                    style={{ fontSize: 'clamp(19px,2vw,24px)' }}
                  >
                    {item.price}
                  </span>
                </div>
                <div
                  className="h-px my-[14px]"
                  style={{ background: DASHED }}
                />
                <p
                  className="m-0 text-cocoa"
                  style={{ fontSize: '14.5px', lineHeight: 1.6 }}
                >
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
