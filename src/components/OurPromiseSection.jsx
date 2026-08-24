import { useEffect, useRef } from 'react';
import { Check, Gift, Rocket, ShieldCheck } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { whatsappLink } from '../data/projects.js';

gsap.registerPlugin(ScrollTrigger);

const CARDS = [
  {
    icon: ShieldCheck,
    title: '7-Day Free Changes',
    blurb: 'Full peace of mind after launch — no charge, no questions asked.',
    points: [
      'Day 1–7 after full payment: unlimited free changes',
      'Day 8–30: change requests start at $29',
      'After 30 days: change requests start at $59',
      'Major redesigns or new features quoted separately',
    ],
  },
  {
    icon: Gift,
    title: 'Refer & Earn $50',
    blurb: 'Know a clinic that needs a website? Refer them and get rewarded.',
    points: [
      'You refer a clinic to DentalCraft Studio',
      'They purchase a website through your referral',
      '$50 paid to you once their payment is received',
      'No limit — 5 successful referrals = $250',
    ],
  },
  {
    icon: Rocket,
    title: 'Free SEO & Performance Setup',
    blurb: "Included with every website — built to actually get found on Google.",
    points: [
      'Optimised page titles & meta descriptions',
      'Local-business keyword targeting',
      'XML sitemap & robots.txt configuration',
      'Google Search Console setup + mobile/speed optimisation',
    ],
  },
];

export default function OurPromiseSection() {
  const gridRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(gridRef.current.children, {
        opacity: 0,
        y: 24,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: { trigger: gridRef.current, start: 'top 85%' },
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="promise" className="relative py-20 md:py-28 border-t border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[var(--gold)]">Our Promise</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[var(--text)] mt-3">
            More than just a website
          </h2>
          <div className="rule-gold mt-4" />
          <p className="mt-5 text-[var(--text-dim)] leading-relaxed">
            Every clinic that works with us gets these three things — built in, not upsold.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] shadow-sm p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--gold-dim)] text-[var(--gold)]">
                  <Icon size={20} />
                </div>
                <h3 className="font-display font-semibold text-2xl text-[var(--text)] mt-4">{card.title}</h3>
                <p className="mt-2 text-sm text-[var(--text-dim)] leading-relaxed">{card.blurb}</p>

                <ul className="mt-5 space-y-2.5">
                  {card.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-[var(--text-dim)] leading-snug">
                      <Check size={15} className="shrink-0 mt-0.5 text-[var(--gold)]" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <a
            href={whatsappLink('your clinic')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--gold)] hover:text-[var(--gold-bright)] transition-colors"
          >
            Questions about any of this? Ask us on WhatsApp →
          </a>
        </div>
      </div>
    </section>
  );
}
