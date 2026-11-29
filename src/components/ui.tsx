import type { ButtonHTMLAttributes, ReactNode, SVGProps } from "react";
import { cn } from "@/utils/cn";
import logoNav from "@/assets/logo-nav.png";

type Variant = "primary" | "ghost" | "soft" | "gold";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-wood text-cloud hover:bg-[#744c2f] shadow-[0_10px_24px_-10px_rgba(74,46,27,0.7)]",
  gold: "bg-gold text-ink hover:bg-[#f3b95d] shadow-[0_10px_24px_-10px_rgba(185,130,84,0.8)]",
  ghost:
    "bg-cloud/70 text-ink border border-wood/25 hover:bg-cloud backdrop-blur-md",
  soft: "bg-cream text-ink border border-wood/15 hover:bg-[#ffe8c2]",
};

export function Button({
  variant = "primary",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        "pointer-events-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-medium transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50",
        VARIANTS[variant],
        className
      )}
    />
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-xs font-semibold uppercase tracking-[0.28em]", className)}>{children}</p>
  );
}

/** Scalloped cloud-shaped edge used to blend sections into each other. */
export function CloudEdge({ fill = "#FFF1D6", flip = false }: { fill?: string; flip?: boolean }) {
  const N = 12;
  const w = 1440 / N;
  const hs = [34, 46, 38, 52, 40, 48, 36, 50, 42, 54, 38, 46];
  let d = "M0 120 V72";
  for (let i = 0; i < N; i++) d += ` a${w / 2} ${hs[i]} 0 0 1 ${w} 0`;
  d += " V120 Z";
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("pointer-events-none block h-[56px] w-full md:h-[100px]", flip && "rotate-180")}
    >
      <path d={d} fill={fill} />
    </svg>
  );
}

export function Wordmark({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      <img
        src={logoNav}
        alt="Sumy Brew"
        width={65}
        height={52}
        className="h-9 w-auto sm:h-10"
        decoding="async"
      />
      <span className="sr-only">Sumy Brew</span>
    </span>
  );
}

type IconProps = SVGProps<SVGSVGElement>;
const base = (p: IconProps) => ({
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...p,
});

export const SunIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
export const MoonIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M21 13.2A8.5 8.5 0 1 1 10.8 3a6.8 6.8 0 0 0 10.2 10.2z" />
  </svg>
);
export const CartIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M3 4h2.5l2.2 11h10.3l2-8H6.5" />
    <circle cx="9" cy="19.5" r="1.3" />
    <circle cx="17" cy="19.5" r="1.3" />
  </svg>
);
export const MenuIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
export const CloseIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
export const PlusIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const MinusIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5 12h14" />
  </svg>
);
export const TrashIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12h10l1-12M9 7V4h6v3" />
  </svg>
);
export const ChevronLeft = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M15 5l-7 7 7 7" />
  </svg>
);
export const ChevronRight = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M9 5l7 7-7 7" />
  </svg>
);
export const ArrowRight = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const ResetIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5" />
  </svg>
);
export const HomeIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 11l8-7 8 7M6 10v10h12V10" />
  </svg>
);
export const InstagramIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" />
  </svg>
);
