import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getMenuItem } from "@/data/menu";
import { cartCount, cartTotal, useCart } from "@/store/useCart";
import { formatINR, scrollToId } from "@/utils/webgl";
import { ProductArt } from "./art/ProductArt";
import { Button, CloseIcon, MinusIcon, PlusIcon, TrashIcon } from "./ui";

export function CartDrawer() {
  const { items, open, ordered, setOpen, inc, dec, remove, clear, checkout } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);
  const total = cartTotal(items);
  const count = cartCount(items);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.classList.add("locked");
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("locked");
    };
  }, [open, setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90]">
          <motion.div
            className="absolute inset-0 bg-night/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Your cart"
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
          >
            <header className="flex items-center justify-between border-b border-wood/15 px-5 py-4 sm:px-6">
              <div>
                <h2 className="font-display text-2xl font-semibold text-ink">Your cart</h2>
                <p className="text-sm text-ink/60">
                  {count} {count === 1 ? "item" : "items"}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close cart"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-gold/50"
              >
                <CloseIcon />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6">
              {ordered ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-grass/30 text-4xl">☁️</div>
                  <h3 className="font-display mt-5 text-2xl font-semibold text-ink">Order on its way!</h3>
                  <p className="mt-2 max-w-xs text-ink/70">
                    Our little airship is carrying your treats down from the clouds. Thank you for visiting Sumy Brew. (demo order)
                  </p>
                  <Button className="mt-6" onClick={() => setOpen(false)}>
                    Back to the sky
                  </Button>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="w-40">
                    <ProductArt kind="cappuccino" className="h-auto w-full opacity-90" />
                  </div>
                  <h3 className="font-display mt-4 text-2xl font-semibold text-ink">Your cart is empty</h3>
                  <p className="mt-2 max-w-xs text-ink/70">Nothing here yet — a warm cup is just a tap away.</p>
                  <Button
                    className="mt-6"
                    onClick={() => {
                      setOpen(false);
                      setTimeout(() => scrollToId("menu"), 250);
                    }}
                  >
                    Discover the Menu
                  </Button>
                </div>
              ) : (
                <ul className="space-y-3">
                  <AnimatePresence initial={false}>
                    {items.map((line) => {
                      const m = getMenuItem(line.id);
                      return (
                        <motion.li
                          key={line.id}
                          layout
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 40 }}
                          className="flex items-center gap-3 rounded-2xl border border-wood/10 bg-cloud p-3"
                        >
                          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cream to-peach/40">
                            <ProductArt kind={m.art} className="h-14 w-14" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-display truncate text-[17px] font-semibold text-ink">{m.name}</p>
                            <p className="text-sm text-wood">{formatINR(m.price)}</p>
                            <div className="mt-1.5 flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => dec(line.id)}
                                aria-label={`Decrease quantity of ${m.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-wood/20 bg-cream transition hover:bg-gold/50"
                              >
                                <MinusIcon width={14} height={14} />
                              </button>
                              <span className="w-7 text-center text-sm font-semibold" aria-live="polite">
                                {line.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => inc(line.id)}
                                aria-label={`Increase quantity of ${m.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-wood/20 bg-cream transition hover:bg-gold/50"
                              >
                                <PlusIcon width={14} height={14} />
                              </button>
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <p className="font-semibold text-ink">{formatINR(m.price * line.qty)}</p>
                            <button
                              type="button"
                              onClick={() => remove(line.id)}
                              aria-label={`Remove ${m.name}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-wood/70 transition hover:bg-peach/40 hover:text-wood"
                            >
                              <TrashIcon width={16} height={16} />
                            </button>
                          </div>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {!ordered && items.length > 0 && (
              <footer className="border-t border-wood/15 bg-cloud px-5 py-5 sm:px-6">
                <div className="flex items-center justify-between">
                  <span className="text-ink/70">Total</span>
                  <span className="font-display text-2xl font-semibold text-ink">{formatINR(total)}</span>
                </div>
                <Button className="mt-4 w-full" onClick={checkout}>
                  Place order (demo)
                </Button>
                <button
                  type="button"
                  onClick={clear}
                  className="mt-3 w-full text-center text-sm text-wood underline-offset-4 hover:underline"
                >
                  Clear cart
                </button>
              </footer>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
