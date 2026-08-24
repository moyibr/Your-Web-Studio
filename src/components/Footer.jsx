import { MessageCircle, Phone } from 'lucide-react';
import { WHATSAPP_NUMBER, whatsappLink } from '../data/projects.js';

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative bg-grid-dark py-14"
      style={{ background: 'var(--panel-dark-bg)', color: 'var(--panel-dark-text)' }}
    >
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-8">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 font-display font-semibold text-xl">
              <span className="inline-block h-2 w-2 rounded-full" style={{ background: 'var(--gold)' }} />
              DentalCraft <span className="text-gradient-gold">Studio</span>
            </div>
            <p className="mt-2 text-sm max-w-sm" style={{ color: 'var(--panel-dark-text-dim)' }}>
              Websites built and demoed live for dental clinics worldwide — designed to turn visitors into
              booked appointments. Remote team, USD pricing, no timezone excuses.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={whatsappLink('your clinic')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] text-[#faf9f7] px-5 py-3 text-sm font-semibold hover:bg-[var(--gold-bright)] transition-colors"
            >
              <MessageCircle size={16} /> WhatsApp us
            </a>
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition-colors hover:text-[var(--gold-bright)]"
              style={{ borderColor: 'var(--panel-dark-border)', color: 'var(--panel-dark-text-dim)' }}
            >
              <Phone size={15} /> +91 96256 33168
            </a>
          </div>
        </div>

        <div
          className="mt-10 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
          style={{ borderColor: 'var(--panel-dark-border)', color: 'var(--panel-dark-text-dim)' }}
        >
          <p>© {new Date().getFullYear()} DentalCraft Studio. All sites shown above are demos built to showcase our work — your own branded website is delivered within 24 hours of confirmation. All prices in USD.</p>
          <p>Built with Claude Code.</p>
        </div>
      </div>
    </footer>
  );
}
