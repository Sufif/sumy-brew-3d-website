import { useId } from "react";

/** Flat illustrated airship used by the loader, fallback backdrop and story decor. */
export function AirshipSvg({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 240 170" className={className} role="img" aria-label="A little wooden airship">
      <defs>
        <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff9f0" />
          <stop offset="1" stopColor="#f3dcb4" />
        </linearGradient>
        <linearGradient id={`${id}-h`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9794a" />
          <stop offset="1" stopColor="#7d4f31" />
        </linearGradient>
      </defs>
      <path d="M205 56l28-18-6 22 6 22z" fill="#e6b65c" />
      <ellipse cx="116" cy="58" rx="98" ry="46" fill={`url(#${id}-b)`} />
      {[44, 76, 108, 140, 172].map((x) => (
        <path key={x} d={`M${x} ${58 - 44 * Math.sqrt(1 - ((x - 116) / 98) ** 2)}Q${x + 10} 58 ${x} ${58 + 44 * Math.sqrt(1 - ((x - 116) / 98) ** 2)}`} fill="none" stroke="#e0c58f" strokeWidth="1.6" />
      ))}
      <path d="M20 58h192" stroke="#e0c58f" strokeWidth="1.6" />
      <circle cx="116" cy="12" r="3.5" fill="#e6b65c" />
      {[[60, 96, 78, 124], [92, 102, 96, 124], [140, 102, 138, 124], [172, 96, 156, 124]].map(([a, b, c, d], i) => (
        <path key={i} d={`M${a} ${b}L${c} ${d}`} stroke="#d9be8a" strokeWidth="1.4" />
      ))}
      <path d="M68 124h96c0 22-20 34-48 34s-48-12-48-34z" fill={`url(#${id}-h)`} />
      <path d="M62 122h108" stroke="#5e3b24" strokeWidth="5" strokeLinecap="round" />
      <path d="M104 124v-14c0-8 6-12 12-12s12 4 12 12v14z" fill="#a8683d" />
      <circle cx="116" cy="114" r="4" fill="#ffd89a" />
      <path d="M62 140h-12M170 140h12" stroke="#c5844f" strokeWidth="3" strokeLinecap="round" />
      <circle cx="46" cy="140" r="4" fill="#e6b65c" />
      <circle cx="186" cy="140" r="4" fill="#e6b65c" />
    </svg>
  );
}
