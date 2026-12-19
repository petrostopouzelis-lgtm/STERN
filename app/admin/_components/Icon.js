/* Outline icons for /admin, one set: 24px grid, 1.5px stroke, drawn at 16-20px. */

const PATHS = {
  overview: (
    <>
      <rect x="3.5" y="3.5" width="7" height="9" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="5" rx="1.5" />
      <rect x="13.5" y="11.5" width="7" height="9" rx="1.5" />
      <rect x="3.5" y="15.5" width="7" height="5" rx="1.5" />
    </>
  ),
  news: <path d="M4.5 5.5h11v14h-9a2 2 0 0 1-2-2v-12Zm11 4h4v8a2 2 0 0 1-2 2M7.5 9h5M7.5 12.5h5M7.5 16h3" />,
  jobs: (
    <>
      <rect x="3.5" y="7.5" width="17" height="12" rx="2" />
      <path d="M8.5 7.5v-2a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v2M3.5 13h17" />
    </>
  ),
  internships: <path d="M12 5 2.5 9.5 12 14l9.5-4.5L12 5ZM6.5 11.5V16c0 1 2.5 2.5 5.5 2.5s5.5-1.5 5.5-2.5v-4.5M21.5 9.5V15" />,
  care: <path d="M12 19.5s-7.5-4.4-7.5-10A4 4 0 0 1 12 7a4 4 0 0 1 7.5 2.5c0 5.6-7.5 10-7.5 10Z" />,
  edit: <path d="M14.5 5.5l4 4M4.5 19.5l1-4.5L15.8 4.7a1.4 1.4 0 0 1 2 0l1.5 1.5a1.4 1.4 0 0 1 0 2L9 18.5l-4.5 1Z" />,
  heading: <path d="M6 5v14M14 5v14M6 12h8M17.5 10.5 19.5 9v10" />,
  list: <path d="M9.5 7h10M9.5 12h10M9.5 17h10M5 7h.01M5 12h.01M5 17h.01" />,
  highlight: <path d="m9 14.5 6.5-6.5a2.1 2.1 0 0 1 3 3L12 17.5M9 14.5l3 3M9 14.5 7 20h4.5l.5-2.5M4 20h16" />,
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
      <path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" />
    </>
  ),
  external: <path d="M14 4.5h5.5V10M19.5 4.5l-8.5 8.5M17.5 14v4.5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1H10" />,
  trash: <path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 12.5h9l1-12.5M10.5 10.5v6M13.5 10.5v6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  check: <path d="M5 12.5 9.5 17 19 7.5" />,
  circle: <circle cx="12" cy="12" r="7.5" />,
  image: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <circle cx="9" cy="10" r="1.5" />
      <path d="m20.5 15.5-5-5-8.5 8" />
    </>
  ),
  logout: <path d="M9.5 19.5h-4a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1h4M15.5 16l4-4-4-4M19.5 12H9" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.5-4.5" />
    </>
  ),
  back: <path d="m14.5 6-6 6 6 6" />,
  eye: (
    <>
      <path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  eyeOff: <path d="m3.5 3.5 17 17M10.5 6.2c.5-.1 1-.2 1.5-.2 6 0 9.5 6 9.5 6a16 16 0 0 1-2.9 3.5M6.7 6.7C4 8.4 2.5 12 2.5 12s3.5 6 9.5 6c1.9 0 3.5-.6 4.9-1.4M9.9 9.9a3 3 0 0 0 4.2 4.2" />,
  alert: <path d="M12 4.5 20.5 19.5h-17L12 4.5ZM12 10v4M12 16.8v.2" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5Z" />
    </>
  ),
};

export default function Icon({ name, size = 16, className = "" }) {
  return (
    <svg
      className={`ad-icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  );
}
