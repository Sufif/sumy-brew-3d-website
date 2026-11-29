import { useWorld } from "@/store/useWorld";
import { AirshipSvg } from "./art/AirshipSvg";

/** Beautiful static fallback used when WebGL is unavailable. */
export function StaticBackdrop() {
  const night = useWorld((s) => s.night);
  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden transition-colors duration-1000"
      style={{
        background: night
          ? "linear-gradient(180deg,#1b2347 0%,#4a4283 55%,#8a78b8 100%)"
          : "linear-gradient(180deg,#a9d0f2 0%,#e6e1f0 50%,#ffd9bd 100%)",
      }}
      aria-hidden="true"
    >
      {[
        ["8%", 260, 0.9],
        ["30%", 200, 0.7],
        ["64%", 340, 0.9],
        ["80%", 240, 0.75],
      ].map(([top, w, o], i) => (
        <div
          key={i}
          className="absolute rounded-full bg-cloud blur-xl"
          style={{ top: String(top), left: `${(i * 27) % 80}%`, width: Number(w), height: Number(w) * 0.35, opacity: night ? 0.25 : Number(o) }}
        />
      ))}
      <div className="animate-bob absolute right-[8%] top-[14%] w-40 sm:w-60">
        <AirshipSvg className="h-auto w-full" />
      </div>
      <svg viewBox="0 0 300 260" className="absolute bottom-[6%] left-1/2 w-[min(520px,90vw)] -translate-x-1/2 md:left-[62%]">
        <path d="M30 150h240c-10 30-40 50-70 66s-30 30-50 40c-20-10-30-24-50-40s-60-36-70-66z" fill="#8b5e3c" />
        <path d="M24 150c10-14 40-20 126-20s116 6 126 20z" fill="#91b86a" />
        <rect x="95" y="84" width="110" height="64" fill="#fff1d6" />
        <path d="M82 88l68-52 68 52z" fill="#a65f45" />
        <rect x="132" y="108" width="36" height="40" rx="16" fill="#b98254" />
        <circle cx="112" cy="116" r="10" fill={night ? "#ffd89a" : "#f7c77b"} />
        <circle cx="188" cy="116" r="10" fill={night ? "#ffd89a" : "#f7c77b"} />
        <rect x="174" y="36" width="14" height="26" fill="#fff1d6" />
        <circle cx="52" cy="118" r="20" fill="#fff9f0" />
        <rect x="49" y="130" width="6" height="22" fill="#b98254" />
        <circle cx="250" cy="118" r="20" fill="#ffe6ea" />
        <rect x="247" y="130" width="6" height="22" fill="#b98254" />
      </svg>
    </div>
  );
}
