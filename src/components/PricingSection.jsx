import { useEffect, useRef } from 'react';
import { Check, Gift } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TIERS, whatsappLink } from '../data/projects.js';
import WhatsAppButton from './WhatsAppButton.jsx';

gsap.registerPlugin(ScrollTrigger);

function formatUSD(n) {
  return `$${n.toLocaleString('en-US')}`;
}

const PLANS = [
  {
    key: 'essential',
    original: 299,
    offer: 199,
    points: [
      'Fully designed marketing website',
      'Services, doctors, gallery, testimonials & FAQ',
      'Before/after smile gallery',
      'Mobile-first & WhatsApp-ready',
    ],
  },
  {
    key: 'advanced',
    original: 599,
    offer: 399,
    highlight: true,
    points: [
      'Everything in Essential',
      'Transparent treatment pricing table',
      'Animated stats & trust badges',
      'Guided treatment-journey walkthrough',
    ],
  },
  {
    key: 'premium',
    original: 1199,
    offer: 799,
    points: [
      'Everything in Advanced',
      'Login-protected admin dashboard',
      'Live leads / appointments inbox',
      'Edit everything yourself — no developer needed',
    ],
  },
];

export default function PricingSection() {
  const gridRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !gridRef.current) return;
    const tween = gsap.from(gridRef.current.children, {
      opacity: 0,
      y: 24,
      duration: 0.5,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: { trigger: gridRef.current, start: 'top 85%' },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section id="pricing" className="relative py-20 md:py-28 border-t border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[var(--gold)]">
            <Gift size={13} /> Limited-Time Launch Offer
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[var(--text)] mt-3">
            One website, three tiers — pick what fits
          </h2>
          <div className="rule-gold mt-4" />
          <p className="mt-5 text-[var(--text-dim)] leading-relaxed">
            30% off every tier, on every one of the 7 live builds above. Prices are one-time — no monthly fee, and no
            hidden currency conversion — you pay exactly what's shown, in USD.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {PLANS.map((plan) => {
            const tier = TIERS[plan.key];
            return (
              <div
                key={plan.key}
                className={`relative rounded-2xl border p-6 ${
                  plan.highlight
                    ? 'border-[var(--gold)]/50 bg-gradient-to-b from-[var(--gold-dim)] to-white md:-translate-y-2 shadow-[0_16px_40px_rgba(161,98,7,0.14)]'
                    : 'border-[var(--border)] bg-[var(--bg-card)] shadow-sm'
                }`}
              >
                {plan.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[var(--gold)] text-[#faf9f7] text-[10px] font-bold uppercase tracking-wide px-3 py-1">
                    Most Popular
                  </span>
                )}
                <span
                  className="inline-block rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide"
                  style={{ background: `${tier.color}26`, color: tier.color, border: `1px solid ${tier.color}66` }}
                >
                  {tier.label}
                </span>

                <div className="mt-4 flex items-end gap-2 flex-wrap">
                  <span className="font-display font-extrabold text-4xl text-[var(--text)]">{formatUSD(plan.offer)}</span>
                  <span className="text-sm text-[var(--text-faint)] line-through mb-1">{formatUSD(plan.original)}</span>
                </div>
                <p className="mt-1 text-xs text-[var(--text-faint)]">one-time · your domain & hosting setup included</p>

                <ul className="mt-5 space-y-2.5">
                  {plan.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-[var(--text-dim)]">
                      <Check size={15} className="shrink-0 mt-0.5" style={{ color: tier.color }} />
                      {p}
                    </li>
                  ))}
                </ul>

                <WhatsAppButton
                  href={whatsappLink(`${tier.label} tier`)}
                  label="Choose this plan"
                  variant={plan.highlight ? 'solid' : 'outline'}
                  className="mt-6 w-full"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
