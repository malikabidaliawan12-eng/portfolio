export const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M3.5 9.5h3v9h-3zM5 5a1.75 1.75 0 1 1 0 3.5A1.75 1.75 0 0 1 5 5ZM9 9.5h2.9v1.3c.5-.9 1.6-1.6 3-1.6 2.9 0 3.6 1.8 3.6 4.3v5h-3V14c0-1.2-.2-2.3-1.6-2.3S12 12.7 12 14v4.5H9z" />
  </svg>
);

export const MailIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3.5" y="6" width="17" height="12" rx="2.5" />
    <path d="m4.5 7.5 7.5 6 7.5-6" />
  </svg>
);

export const ThumbIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M3 10.5h3.5V20H3zM8 10.5l3.7-7c1.5 0 2.5 1.1 2.5 2.5l-.6 3.3h5c1.2 0 2.1 1.1 1.8 2.3l-1.5 6.6c-.2 1.1-1.1 1.8-2.2 1.8H8z" />
  </svg>
);

export const ArrowIcon = () => (
  <svg className="arrow" viewBox="0 0 16 20" fill="currentColor" aria-hidden="true">
    <path d="M0 0 16 10 0 20l5-10z" />
  </svg>
);

export const VerifiedIcon = () => (
  <svg className="verified" viewBox="0 0 48 48" aria-hidden="true">
    <g fill="#f2da00">
      {[0, 22.5, 45, 67.5].map((angle) => (
        <rect
          key={angle}
          x="7"
          y="7"
          width="34"
          height="34"
          rx="3"
          transform={`rotate(${angle} 24 24)`}
        />
      ))}
    </g>
    <path d="m15 24.5 6.5 6.5L33.5 18" fill="none" stroke="#111" strokeWidth="5" />
  </svg>
);
