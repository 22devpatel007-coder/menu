import { useEffect, useState } from 'react';
import SocialLinks from './SocialLinks.jsx';
import { resolveSocialLinks, safeImageUrl } from '../lib/format.js';
import Sticker from './Sticker.jsx';

export default function Header({ cafe, showcasePhotos = [] }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const [heroFailed, setHeroFailed] = useState(false);
  const [failedStrip, setFailedStrip] = useState({});

  const logoSrc = safeImageUrl(cafe?.logo);
  const heroSrc = safeImageUrl(cafe?.heroImage);
  const socials = resolveSocialLinks(cafe?.socialLinks);

  useEffect(() => {
    setLogoFailed(false);
  }, [logoSrc]);

  useEffect(() => {
    setHeroFailed(false);
  }, [heroSrc]);

  const validShowcase = showcasePhotos.filter(
    (entry) => entry?.src && !failedStrip[entry.id]
  );

  return (
    <header className="relative mx-auto w-full max-w-[1120px] px-4 pt-10 pb-6 text-center sm:px-6 lg:px-8">
      {logoSrc && !logoFailed && (
        <img
          src={logoSrc}
          alt={cafe.name}
          loading="eager"
          referrerPolicy="no-referrer"
          onError={() => setLogoFailed(true)}
          className="mx-auto mb-3 h-24 w-24 rounded-full object-contain mix-blend-multiply md:h-28 md:w-28"
        />
      )}

      <h1 className="font-serif text-[34px] font-bold leading-[1.1] tracking-[0.02em] text-ink md:text-[52px]">
        {cafe.name}
      </h1>

      {cafe.tagline && (
        <p className="mt-2 font-sans text-[15px] font-normal text-muted md:text-[16px]">
          {cafe.tagline}
        </p>
      )}

      {socials.length > 0 ? (
  <SocialLinks links={socials} variant="icon" className="mt-5" />
) : (
  <div aria-hidden="true" className="mx-auto mt-5 h-px w-16 bg-gold" />
)}

      {heroSrc && !heroFailed ? (
        <img
          src={heroSrc}
          alt={cafe.name}
          loading="eager"
          referrerPolicy="no-referrer"
          onError={() => setHeroFailed(true)}
          className="mt-6 block aspect-video w-full rounded-[14px] border border-line object-cover sm:aspect-[3/1]"
        />
      ) : (
        validShowcase.length > 0 && (
          <div
            aria-hidden="true"
            className="mx-auto mt-6 grid max-w-[760px] grid-cols-3 gap-2.5 sm:gap-4"
          >
            {validShowcase.map((photo) => (
              <div
                key={photo.id}
                className="overflow-hidden rounded-[14px] border border-line bg-surface p-1.5"
              >
                <img
                  src={photo.src}
                  alt=""
                  loading="eager"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedStrip((prev) => ({ ...prev, [photo.id]: true }))
                  }
                  className="h-24 w-full rounded-[10px] object-cover sm:h-32 md:h-36"
                />
              </div>
            ))}
          </div>
        )
      )}

      <div className="pointer-events-none absolute top-10 right-6 hidden md:block">
        <Sticker text="Good mood" rotate={6} />
      </div>
    </header>
  );
}
