type IconName = "arrow" | "down" | "up" | "download" | "email" | "linkedin" | "github" | "copy" | "check" | "contact" | "close" | "report" | "dashboard" | "pause" | "play";

const paths: Record<IconName, React.ReactNode> = {
  arrow: <path d="M6 18 18 6M8 6h10v10" />,
  down: <path d="M12 4v16m-6-6 6 6 6-6" />,
  up: <path d="M12 20V4M6 10l6-6 6 6" />,
  download: <path d="M12 3v12m-5-5 5 5 5-5M4 20.5h16" />,
  email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10.5V17M8 7.2v.1M12 17v-6.5M12 13.5c0-2 1-3 2.3-3S16.5 11.5 16.5 13.5V17" /></>,
  github: <path d="M9 19c-4.5 1.4-4.5-2.5-6-3m12 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 4.77 5.07 5.07 0 0 0 18.91 1S17.730.65 15 2.48a13.38 13.38 0 0 0-7 0C5.270.65 4.09 1 4.09 1A5.07 5.07 0 0 0 4 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 8 18.13V22" />,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  contact: <><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="11" r="2" /><path d="M5.8 16c.6-1.4 1.8-2 3.2-2s2.600.6 3.2 2M15 10h3M15 13.5h3" /></>,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  report: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></>,
  dashboard: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M8 16v-4M12 16V8M16 16v-6" /></>,
  pause: <path d="M8.5 5v14M15.5 5v14" />,
  play: <path d="M8 5.5v13l10.5-6.5z" />,
};

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

/* One file per screen density, so that every block of the pixel art covers whole screen pixels. */
const MARK = {
  small: { size: 43, srcSet: "/brand/mark-43.png 1x, /brand/mark-64.png 1.5x, /brand/mark-86.png 2x, /brand/mark-129.png 3x" },
  large: { size: 64, srcSet: "/brand/mark-64.png 1x, /brand/mark-86.png 1.5x, /brand/mark-128.png 2x, /brand/mark-192.png 3x" },
};

/** The brand character. It always stands next to the name, so it needs no text of its own. */
export function BrandMark({ variant = "small" }: { variant?: keyof typeof MARK }) {
  const { size, srcSet } = MARK[variant];
  return <img className="brand-mark" src={`/brand/mark-${size}.png`} srcSet={srcSet} alt="" width={size} height={size} decoding="async" />;
}
