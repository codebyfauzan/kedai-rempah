'use client';

import { useState } from 'react';
import Reveal from '@/components/Reveal';
import WavyDivider from '@/components/WavyDivider';

const SLUGS = [
  'photo-1447933601403-0c6688de566e',
  'photo-1461023058943-07fcbe16d735',
  'photo-1495474472287-4d71bcdd2085',
  'photo-1442512595331-e89e73853f31',
  'photo-1501339847302-ac426a4a7cbb',
  'photo-1514432324607-a09d9b4aefdd',
  'photo-1424746219973-8fe3bd07d8e3',
  'photo-1559496417-e7f25cb247f3',
  'photo-1453614512568-c4024d13c247',
  'photo-1521017432531-fbd92d768814',
  'photo-1509042239860-f550ce710b93',
  'photo-1498804103079-a6351b050096',
  'photo-1517248135467-4c7edcad34c4',
];

const GALLERY = SLUGS.map(
  (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=70`
);

const IMG_FILTER = 'saturate(0.82) sepia(0.14) contrast(1.02) brightness(0.96)';
const FALLBACK_BG =
  'repeating-linear-gradient(45deg,#D8C29A 0 11px,#cdb488 11px 22px)';

export default function Ambiance() {
  const [errored, setErrored] = useState<Record<number, boolean>>({});

  return (
    <section id="ambiance" className="relative bg-void text-parchment">
      <WavyDivider fill="#0F0A05" />

      <div
        className="max-w-[1280px] mx-auto"
        style={{
          padding:
            'clamp(64px,9vw,120px) clamp(16px,4vw,56px) clamp(56px,8vw,96px)',
        }}
      >
        <Reveal
          className="text-center"
          style={{ marginBottom: 'clamp(40px,6vw,72px)' }}
        >
          <div className="text-xs font-semibold tracking-[0.34em] uppercase text-amber mb-[16px]">
            Suasana
          </div>
          <h2
            className="font-serif font-bold italic tracking-[-0.02em] text-cream m-0"
            style={{ fontSize: 'clamp(32px,5vw,60px)' }}
          >
            Di dalam kedai
          </h2>
        </Reveal>

        <div style={{ columnWidth: '248px', columnGap: '14px' }}>
          {GALLERY.map((src, i) => (
            <div
              key={src}
              className="break-inside-avoid mb-[14px] p-[9px] bg-sand shadow-[0_14px_30px_rgba(0,0,0,0.45)] [transform:rotate(0deg)] [transition:transform_.45s_cubic-bezier(.2,.7,.2,1)] hover:[transform:rotate(-1.4deg)_scale(1.012)]"
              style={
                errored[i]
                  ? { aspectRatio: '3 / 4', background: FALLBACK_BG }
                  : undefined
              }
            >
              {!errored[i] && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={src}
                  alt="Suasana kedai"
                  loading="lazy"
                  onError={() => setErrored((p) => ({ ...p, [i]: true }))}
                  className="block w-full h-auto min-h-[120px] object-cover bg-tag"
                  style={{ filter: IMG_FILTER }}
                />
              )}
            </div>
          ))}
        </div>

        <Reveal>
          <p
            className="text-center font-serif italic font-medium text-parchment tracking-[-0.015em] mx-auto max-w-[18ch]"
            style={{
              fontSize: 'clamp(26px,4vw,52px)',
              marginTop: 'clamp(48px,7vw,88px)',
            }}
          >
            Datang sekali, kamu akan mengerti.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
