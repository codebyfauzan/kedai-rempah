'use client';

import { useEffect, useState, type CSSProperties } from 'react';

const NAV_LINKS = [
  { href: '#about', label: 'Cerita Kami' },
  { href: '#menu', label: 'Menu' },
  { href: '#location', label: 'Kunjungi' },
];

// Animated underline shared by desktop nav + footer-style links
const underlineLink =
  "text-cream no-underline pb-[3px] bg-[linear-gradient(var(--color-amber),var(--color-amber))] " +
  "bg-no-repeat bg-[position:0_100%] bg-[length:0%_1px] [transition:background-size_.4s_ease] " +
  "hover:bg-[length:100%_1px]";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Solidify navbar past 48px of scroll (matches reference)
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setScrolled(y > 48);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile breakpoint at 720px (reference uses innerWidth < 720)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 719px)');
    const apply = () => {
      setIsMobile(mq.matches);
      if (!mq.matches) setMenuOpen(false);
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  const navStyle: CSSProperties = {
    padding: scrolled
      ? '14px clamp(20px,5vw,64px)'
      : '24px clamp(20px,5vw,64px)',
    background: scrolled ? 'rgba(22,15,8,0.84)' : 'rgba(22,15,8,0)',
    backdropFilter: scrolled ? 'blur(11px) saturate(1.1)' : 'none',
    WebkitBackdropFilter: scrolled ? 'blur(11px) saturate(1.1)' : 'none',
    borderBottom: scrolled
      ? '1px solid rgba(232,201,138,0.28)'
      : '1px solid rgba(232,201,138,0)',
    transition: 'all 0.5s cubic-bezier(.2,.7,.2,1)',
  };

  return (
    <nav
      style={navStyle}
      className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between"
    >
      <a
        href="#top"
        className="flex items-center gap-[9px] no-underline text-parchment"
      >
        <span className="font-serif font-extrabold tracking-[-0.01em] text-[clamp(17px,5.2vw,21px)]">
          Kedai Rempah
        </span>
        <span className="font-serif italic font-semibold text-amber text-[clamp(17px,5.2vw,21px)]">
          &lsquo;78
        </span>
      </a>

      {/* Desktop nav */}
      {!isMobile && (
        <div className="flex items-center gap-[clamp(16px,3vw,40px)]">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className={`text-[11px] font-semibold tracking-[0.22em] uppercase ${underlineLink}`}
            >
              {label}
            </a>
          ))}
        </div>
      )}

      {/* Hamburger — mobile only */}
      {isMobile && (
        <button
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={menuOpen}
          className="flex flex-col justify-center gap-[5px] w-11 h-11 p-[11px] bg-transparent border border-cream/40 rounded-[2px] cursor-pointer"
        >
          <span className="block h-[1.5px] w-full bg-cream" />
          <span className="block h-[1.5px] w-full bg-cream" />
          <span className="block h-[1.5px] w-[70%] bg-cream" />
        </button>
      )}

      {/* Mobile dropdown */}
      {isMobile && menuOpen && (
        <div className="absolute top-full left-0 right-0 flex flex-col bg-[rgba(22,15,8,0.97)] backdrop-blur-[11px] border-t border-b border-cream/20 px-[clamp(20px,5vw,64px)] pt-2 pb-[18px]">
          {NAV_LINKS.map(({ href, label }, i) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={`text-xs font-semibold tracking-[0.22em] uppercase text-cream no-underline py-4 ${
                i < NAV_LINKS.length - 1 ? 'border-b border-cream/10' : ''
              }`}
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
