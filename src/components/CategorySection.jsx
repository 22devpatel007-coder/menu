import { useReveal } from '../lib/useReveal.js';
import CategoryIcon from './CategoryIcon.jsx';
import MenuItem from './MenuItem.jsx';

export default function CategorySection({
  category,
  currencySymbol,
  isLast,
  onPreview,
}) {
  const sectionRef = useReveal();
  const count = category.items.length;

  return (
    <section
      ref={sectionRef}
      id={`cat-${category.id}`}
      data-cat-id={category.id}
      aria-labelledby={`heading-${category.id}`}
      className="reveal scroll-mt-[calc(var(--nav-h)+12px)] pt-10 md:pt-12"
    >
      <div className="flex items-baseline justify-between gap-4">
        <div className="flex items-center gap-3 text-ink">
          <CategoryIcon id={category.id} size={28} />
          <h2
            id={`heading-${category.id}`}
            className="font-serif text-[24px] font-semibold leading-[1.2] text-ink md:text-[30px]"
          >
            {category.name}
          </h2>
        </div>

        <span className="shrink-0 font-sans text-[13px] font-normal tabular-nums text-muted">
          {String(count).padStart(2, '0')} {count === 1 ? 'item' : 'items'}
        </span>
      </div>

      <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
        {category.items.map((item) => (
          <MenuItem
            key={item.id}
            item={item}
            categoryId={category.id}
            categoryName={category.name}
            categoryImage={category.image}
            currencySymbol={currencySymbol}
            onPreview={onPreview}
          />
        ))}
      </ul>

      {!isLast && (
        <div
          aria-hidden="true"
          className="mt-10 border-t-[1.5px] border-dashed border-[#C9C3B5]"
        />
      )}
    </section>
  );
}
