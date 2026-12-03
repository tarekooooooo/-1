import { Link } from 'react-router-dom';

export default function Logo({ light = false, compact = false }) {
  return (
    <Link to="/" className="group inline-flex items-baseline gap-2 leading-none" aria-label="SOLO">
      <span
        className={`font-display text-2xl font-bold tracking-[0.28em] ${
          light ? 'text-alabaster' : 'text-basalt'
        }`}
      >
        SOLO
      </span>
      {!compact && (
        <span
          className={`text-[0.6rem] tracking-[0.3em] ${light ? 'text-alabaster/60' : 'text-basalt/50'}`}
        >
          ستور
        </span>
      )}
    </Link>
  );
}
