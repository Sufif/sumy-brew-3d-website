import { motion } from "framer-motion";
import { scrollToId } from "@/utils/webgl";
import { Button, Eyebrow } from "./ui";

export function FinalSection() {
  return (
    <section id="final" aria-labelledby="final-title" className="pointer-events-none relative min-h-[100svh]">
      <div className="hero-haze pointer-events-none absolute inset-y-0 left-0 w-full md:w-3/4" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-between px-5 pb-24 pt-28 text-center sm:px-8 md:items-start md:justify-center md:pb-10 md:text-left">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.9 }}
          className="max-w-xl"
        >
          <Eyebrow className="hero-text-soft">Golden hour is calling</Eyebrow>
          <h2
            id="final-title"
            className="hero-text font-display mt-4 text-[clamp(1.9rem,6.6vw,4rem)] font-semibold uppercase leading-[1.04]"
          >
            Your little escape
            <br />
            is waiting.
          </h2>
          <p className="hero-text-soft mt-5 max-w-md text-base sm:text-lg">
            Come find your favorite corner above the clouds.
          </p>
          <div className="mt-8 hidden flex-wrap gap-3 md:flex">
            <Button onClick={() => scrollToId("hero")}>Explore the Café</Button>
            <Button variant="ghost" onClick={() => scrollToId("menu")}>
              View Our Menu
            </Button>
          </div>
        </motion.div>
        <div className="flex w-full flex-col gap-3 md:hidden">
          <Button className="w-full" onClick={() => scrollToId("hero")}>
            Explore the Café
          </Button>
          <Button variant="ghost" className="w-full" onClick={() => scrollToId("menu")}>
            View Our Menu
          </Button>
        </div>
      </div>
    </section>
  );
}
