import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton({ href, label = 'Chat on WhatsApp', className = '', variant = 'solid', onDark = false }) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-semibold text-sm transition-all duration-200 whitespace-nowrap';
  const solid =
    'bg-[var(--gold)] text-[#faf9f7] hover:bg-[var(--gold-bright)] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(161,98,7,0.35)]';
  const outlineLight =
    'border border-[var(--border-hover)] text-[var(--text)] hover:border-[var(--gold)] hover:text-[var(--gold)]';
  const outlineDark =
    'border text-[var(--panel-dark-text)] hover:text-[var(--gold-bright)]';

  const variantClass = variant === 'solid' ? solid : onDark ? outlineDark : outlineLight;
  const style = variant !== 'solid' && onDark
    ? { borderColor: 'var(--panel-dark-border)' }
    : undefined;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={style}
      className={`${base} ${variantClass} ${className}`}
    >
      <MessageCircle size={17} strokeWidth={2.25} />
      {label}
    </a>
  );
}
