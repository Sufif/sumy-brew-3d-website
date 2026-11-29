import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MENU, type MenuCategory, type MenuItem } from "@/data/menu";
import { useCart } from "@/store/useCart";
import { formatINR } from "@/utils/webgl";
import { cn } from "@/utils/cn";
import { ProductArt } from "./art/ProductArt";
import { Button, Eyebrow, PlusIcon } from "./ui";

const BG: Record<MenuItem["art"], string> = {
  cappuccino: "from-[#fff7e6] to-[#f5dcb8]",
  latte: "from-[#ffe9c6] to-[#f5b98d]",
  mocha: "from-[#f3dfd0] to-[#d9b08c]",
  tea: "from-[#eaf2fc] to-[#c9d7f2]",
  croissant: "from-[#fff3d9] to-[#f7d9a0]",
  cake: "from-[#e9f2dc] to-[#d3e3f5]",
};

const TABS: ("All" | MenuCategory)[] = ["All", "Coffee", "Tea", "Bakes"];

function MenuCard({ item }: { item: MenuItem }) {
  const add = useCart((s) => s.add);
  const qty = useCart((s) => s.items.find((i) => i.id === item.id)?.qty ?? 0);
  const [flash, setFlash] = useState(false);

  const onAdd = () => {
    add(item.id);
    setFlash(true);
    window.setTimeout(() => setFlash(false), 1100);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="group flex flex-col overflow-hidden rounded-[28px] border border-wood/10 bg-cloud shadow-[0_18px_40px_-26px_rgba(74,46,27,0.55)] transition-shadow duration-500 hover:shadow-[0_28px_50px_-24px_rgba(74,46,27,0.6)]"
    >
      <div className={cn("relative flex aspect-[5/4] items-center justify-center bg-gradient-to-br", BG[item.art])}>
        {item.tag && (
          <span className="absolute left-4 top-4 rounded-full bg-cloud/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-wood backdrop-blur">
            {item.tag}
          </span>
        )}
        {qty > 0 && (
          <span className="absolute right-4 top-4 rounded-full bg-wood px-3 py-1 text-xs font-semibold text-cloud">
            {qty} in cart
          </span>
        )}
        <ProductArt
          kind={item.art}
          className="h-[78%] w-auto transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-semibold leading-tight text-ink">{item.name}</h3>
          <p className="shrink-0 font-display text-lg font-semibold text-wood">{formatINR(item.price)}</p>
        </div>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink/75">{item.description}</p>
        <Button
          variant={flash ? "gold" : "primary"}
          className="mt-5 w-full !py-3"
          onClick={onAdd}
          aria-label={`Add ${item.name} to cart`}
        >
          {flash ? (
            "Added ✓"
          ) : (
            <>
              <PlusIcon width={16} height={16} /> Add to Cart
            </>
          )}
        </Button>
      </div>
    </motion.article>
  );
}

export function MenuSection() {
  const [tab, setTab] = useState<"All" | MenuCategory>("All");
  const items = MENU.filter((m) => tab === "All" || m.category === tab);

  return (
    <section
      id="menu"
      aria-labelledby="menu-title"
      className="pointer-events-auto relative bg-gradient-to-b from-cream via-[#fdebd0] to-[#fbe0c8] px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow className="text-caramel">Signature café menu</Eyebrow>
            <h2 id="menu-title" className="font-display mt-3 text-[clamp(2rem,5vw,3.6rem)] font-semibold leading-[1.05] text-ink">
              Little cups,
              <br />
              big comfort.
            </h2>
            <p className="mt-3 max-w-md text-ink/75">
              Brewed slowly, served with a view. Pick your favourites and we&apos;ll fly them over.
            </p>
          </div>
          <div role="tablist" aria-label="Menu categories" className="flex flex-wrap gap-2">
            {TABS.map((t) => (
              <button
                key={t}
                role="tab"
                type="button"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={cn(
                  "rounded-full border px-5 py-2 text-sm font-medium transition",
                  tab === t ? "border-transparent bg-wood text-cloud" : "border-wood/20 bg-cloud/70 text-ink hover:bg-gold/50"
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
