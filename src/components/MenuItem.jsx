import { useEffect, useState } from 'react';
import { formatPrice, safeImageUrl } from '../lib/format.js';
import CategoryIcon from './CategoryIcon.jsx';

export default function MenuItem({
  item,
  categoryId,
  categoryName,
  categoryImage,
  currencySymbol,
  onPreview,
}) {
  const isSoldOut = item.available === false;
  const priceLabel = formatPrice(item, currencySymbol);
  const customImage = safeImageUrl(item.image);
  const photoSrc = customImage || safeImageUrl(categoryImage);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [photoSrc]);

  const showPhoto = Boolean(photoSrc && !imgFailed);

  const handlePreview = () => {
    if (!showPhoto || !onPreview) return;
    onPreview({
      item,
      categoryId,
      categoryName,
      photoSrc,
      priceLabel,
    });
  };

  return (
    <li className="group flex min-w-0 items-stretch gap-3.5 rounded-[16px] border border-line bg-surface p-3 transition-colors duration-150 hover:border-gold">
      <button
        type="button"
        onClick={handlePreview}
        disabled={!showPhoto}
        aria-label={showPhoto ? `View photo of ${item.name}` : undefined}
        className={`relative h-[84px] w-[84px] shrink-0 overflow-hidden rounded-[12px] border border-line bg-paper sm:h-[88px] sm:w-[88px] ${
          showPhoto ? 'cursor-pointer' : 'cursor-default'
        }`}
      >
        {showPhoto ? (
          <img
            src={photoSrc}
            alt={item.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className={`h-full w-full object-cover transition-transform duration-200 ${
              isSoldOut
                ? 'opacity-55 grayscale'
                : 'group-hover:scale-[1.04]'
            }`}
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-ink/50">
            <CategoryIcon id={categoryId} size={30} />
          </span>
        )}
      </button>

      <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
        <div className="min-w-0">
          <p
            className={`font-sans text-[16px] font-medium leading-[1.3] md:text-[17px] ${
              isSoldOut ? 'text-soldout' : 'text-ink'
            }`}
          >
            {item.name}
          </p>

          {isSoldOut && (
            <p className="mt-1 font-sans text-[12px] font-normal text-muted">
              Sold out
            </p>
          )}
        </div>

        <div className="mt-3 flex items-baseline">
          <span
            aria-hidden="true"
            className="mr-2 min-w-[24px] flex-1 -translate-y-1 border-b-2 border-dotted border-gold"
          />
          <span
            className={`shrink-0 whitespace-nowrap font-sans text-[16px] font-semibold tabular-nums md:text-[17px] ${
              isSoldOut ? 'text-soldout' : 'text-ink'
            }`}
          >
            {priceLabel}
          </span>
        </div>
      </div>
    </li>
  );
}
