import type { KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ISLANDS, getIsland } from "@/data/islands";
import { useWorld, type IslandId } from "@/store/useWorld";
import { cn } from "@/utils/cn";
import { Button, ChevronLeft, ChevronRight, Eyebrow, HomeIcon, ResetIcon } from "./ui";

export function IslandsSection() {
  const selected = useWorld((s) => s.selected);
  const select = useWorld((s) => s.select);
  const info = selected ? getIsland(selected) : null;
  const idx = selected ? ISLANDS.findIndex((i) => i.id === selected) : -1;

  const step = (dir: 1 | -1) => {
    const next = idx === -1 ? (dir === 1 ? 0 : ISLANDS.length - 1) : (idx + dir + ISLANDS.length) % ISLANDS.length;
    select(ISLANDS[next].id);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "Escape") select(null);
  };

  return (
    <section
      id="islands"
      aria-labelledby="islands-title"
      className="pointer-events-none relative flex min-h-[100svh] flex-col justify-between px-4 pb-6 pt-28 sm:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        <Eyebrow className="hero-text-soft">The floating islands</Eyebrow>
        <h2
          id="islands-title"
          className="hero-text font-display mt-3 max-w-lg text-[clamp(1.7rem,5vw,3.2rem)] font-semibold leading-[1.05]"
        >
          Four little worlds,
          <br />
          one very big sky.
        </h2>
        <p className="hero-text-soft mt-3 max-w-sm text-sm sm:text-base md:hidden">
          Hover an island, tap a label, or choose one below to fly there.
        </p>
      </div>

      <div className="mx-auto mt-8 w-full max-w-6xl">
        <div
          role="group"
          aria-label="Island explorer"
          onKeyDown={onKey}
          className="pointer-events-auto w-full rounded-[28px] border border-wood/15 bg-cloud/88 p-4 shadow-[0_30px_70px_-30px_rgba(74,46,27,0.6)] backdrop-blur-xl sm:p-5 md:w-[440px]"
        >
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="tablist" aria-label="Choose an island">
            {ISLANDS.map((i) => (
              <button
                key={i.id}
                role="tab"
                type="button"
                aria-selected={selected === i.id}
                onClick={() => select(i.id as IslandId)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition",
                  selected === i.id
                    ? "border-transparent bg-wood text-cloud"
                    : "border-wood/20 bg-cream/70 text-ink hover:bg-gold/50"
                )}
              >
                {i.name}
              </button>
            ))}
          </div>

          <div className="min-h-[170px] pt-4 sm:min-h-[190px]" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected ?? "overview"}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                {info ? (
                  <>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-caramel">{info.tagline}</p>
                    <h3 className="font-display mt-1 text-2xl font-semibold text-ink sm:text-3xl">{info.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/80 sm:text-[15px]">{info.description}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {info.features.map((f) => (
                        <li key={f} className="rounded-full bg-peach/35 px-3 py-1 text-xs font-medium text-wood">
                          {f}
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-caramel">Overview</p>
                    <h3 className="font-display mt-1 text-2xl font-semibold text-ink sm:text-3xl">Our little archipelago</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/80 sm:text-[15px]">
                      Every island has its own story, but they all drift together. Pick one to glide the camera over and
                      take a closer look.
                    </p>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous island"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-wood/20 bg-cream text-ink transition hover:bg-gold/50"
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next island"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-wood/20 bg-cream text-ink transition hover:bg-gold/50"
            >
              <ChevronRight />
            </button>
            <Button
              variant="primary"
              className="!px-4 !py-2.5 text-sm"
              onClick={() => select("cafe")}
              disabled={selected === "cafe"}
            >
              <HomeIcon width={16} height={16} /> Return to café
            </Button>
            <Button variant="soft" className="!px-4 !py-2.5 text-sm" onClick={() => select(null)} disabled={selected === null}>
              <ResetIcon width={16} height={16} /> Reset view
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
