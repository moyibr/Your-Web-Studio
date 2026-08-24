import { useEffect, useState } from 'react';
import WhatsAppButton from './WhatsAppButton.jsx';
import { whatsappLink } from '../data/projects.js';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Header starts transparent over the dark hero panel (light text); once
  // scrolled past it, it switches to a solid ivory bar with dark text.
  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled ? 'border-b shadow-sm' : 'border-b border-transparent'
      }`}
      style={{
        // Near-opaque solid instead of backdrop-blur — visually almost
        // identical here, but avoids a continuously-active blur filter on
        // a `fixed` element (expensive to composite on scroll, especially
        // on lower-end phones).
        background: scrolled ? 'rgba(250,249,247,0.98)' : 'transparent',
        borderColor: scrolled ? 'var(--border)' : 'transparent',
        color: scrolled ? 'var(--text)' : 'var(--panel-dark-text)',
      }}
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-display font-semibold text-xl tracking-tight">
          <span className="inline-block h-2 w-2 rounded-full" style={{ background: 'var(--gold)' }} />
          DentalCraft <span className="text-gradient-gold">Studio</span>
        </a>

        <nav
          className="hidden md:flex items-center gap-8 text-sm"
          style={{ color: scrolled ? 'var(--text-dim)' : 'var(--panel-dark-text-dim)' }}
        >
          <a href="#work" className="hover:opacity-70 transition-opacity">Our Work</a>
          <a href="#pricing" className="hover:opacity-70 transition-opacity">Pricing</a>
          <a href="#contact" className="hover:opacity-70 transition-opacity">Contact</a>
        </nav>

        <WhatsAppButton
          href={whatsappLink('your clinic')}
          label="Get Your Website"
          className="!px-4 !py-2 text-[13px] md:!px-5 md:!py-2.5 md:text-sm"
        />
      </div>
    </header>
  );
}
