import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useWorld } from "@/store/useWorld";
import { cartCount, useCart } from "@/store/useCart";
import { scrollToId } from "@/utils/webgl";
import { CartIcon, CloseIcon, MenuIcon, MoonIcon, SunIcon, Wordmark } from "./ui";
import { cn } from "@/utils/cn";

const LINKS = [
  { id: "islands", label: "Islands" },
  { id: "story", label: "Our Story" },
  { id: "menu", label: "Menu" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const night = useWorld((s) => s.night);
  const toggleNight = useWorld((s) => s.toggleNight);
  const count = useCart((s) => cartCount(s.items));
  const setOpen = useCart((s) => s.setOpen);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const go = (id: string) => {
    setMobileOpen(false);
    scrollToId(id);
  };

  const iconBtn =
    "relative inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-gold/50";

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary"
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-full border border-wood/15 bg-cloud/75 px-4 py-2 backdrop-blur-xl transition-all duration-500 sm:px-6",
          scrolled ? "shadow-[0_14px_40px_-18px_rgba(74,46,27,0.55)]" : "shadow-[0_8px_30px_-18px_rgba(74,46,27,0.35)]"
        )}
      >
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            go("hero");
          }}
          aria-label="Sumy Brew — back to top"
        >
          <Wordmark />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.id);
                }}
                className="rounded-full px-4 py-2 text-sm font-medium text-ink/85 transition hover:bg-gold/40 hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <button
            type="button"
            className={iconBtn}
            onClick={toggleNight}
            aria-pressed={night}
            aria-label={night ? "Switch to daytime" : "Switch to nighttime"}
            title={night ? "Switch to day" : "Switch to night"}
          >
            {night ? <SunIcon /> : <MoonIcon />}
          </button>
          <button type="button" className={iconBtn} onClick={() => setOpen(true)} aria-label={`Open cart, ${count} items`}>
            <CartIcon />
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0.4 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-wood px-1 text-[11px] font-semibold text-cloud"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <button
            type="button"
            className={cn(iconBtn, "lg:hidden")}
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-wood/15 bg-cloud/95 p-3 shadow-xl backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col">
              {LINKS.map((l) => (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => go(l.id)}
                    className="font-display w-full rounded-2xl px-4 py-3.5 text-left text-xl text-ink transition hover:bg-gold/40"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
