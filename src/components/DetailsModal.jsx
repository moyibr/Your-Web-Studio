import { useEffect } from 'react';
import { Check, Eye, Gift, X } from 'lucide-react';
import { TIERS, whatsappLink } from '../data/projects.js';
import WhatsAppButton from './WhatsAppButton.jsx';

function formatUSD(n) {
  return `$${n.toLocaleString('en-US')}`;
}

export default function DetailsModal({ project, onClose, onPreview }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!project) return null;
  const tier = TIERS[project.tier];
  const discountPct = Math.round((1 - project.offerPrice / project.originalPrice) * 100);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-0 sm:p-6 animate-fade-up"
      style={{ animationDuration: '0.2s' }}
      onClick={onClose}
    >
      <div
        className="thin-scrollbar relative w-full sm:max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-[var(--border-hover)] bg-[var(--bg-card)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 inline-flex items-center justify-center h-9 w-9 rounded-full bg-black/40 text-white/80 hover:text-white hover:bg-black/60 transition-colors"
          aria-label="Close details"
        >
          <X size={16} />
        </button>

        {/* Header image */}
        <div className="relative h-40 sm:h-48 overflow-hidden">
          <img src={project.screenshot} alt="" className="h-full w-full object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-card)] via-[var(--bg-card)]/10 to-transparent" />
        </div>

        <div className="px-6 pb-8 -mt-6 relative">
          <span
            className="inline-block rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide mb-3"
            style={{ background: `${tier.color}26`, color: tier.color, border: `1px solid ${tier.color}55` }}
          >
            {tier.label} Tier
          </span>
          <h3 className="font-display font-bold text-3xl text-[var(--text)]">{project.name}</h3>
          <p className="text-sm text-[var(--text-faint)] mt-1">{project.city}</p>
          <p className="text-sm text-[var(--text-dim)] mt-3 leading-relaxed">{tier.blurb}</p>

          {/* Feature list */}
          <div className="mt-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--text-faint)] mb-3">
              What's included
            </h4>
            <ul className="space-y-2.5">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-[var(--text)] leading-snug">
                  <Check size={16} className="shrink-0 mt-0.5" style={{ color: tier.color }} />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Pricing block */}
          <div className="mt-7 rounded-2xl border border-[var(--gold)]/30 bg-gradient-to-br from-[var(--gold-dim)] to-transparent p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[var(--gold)]">
              <Gift size={14} />
              Launch Offer — {discountPct}% OFF
            </div>
            <div className="mt-2 flex items-end gap-3 flex-wrap">
              <span className="font-display font-extrabold text-5xl text-[var(--text)]">
                {formatUSD(project.offerPrice)}
              </span>
              <span className="text-lg text-[var(--text-faint)] line-through mb-1">
                {formatUSD(project.originalPrice)}
              </span>
              <span className="mb-1.5 rounded-full bg-[var(--gold)] text-[#faf9f7] text-[11px] font-bold px-2 py-0.5">
                SAVE {formatUSD(project.originalPrice - project.offerPrice)}
              </span>
            </div>
            <p className="mt-2 text-xs text-[var(--text-faint)]">
              One-time cost, billed in USD — your own domain, hosting setup, and a site built exactly like this, delivered within 24 hours of confirmation.
            </p>
          </div>

          <div className="mt-5 flex flex-col sm:flex-row gap-3">
            <WhatsAppButton
              href={whatsappLink(project.name)}
              label="Get this website"
              className="flex-1 !py-3.5"
            />
            <button
              onClick={() => onPreview(project)}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-hover)] py-3.5 text-sm font-semibold text-[var(--text)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors"
            >
              <Eye size={16} /> View Live Site
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
