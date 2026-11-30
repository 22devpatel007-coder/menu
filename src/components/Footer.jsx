import { useEffect, useState } from 'react';
import { instagramUrl, resolveSocialLinks, safeHttpsUrl, safeImageUrl, telHref } from '../lib/format.js';
import SocialLinks from './SocialLinks.jsx';
import Sticker from './Sticker.jsx';

export default function Footer({ cafe }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const logoSrc = safeImageUrl(cafe?.logo);
  const mapsHref = safeHttpsUrl(cafe?.mapsUrl);
  const phoneHref = telHref(cafe?.phone);
  const igHref = instagramUrl(cafe?.instagram);
  const hours = typeof cafe?.hours === 'string' ? cafe.hours.trim() : '';
  const socials = resolveSocialLinks(cafe?.socialLinks);
  const hasSocial = (id) => socials.some((s) => s.id === id);
  const showMaps = Boolean(mapsHref) && !hasSocial('google-maps');
  const showIg = Boolean(igHref) && !hasSocial('instagram');
  const hasButtons = Boolean(showMaps || phoneHref || showIg || socials.length);

  useEffect(() => {
    setLogoFailed(false);
  }, [logoSrc]);

  return (
    <footer className="mt-16 border-t border-line bg-surface px-4 py-10 text-center sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center">
        {logoSrc && !logoFailed && (
          <img
            src={logoSrc}
            alt={cafe.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setLogoFailed(true)}
            className="mb-3 h-16 w-16 rounded-full object-contain"
          />
        )}

        <p className="font-serif text-[20px] font-semibold text-ink">
          {cafe.name}
        </p>

        {cafe.address && (
          <p className="mt-2 max-w-[448px] font-sans text-[14px] font-normal leading-[1.6] text-muted">
            {cafe.address}
          </p>
        )}

        {hours && (
          <p className="mt-2 font-sans text-[14px] font-normal text-muted">
            {hours}
          </p>
        )}

        {hasButtons && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {showMaps && (
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-gold bg-surface px-6 font-sans text-[14px] font-medium text-ink transition-colors duration-150 hover:bg-paper"
              >
                Get Directions
              </a>
            )}

            {phoneHref && (
              <a
                href={phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-line bg-surface px-6 font-sans text-[14px] font-medium text-ink transition-colors duration-150 hover:bg-paper"
              >
                {cafe.phone.trim()}
              </a>
            )}

            {showIg && (
              <a
                href={igHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-line bg-surface px-6 font-sans text-[14px] font-medium text-ink transition-colors duration-150 hover:bg-paper"
              >
                Instagram
              </a>
            )}

            <SocialLinks links={socials} variant="label" />
          </div>
        )}

        <div className="mt-8">
          <Sticker text="Eat happy" />
        </div>

        {cafe.tagline && (
          <p className="mt-3 font-sans text-[14px] font-normal text-muted">
            {cafe.tagline}
          </p>
        )}
      </div>
    </footer>
  );
}