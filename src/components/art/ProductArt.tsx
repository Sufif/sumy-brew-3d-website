import { useId } from "react";
import type { ArtKey } from "@/data/menu";

function Steam({ x = 100, y = 70 }: { x?: number; y?: number }) {
  return (
    <g fill="none" stroke="#fff9f0" strokeWidth="3.5" strokeLinecap="round" opacity="0.85">
      {[-14, 0, 14].map((o, i) => (
        <path
          key={o}
          className="animate-steam"
          style={{ animationDelay: `${i * 0.7}s`, transformBox: "fill-box" }}
          d={`M${x + o} ${y}c-7-8 7-14 0-22`}
        />
      ))}
    </g>
  );
}

const Shadow = ({ cy = 176, rx = 56 }: { cy?: number; rx?: number }) => (
  <ellipse cx="100" cy={cy} rx={rx} ry="8" fill="#8b5e3c" opacity="0.18" />
);

/** Illustrated, softly shaded drink and pastry art for the menu cards. */
export function ProductArt({ kind, className }: { kind: ArtKey; className?: string }) {
  const id = useId();
  const g = (n: string) => `${id}-${n}`;
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-hidden="true">
      <defs>
        <linearGradient id={g("cup")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff9f0" />
          <stop offset="0.6" stopColor="#fff1d6" />
          <stop offset="1" stopColor="#e9d2ad" />
        </linearGradient>
        <linearGradient id={g("latte")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff1d6" />
          <stop offset="0.18" stopColor="#ffe3b0" />
          <stop offset="0.4" stopColor="#f7c77b" />
          <stop offset="0.65" stopColor="#f5b98d" />
          <stop offset="0.85" stopColor="#c98a5c" />
          <stop offset="1" stopColor="#7a4a2e" />
        </linearGradient>
        <linearGradient id={g("tea")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6a9bd" />
          <stop offset="0.6" stopColor="#d8728f" />
          <stop offset="1" stopColor="#9b4d7e" />
        </linearGradient>
        <linearGradient id={g("mug")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a8714a" />
          <stop offset="0.5" stopColor="#8b5e3c" />
          <stop offset="1" stopColor="#6d4529" />
        </linearGradient>
        <linearGradient id={g("cro")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f9d28a" />
          <stop offset="1" stopColor="#d9923f" />
        </linearGradient>
        <clipPath id={g("glass")}>
          <path d="M64 46H136L128 160Q127 168 119 168H81Q73 168 72 160Z" />
        </clipPath>
        <clipPath id={g("glass2")}>
          <path d="M68 40H132L124 164Q123 172 115 172H85Q77 172 76 164Z" />
        </clipPath>
      </defs>

      {kind === "cappuccino" && (
        <g>
          <Shadow />
          <ellipse cx="100" cy="152" rx="66" ry="14" fill="#fff9f0" />
          <ellipse cx="100" cy="148" rx="46" ry="8" fill="#f1e3ce" />
          <path d="M148 104c28-2 30 30-8 32" fill="none" stroke="#fff1d6" strokeWidth="9" strokeLinecap="round" />
          <path d="M52 94H148C148 132 132 154 100 154C68 154 52 132 52 94Z" fill={`url(#${g("cup")})`} />
          <ellipse cx="100" cy="94" rx="48" ry="12" fill="#fff9f0" />
          <ellipse cx="100" cy="95" rx="42" ry="9" fill="#b98254" />
          <ellipse cx="100" cy="95" rx="36" ry="7" fill="#fff1d6" />
          <path d="M100 99c-13-6-9-12 0-7 9-5 13 1 0 7z" fill="#b98254" />
          <Steam y={76} />
        </g>
      )}

      {kind === "latte" && (
        <g>
          <Shadow cy={174} rx={44} />
          <g clipPath={`url(#${g("glass")})`}>
            <rect x="60" y="46" width="80" height="124" fill={`url(#${g("latte")})`} />
            <ellipse cx="100" cy="58" rx="42" ry="6" fill="#fff9f0" opacity="0.7" />
          </g>
          <path d="M64 46H136L128 160Q127 168 119 168H81Q73 168 72 160Z" fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.8" />
          <path d="M74 56l6 100" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
          <path d="M112 20l12 80" stroke="#f5b98d" strokeWidth="6" strokeLinecap="round" />
          <circle cx="146" cy="40" r="10" fill="#f7c77b" opacity="0.9" />
          <Steam y={40} />
        </g>
      )}

      {kind === "mocha" && (
        <g>
          <Shadow />
          <path d="M146 96c30-4 30 36-8 38" fill="none" stroke="#8b5e3c" strokeWidth="11" strokeLinecap="round" />
          <path d="M54 88H146V136Q146 168 100 168Q54 168 54 136Z" fill={`url(#${g("mug")})`} />
          <ellipse cx="100" cy="88" rx="46" ry="11" fill="#6d4529" />
          <ellipse cx="100" cy="88" rx="40" ry="8" fill="#4a2e1b" />
          <ellipse cx="100" cy="80" rx="34" ry="12" fill="#fff9f0" />
          <ellipse cx="100" cy="68" rx="26" ry="11" fill="#fff9f0" />
          <ellipse cx="100" cy="57" rx="17" ry="9" fill="#fff9f0" />
          <path d="M96 50c3-8 8-6 8 0z" fill="#fff9f0" />
          <path d="M78 76c14 8 30 8 44 0M84 66c10 6 22 6 32 0" fill="none" stroke="#6d4529" strokeWidth="3" strokeLinecap="round" />
          <rect x="116" y="60" width="12" height="9" rx="3" fill="#ffe6ea" transform="rotate(14 122 64)" />
          <path d="M70 118Q100 132 130 118" fill="none" stroke="#f7c77b" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
        </g>
      )}

      {kind === "tea" && (
        <g>
          <Shadow cy={176} rx={42} />
          <path d="M120 14l-14 88" stroke="#fff9f0" strokeWidth="7" strokeLinecap="round" />
          <path d="M120 14l-14 88" stroke="#e9a0b2" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 8" />
          <g clipPath={`url(#${g("glass2")})`}>
            <rect x="64" y="40" width="72" height="136" fill="#ffffff" opacity="0.25" />
            <rect x="64" y="64" width="72" height="112" fill={`url(#${g("tea")})`} />
            {[[84, 84, 12], [112, 78, -10], [96, 112, 22], [120, 128, -18], [82, 140, 8]].map(([x, y, r], i) => (
              <rect key={i} x={x - 11} y={y - 11} width="22" height="22" rx="5" fill="#fff" opacity="0.55" transform={`rotate(${r} ${x} ${y})`} />
            ))}
            {[[100, 150], [88, 124], [114, 102]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="7" fill="#7b3f8c" />
            ))}
          </g>
          <path d="M68 40H132L124 164Q123 172 115 172H85Q77 172 76 164Z" fill="none" stroke="#fff" strokeWidth="3" opacity="0.85" />
          <ellipse cx="86" cy="42" rx="12" ry="6" fill="#7fb069" transform="rotate(-30 86 42)" />
          <ellipse cx="100" cy="38" rx="12" ry="6" fill="#91b86a" transform="rotate(20 100 38)" />
          <circle cx="132" cy="48" r="8" fill="#f7c77b" />
        </g>
      )}

      {kind === "croissant" && (
        <g>
          <Shadow cy={170} rx={64} />
          {[
            [-160, 11],
            [-20, 11],
            [-132, 16],
            [-48, 16],
            [-110, 21],
            [-70, 21],
            [-90, 24],
          ].map(([deg, rx], i) => {
            const a = (deg * Math.PI) / 180;
            const cx = 100 + Math.cos(a) * 54;
            const cy = 156 + Math.sin(a) * 60;
            return (
              <g key={i}>
                <ellipse cx={cx} cy={cy} rx={rx} ry="15" fill={`url(#${g("cro")})`} stroke="#b9702f" strokeWidth="1.6" transform={`rotate(${deg + (deg < -90 ? 0 : 0)} ${cx} ${cy})`} />
              </g>
            );
          })}
          <path d="M60 86c14 10 30 10 44 4s28-4 42 6" fill="none" stroke="#f7c77b" strokeWidth="5" strokeLinecap="round" />
          <path d="M104 90c0 10 2 16 0 20" stroke="#f7c77b" strokeWidth="5" strokeLinecap="round" />
          <path d="M76 98c0 8 2 12 0 16" stroke="#f7c77b" strokeWidth="4" strokeLinecap="round" />
          <circle cx="46" cy="62" r="9" fill="#fff9f0" opacity="0.9" />
          <circle cx="58" cy="56" r="7" fill="#fff9f0" opacity="0.9" />
        </g>
      )}

      {kind === "cake" && (
        <g>
          <Shadow cy={190} rx={34} />
          <path d="M44 150H156L136 172L116 188L102 196L92 182L70 170Z" fill="#8b5e3c" />
          <path d="M70 160l14 12M120 164l-8 14" stroke="#6d4529" strokeWidth="3" strokeLinecap="round" />
          <rect x="42" y="128" width="116" height="26" rx="8" fill="#8b5e3c" />
          <rect x="42" y="106" width="116" height="26" rx="8" fill="#fff1d6" />
          <rect x="42" y="84" width="116" height="26" rx="8" fill="#f5b98d" />
          <path d="M42 98c0-10 8-18 18-16h80c10-2 18 6 18 16 0 4-4 8-8 8-6 0-8-6-14-6s-8 8-14 8-8-8-14-8-8 8-14 8-8-8-14-8-8 6-14 6-14-4-14-8z" fill="#91b86a" />
          <rect x="97" y="52" width="6" height="34" rx="3" fill="#b98254" />
          <circle cx="100" cy="46" r="15" fill="#fff9f0" />
          <circle cx="86" cy="54" r="11" fill="#fff9f0" />
          <circle cx="114" cy="54" r="11" fill="#ffe6ea" />
          {[[62, 84, "#f6a9c0"], [138, 86, "#b7a3e8"], [76, 82, "#fff"]].map(([x, y, c], i) => (
            <circle key={i} cx={Number(x)} cy={Number(y)} r="4" fill={String(c)} />
          ))}
          <path d="M42 120h116" stroke="#e8c9a0" strokeWidth="2" opacity="0.7" />
        </g>
      )}
    </svg>
  );
}
