import { useId } from 'react';

export default function Logo({ size = 40, withText = true, tagline = false, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const ring = `ring-${uid}`;
  const fill = `fill-${uid}`;

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
        <span
          className="absolute inset-0 rounded-full bg-brand/30 blur-md"
          aria-hidden="true"
        />
        <svg viewBox="0 0 64 64" width={size} height={size} className="relative">
          <defs>
            <linearGradient id={ring} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#22d3ee" />
              <stop offset="0.55" stopColor="#2f7bff" />
              <stop offset="1" stopColor="#8b5cf6" />
            </linearGradient>
            <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.5" stopColor="#c3e4ff" />
              <stop offset="1" stopColor="#5f8cff" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="29" fill="rgba(7,12,23,0.92)" stroke={`url(#${ring})`} strokeWidth="2.6" />
          <path
            d="M42.5 21.5c-2.4-2.6-6-4-10.2-4-6.4 0-10.8 3.2-10.8 8 0 4.3 3 6.4 9.6 7.8 5 1 6.4 1.7 6.4 3.4 0 1.8-2 2.9-5.2 2.9-3.7 0-6.6-1.4-9.1-4l-3.4 4.2c3.1 3.5 7.5 5.3 12.4 5.3 6.7 0 11.3-3.3 11.3-8.4 0-4.6-3-6.7-9.9-8.1-4.8-1-6.1-1.6-6.1-3.2 0-1.6 1.8-2.6 4.8-2.6 3.2 0 5.6 1 7.7 3l3.2-3.8Z"
            fill={`url(#${fill})`}
          />
        </svg>
      </span>
      {withText && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-lg font-extrabold tracking-[0.22em] text-ink">SOLO</span>
          {tagline && <span className="mt-1.5 text-[0.62rem] font-medium text-muted">متجر الألعاب الرقمي</span>}
        </span>
      )}
    </span>
  );
}
