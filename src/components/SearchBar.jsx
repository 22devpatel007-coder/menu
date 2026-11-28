export default function SearchBar({ value, onChange }) {
  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6 lg:px-8">
      <div className="relative mx-auto mb-5 w-full max-w-[576px]">
        <label htmlFor="menu-search" className="sr-only">
          Search the menu
        </label>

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
          className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>

        <input
          id="menu-search"
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
          maxLength={60}
          placeholder="Search the menu"
          className="h-12 w-full rounded-[14px] border border-line bg-surface pr-[44px] pl-[44px] font-sans text-[16px] text-ink shadow-[0_1px_2px_rgba(27,42,90,0.06)] transition-colors duration-150 placeholder:text-muted focus:outline-2 focus:outline-offset-2 focus:outline-gold"
        />

        {value.length > 0 && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Clear search"
            className="absolute top-1/2 right-0.5 flex h-[44px] w-[44px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted transition-colors duration-150 hover:text-ink"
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
        )}
      </div>
    </div>
  );
}
