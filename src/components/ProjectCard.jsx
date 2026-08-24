import { Eye, ListChecks, MapPin } from 'lucide-react';
import { TIERS } from '../data/projects.js';

export default function ProjectCard({ project, onPreview, onDetails }) {
  const tier = TIERS[project.tier];

  return (
    <div
      className="reveal-card group relative rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden shadow-[0_1px_2px_rgba(28,25,23,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-12px_rgba(28,25,23,0.18)] hover:border-[var(--border-hover)]"
    >
      {/* Screenshot */}
      <button
        onClick={() => onPreview(project)}
        className="relative block w-full aspect-[16/10] overflow-hidden bg-[var(--bg-card-2)]"
        aria-label={`Live preview of ${project.name}`}
      >
        <img
          src={project.screenshot}
          alt={`${project.name} website preview`}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-white text-[var(--text)] px-4 py-2 text-xs font-semibold translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <Eye size={14} /> Live Preview
          </span>
        </div>
        <span
          className="absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide backdrop-blur-sm"
          style={{ background: `${tier.color}26`, color: tier.color, border: `1px solid ${tier.color}66` }}
        >
          {tier.label}
        </span>
      </button>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display font-semibold text-xl text-[var(--text)] leading-snug">{project.name}</h3>
        <div className="mt-1 flex items-center gap-1.5 text-xs text-[var(--text-faint)]">
          <MapPin size={12} />
          {project.city}
        </div>
        <p className="mt-3 text-sm text-[var(--text-dim)] leading-relaxed line-clamp-2">{project.tagline}</p>

        <div className="mt-5 flex items-center gap-2">
          <button
            onClick={() => onPreview(project)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-hover)] py-2.5 text-xs font-semibold text-[var(--text)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors"
          >
            <Eye size={14} /> Live Preview
          </button>
          <button
            onClick={() => onDetails(project)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--gold-dim)] py-2.5 text-xs font-semibold text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[#faf9f7] transition-colors"
          >
            <ListChecks size={14} /> Details & Price
          </button>
        </div>
      </div>
    </div>
  );
}
