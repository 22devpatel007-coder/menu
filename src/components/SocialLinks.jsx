import SocialIcon from './SocialIcon.jsx';

export default function SocialLinks({ links, variant = 'icon', className = '' }) {
  if (!Array.isArray(links) || links.length === 0) return null;

  const base =
    'inline-flex items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors duration-150 hover:border-gold hover:text-gold';
  const size =
    variant === 'label'
      ? 'min-h-[44px] gap-2 px-5 font-sans text-[14px] font-medium'
      : 'h-11 w-11';

  return (
    <ul
      className={`flex flex-wrap items-center justify-center gap-3 ${className}`}
    >
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={variant === 'icon' ? link.label : undefined}
            className={`${base} ${size}`}
          >
            <SocialIcon id={link.id} />
            {variant === 'label' && <span>{link.label}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}