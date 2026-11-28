import { useEffect, useMemo, useRef, useState } from 'react';
import CategoryIcon from './components/CategoryIcon.jsx';
import CategoryNav from './components/CategoryNav.jsx';
import CategorySection from './components/CategorySection.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import SearchBar from './components/SearchBar.jsx';
import { getMenu } from './lib/getMenu.js';
import { safeImageUrl } from './lib/format.js';

export default function App() {
  const [menu, setMenu] = useState(null);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState('');
  const [preview, setPreview] = useState(null);
  const manualScrollUntilRef = useRef(0);

  useEffect(() => {
    let cancelled = false;

    getMenu()
      .then((data) => {
        if (cancelled) return;
        setMenu(data);

        const name = data?.cafe?.name;
        const tagline = data?.cafe?.tagline;
        if (name) {
          document.title = `${name} | Menu`;
          const metaDesc = document.querySelector('meta[name="description"]');
          if (metaDesc) {
            metaDesc.setAttribute(
              'content',
              tagline ? `${name} - ${tagline}` : name
            );
          }
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!preview) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setPreview(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [preview]);

  const showcasePhotos = useMemo(() => {
    if (!menu?.categories) return [];
    const pickIds = ['burger-bites', 'coffee-collection', 'pizza-perfection'];
    return pickIds
      .map((id) => menu.categories.find((cat) => cat.id === id))
      .filter((cat) => cat && safeImageUrl(cat.image))
      .map((cat) => ({ id: cat.id, src: safeImageUrl(cat.image) }));
  }, [menu]);

  const visibleCategories = useMemo(() => {
    if (!menu?.categories) return [];
    const normalized = query.trim().toLowerCase();
    if (!normalized) return menu.categories;

    return menu.categories
      .map((category) => ({
        ...category,
        items: category.items.filter((item) =>
          item.name.toLowerCase().includes(normalized)
        ),
      }))
      .filter((category) => category.items.length > 0);
  }, [menu, query]);

  const visibleIdsKey = useMemo(
    () => visibleCategories.map((cat) => cat.id).join(','),
    [visibleCategories]
  );

  const resolvedActiveId = useMemo(() => {
    if (visibleCategories.length === 0) return '';
    const exists = visibleCategories.some((cat) => cat.id === activeId);
    return exists ? activeId : visibleCategories[0].id;
  }, [activeId, visibleCategories]);

  useEffect(() => {
    if (visibleCategories.length === 0) {
      setActiveId('');
      return;
    }

    setActiveId((prev) =>
      visibleCategories.some((cat) => cat.id === prev)
        ? prev
        : visibleCategories[0].id
    );

    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const orderedIds = visibleCategories.map((cat) => cat.id);
    const intersecting = new Set();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const catId = entry.target.getAttribute('data-cat-id');
          if (!catId) continue;
          if (entry.isIntersecting) {
            intersecting.add(catId);
          } else {
            intersecting.delete(catId);
          }
        }

        if (Date.now() < manualScrollUntilRef.current) {
          return;
        }

        const firstVisible = orderedIds.find((id) => intersecting.has(id));
        if (firstVisible) {
          setActiveId(firstVisible);
        }
      },
      { rootMargin: '-72px 0px -55% 0px' }
    );

    for (const id of orderedIds) {
      const el = document.getElementById(`cat-${id}`);
      if (el) {
        observer.observe(el);
      }
    }

    return () => {
      observer.disconnect();
    };
  }, [visibleIdsKey]);

  const handleSelectCategory = (id) => {
    manualScrollUntilRef.current = Date.now() + 700;
    setActiveId(id);
  };

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper px-4 text-center">
        <p className="font-sans text-[16px] text-muted">
          Menu could not be loaded. Please try again.
        </p>
      </div>
    );
  }

  if (!menu) {
    return <div className="min-h-screen bg-paper" />;
  }

  const { cafe } = menu;

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <Header cafe={cafe} showcasePhotos={showcasePhotos} />

      <SearchBar value={query} onChange={setQuery} />

      <CategoryNav
        categories={visibleCategories}
        activeId={resolvedActiveId}
        onSelect={handleSelectCategory}
      />

      <main className="mx-auto w-full max-w-[1120px] flex-1 px-4 sm:px-6 lg:px-8">
        {visibleCategories.length === 0 ? (
          <p className="py-16 text-center font-sans text-[16px] text-muted">
            No items found.
          </p>
        ) : (
          visibleCategories.map((category, index) => (
            <CategorySection
              key={category.id}
              category={category}
              currencySymbol={cafe.currencySymbol}
              isLast={index === visibleCategories.length - 1}
              onPreview={setPreview}
            />
          ))
        )}
      </main>

      <Footer cafe={cafe} />

      {preview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-preview-title"
          onClick={() => setPreview(null)}
          className="fixed inset-0 z-30 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-[4px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[420px] overflow-hidden rounded-[20px] border border-line bg-surface p-3"
          >
            <div className="relative overflow-hidden rounded-[14px] border border-line bg-paper">
              <img
                src={preview.photoSrc}
                alt={preview.item.name}
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setPreview(null)}
                aria-label="Close photo preview"
                className="absolute top-2.5 right-2.5 flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full border border-line bg-surface/95 text-ink transition-colors duration-150 hover:border-gold"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="px-2 pt-4 pb-2">
              <div className="flex items-center gap-2 text-muted">
                <CategoryIcon id={preview.categoryId} size={16} />
                <span className="font-sans text-[13px] font-normal">
                  {preview.categoryName}
                </span>
              </div>

              <div className="mt-1.5 flex items-baseline gap-2">
                <h3
                  id="dish-preview-title"
                  className="font-serif text-[22px] font-semibold leading-[1.2] text-ink"
                >
                  {preview.item.name}
                </h3>
                <span
                  aria-hidden="true"
                  className="min-w-[20px] flex-1 -translate-y-1 border-b-2 border-dotted border-gold"
                />
                <span className="shrink-0 whitespace-nowrap font-sans text-[18px] font-semibold tabular-nums text-ink">
                  {preview.priceLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
