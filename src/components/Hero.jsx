import { useEffect, useRef } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import WhatsAppButton from './WhatsAppButton.jsx';
import { whatsappLink } from '../data/projects.js';

gsap.registerPlugin(SplitText);

const STATS = [
  { value: '7', label: 'Live builds' },
  { value: 'Global', label: 'Clients welcome' },
  { value: '24hrs', label: 'Delivery turnaround' },
  { value: '30%', label: 'Launch offer' },
];

export default function Hero() {
  const headlineRef = useRef(null);
  const ctaRef = useRef(null);

  // Split-text character reveal on the headline, with a magnetic pull on
  // the primary CTA — the two "hero-level" motion moments on the page.
  // Both fully respect prefers-reduced-motion (skip to final state).
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!headlineRef.current) return;

    const split = new SplitText(headlineRef.current, { type: 'chars', charsClass: 'split-char' });
    let tween;
    if (reduceMotion) {
      gsap.set(split.chars, { opacity: 1, y: 0, rotateX: 0 });
    } else {
      tween = gsap.from(split.chars, {
        opacity: 0,
        y: 24,
        rotateX: -40,
        duration: 0.65,
        stagger: 0.014,
        ease: 'expo.out',
        delay: 0.15,
      });
    }

    return () => {
      tween?.kill();
      split.revert();
    };
  }, []);

  // Magnetic pull on the primary CTA — a single focal micro-interaction,
  // kept separate from the headline-reveal effect above.
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!ctaRef.current || reduceMotion) return;

    const el = ctaRef.current;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3' });
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.25);
      yTo((e.clientY - r.top - r.height / 2) * 0.35);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative bg-grid-dark overflow-hidden pt-32 pb-28 md:pt-44 md:pb-36"
      style={{ background: 'var(--panel-dark-bg)', color: 'var(--panel-dark-text)' }}
    >
      {/* ambient gold glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[720px] rounded-full opacity-[0.06] blur-[100px]"
        style={{ background: 'radial-gradient(circle, #c9880f, transparent 70%)' }}
      />

      {/* Smooth dark->light seam into the next section — lives entirely in
          the bottom padding strip, below the stat boxes, so it never
          touches (or fades) real content. This is what makes the
          transition gradual instead of a hard cut. */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 inset-x-0 h-24 md:h-32"
        style={{ background: 'linear-gradient(to bottom, transparent, var(--bg))' }}
      />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8 text-center">
        <div
          className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium tracking-wide"
          style={{ borderColor: 'var(--panel-dark-border)', color: 'var(--gold-bright)' }}
        >
          <Sparkles size={13} />
          Limited-Time Launch Offer — 30% off every website
        </div>

        <h1
          ref={headlineRef}
          className="font-display font-semibold text-[2.75rem] leading-[1.08] tracking-tight mt-7 md:text-7xl lg:text-[5.5rem]"
        >
          Premium websites for dental clinics, built to bring in patients.
        </h1>

        <p
          className="mx-auto mt-7 max-w-xl text-base md:text-lg leading-relaxed"
          style={{ color: 'var(--panel-dark-text-dim)' }}
        >
          Seven fully-built, fully-live demo clinics — one for every budget and style.
          Tap a card below, explore the real website, and see exactly what your
          clinic gets. Priced in USD, built for dental practices anywhere in the world.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            ref={ctaRef}
            href="#work"
            className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-sm transition-shadow duration-200 hover:shadow-[0_10px_30px_rgba(201,136,15,0.35)]"
            style={{ background: 'var(--gold)', color: '#faf9f7' }}
          >
            Explore the 7 websites
            <ArrowRight size={16} />
          </a>
          <WhatsAppButton
            href={whatsappLink('your clinic')}
            label="Talk to us on WhatsApp"
            variant="outline"
            onDark
            className="!px-7 !py-3.5"
          />
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4 max-w-2xl mx-auto">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border py-4 px-2"
              style={{ borderColor: 'var(--panel-dark-border)', background: 'rgba(250,249,247,0.04)' }}
            >
              <div className="font-display font-bold text-2xl md:text-3xl">{s.value}</div>
              <div
                className="mt-1 text-[11px] md:text-xs uppercase tracking-wide"
                style={{ color: 'var(--panel-dark-text-dim)' }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
