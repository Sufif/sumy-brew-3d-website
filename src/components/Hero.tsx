import { motion } from "framer-motion";
import { useWorld } from "@/store/useWorld";
import { scrollToId } from "@/utils/webgl";
import { Button, Eyebrow } from "./ui";

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  const intro = useWorld((s) => s.introDone);
  return (
    <section id="hero" aria-labelledby="hero-title" className="pointer-events-none relative min-h-[100svh]">
      <div className="hero-haze pointer-events-none absolute inset-y-0 left-0 w-full md:w-3/4" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-between px-5 pb-20 pt-28 sm:px-8 md:justify-center md:gap-0 md:pb-10">
        <motion.div
          initial="hidden"
          animate={intro ? "show" : "hidden"}
          transition={{ staggerChildren: 0.12 }}
          className="max-w-xl"
        >
          <motion.div variants={item}>
            <Eyebrow className="hero-text-soft">Sumy Brew · Est. in the sky</Eyebrow>
          </motion.div>
          <motion.h1
            id="hero-title"
            variants={item}
            className="hero-text font-display mt-4 text-[clamp(1.85rem,7.4vw,4.4rem)] font-semibold uppercase leading-[1.02] tracking-[0.01em]"
          >
            A little café
            <br />
            above the clouds.
          </motion.h1>
          <motion.p
            variants={item}
            className="hero-text-soft mt-5 max-w-md text-base leading-relaxed sm:text-lg"
          >
            A dreamy little escape where every cup comes with a view.
          </motion.p>
          <motion.div variants={item} className="hidden flex-wrap gap-3 pt-8 md:flex">
            <Button onClick={() => scrollToId("islands")}>Explore Our World</Button>
            <Button variant="ghost" onClick={() => scrollToId("menu")}>
              Discover the Menu
            </Button>
          </motion.div>
          <motion.p variants={item} className="hero-text-soft mt-6 hidden text-xs tracking-wide md:block">
            Move your cursor to look around the island.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={intro ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.9 }}
          className="flex flex-col gap-3 md:hidden"
        >
          <Button className="w-full" onClick={() => scrollToId("islands")}>
            Explore Our World
          </Button>
          <Button variant="ghost" className="w-full" onClick={() => scrollToId("menu")}>
            Discover the Menu
          </Button>
        </motion.div>

        <button
          type="button"
          onClick={() => scrollToId("islands")}
          aria-label="Scroll down"
          className="pointer-events-auto absolute bottom-5 left-8 hidden flex-col items-center gap-2 md:flex"
        >
          <span className="hero-text-soft text-[10px] font-semibold uppercase tracking-[0.3em]">Scroll</span>
          <span className="relative h-10 w-[22px] overflow-hidden rounded-full border-2 border-current hero-text-soft">
            <span className="absolute left-1/2 top-1.5 h-2 w-1 -translate-x-1/2 rounded-full bg-current" style={{ animation: "scrollcue 2.2s ease-in-out infinite" }} />
          </span>
        </button>
      </div>
    </section>
  );
}
