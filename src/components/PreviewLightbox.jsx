import { useEffect, useState } from 'react';
import { ExternalLink, ListChecks, Loader2, X } from 'lucide-react';

export default function PreviewLightbox({ project, onClose, onDetails }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
  }, [project]);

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

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-black/90 backdrop-blur-sm animate-fade-up" style={{ animationDuration: '0.25s' }}>
      {/* Chrome bar */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 md:px-6 border-b border-white/10" style={{ background: 'var(--panel-dark-bg-2)' }}>
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex gap-1.5 shrink-0">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
          </span>
          <span className="ml-2 truncate rounded-full bg-white/5 px-3 py-1 text-xs text-[var(--text-dim)] font-mono">
            {project.url.replace('https://', '')}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onDetails(project)}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[var(--gold-dim)] px-3.5 py-1.5 text-xs font-semibold text-[var(--gold-bright)] hover:bg-[var(--gold)] hover:text-[#1c1917] transition-colors"
          >
            <ListChecks size={13} /> Details & Price
          </button>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-[var(--text-dim)] hover:text-white hover:border-white/30 transition-colors"
          >
            <ExternalLink size={13} />
            <span className="hidden sm:inline">Open in new tab</span>
          </a>
          <button
            onClick={onClose}
            className="inline-flex items-center justify-center h-8 w-8 rounded-full border border-white/15 text-[var(--text-dim)] hover:text-white hover:border-white/30 transition-colors"
            aria-label="Close preview"
          >
            <X size={15} />
          </button>
        </div>
      </div>

      {/* iframe */}
      <div className="relative flex-1 bg-white">
        {!loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[var(--bg)] text-[var(--text-dim)]">
            <Loader2 className="animate-spin" size={28} />
            <p className="text-sm">Loading {project.name}…</p>
          </div>
        )}
        <iframe
          key={project.id}
          src={project.url}
          title={`${project.name} live preview`}
          className="h-full w-full border-0"
          onLoad={() => setLoaded(true)}
        />
      </div>
    </div>
  );
}
