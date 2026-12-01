'use client';
import { useEffect, useRef, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiArrowUp } from 'react-icons/fi';
import { site } from '../data/site';

// Mouse ke peeche narm roshni, back to top button aur WhatsApp button
export default function Extras() {
  const glow = useRef(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const el = glow.current;
    const fine =
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onMove = (e) => {
      if (!fine || !el) return;
      el.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
      el.style.opacity = '1';
    };
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <div ref={glow} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-0 h-[400px] w-[400px] rounded-full bg-accent/10 opacity-0 blur-3xl transition-opacity duration-500" />
      <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
        {showTop && (
          <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface shadow-sm transition hover:-translate-y-1">
            <FiArrowUp />
          </button>
        )}
        {site.socials.whatsapp && (
          <a href={site.socials.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="grid h-12 w-12 place-items-center rounded-full bg-emerald-500 text-white shadow-lg transition hover:-translate-y-1">
            <FaWhatsapp size={24} />
          </a>
        )}
      </div>
    </>
  );
}
