import { useEffect, useRef } from 'react';
import CategoryIcon from './CategoryIcon.jsx';

export default function CategoryNav({ categories, activeId, onSelect }) {
  const listRef = useRef(null);
  const chipRefs = useRef({});

  useEffect(() => {
    const list = listRef.current;
    const chip = chipRefs.current[activeId];
    if (!list || !chip) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    const left = chip.offsetLeft - (list.clientWidth - chip.offsetWidth) / 2;

    list.scrollTo({
      left: Math.max(0, left),
      behavior: reduced ? 'auto' : 'smooth',
    });
  }, [activeId, categories]);

  if (!categories || categories.length === 0) {
    return null;
  }

  const handleChipClick = (e, id) => {
    e.preventDefault();
    onSelect(id);

    const section = document.getElementById(`cat-${id}`);
    if (section) {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
      section.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <nav
      aria-label="Menu categories"
      className="sticky top-0 z-20 w-full border-b border-line bg-paper/95 backdrop-blur-[8px]"
    >
      <ul
        ref={listRef}
        className="no-scrollbar relative mx-auto flex h-[var(--nav-h)] w-full max-w-[1120px] items-center gap-2 overflow-x-auto px-4 sm:px-6 lg:px-8"
      >
        {categories.map((cat) => {
          const isActive = cat.id === activeId;
          return (
            <li key={cat.id} className="shrink-0">
              <a
                ref={(el) => {
                  if (el) {
                    chipRefs.current[cat.id] = el;
                  } else {
                    delete chipRefs.current[cat.id];
                  }
                }}
                href={`#cat-${cat.id}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={(e) => handleChipClick(e, cat.id)}
                className={`inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border px-4 font-sans text-[14px] font-medium transition-colors duration-150 ${
                  isActive
                    ? 'border-ink bg-ink text-white'
                    : 'border-line bg-surface text-ink hover:border-gold'
                }`}
              >
                <CategoryIcon id={cat.id} size={18} />
                <span>{cat.name}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
