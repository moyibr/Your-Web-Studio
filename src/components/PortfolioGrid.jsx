import { Clock, Info } from 'lucide-react';
import { PROJECTS } from '../data/projects.js';
import ProjectCard from './ProjectCard.jsx';

// Scroll-reveal animation removed entirely (debugging a report that cards
// weren't visible on a real device) — cards now render at full opacity
// immediately, no GSAP/ScrollTrigger involved here at all.
export default function PortfolioGrid({ onPreview, onDetails }) {
  return (
    <section id="work" className="relative py-20 md:py-28 border-y border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[var(--gold)]">Our Work</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[var(--text)] mt-3">
            Seven real, live websites — not mockups
          </h2>
          <div className="rule-gold mt-4" />
          <p className="mt-5 text-[var(--text-dim)] leading-relaxed">
            Every card below is a fully working, deployed website. Tap{' '}
            <span className="text-[var(--text)] font-medium">Live Preview</span> to open and use it right here, or{' '}
            <span className="text-[var(--text)] font-medium">Details & Price</span> to see exactly what's included.
          </p>
        </div>

        <div className="mx-auto mb-14 flex max-w-2xl flex-col gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card-2)] px-5 py-4 sm:flex-row sm:items-center sm:justify-center sm:gap-6 sm:py-3.5">
          <span className="inline-flex items-center gap-2 text-xs text-[var(--text-dim)]">
            <Info size={14} className="shrink-0 text-[var(--gold)]" />
            These are demo websites to showcase our work — not for sale as-is.
          </span>
          <span className="hidden h-4 w-px bg-[var(--border)] sm:block" />
          <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text)]">
            <Clock size={14} className="shrink-0 text-[var(--text-dim)]" />
            Your own branded website is delivered within 24 hours of confirmation.
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} onPreview={onPreview} onDetails={onDetails} />
          ))}
        </div>
      </div>
    </section>
  );
}
