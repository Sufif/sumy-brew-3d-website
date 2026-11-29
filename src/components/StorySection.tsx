import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { AirshipSvg } from "./art/AirshipSvg";
import { ProductArt } from "./art/ProductArt";
import { Eyebrow } from "./ui";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

function Floaty({
  y,
  className,
  children,
  rotate = 0,
}: {
  y: MotionValue<number>;
  className: string;
  children: React.ReactNode;
  rotate?: number;
}) {
  return (
    <motion.div style={{ y, rotate }} className={`absolute ${className}`} aria-hidden="true">
      <div className="animate-bob">{children}</div>
    </motion.div>
  );
}

function Bean({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 56" className={className} aria-hidden="true">
      <ellipse cx="20" cy="28" rx="15" ry="23" fill="#8b5e3c" />
      <path d="M20 6c-8 10 8 16 0 24s8 14 0 20" fill="none" stroke="#5e3b24" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function PuffCloud({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 80" className={className} aria-hidden="true">
      <g fill="#fff9f0">
        <circle cx="45" cy="50" r="26" />
        <circle cx="80" cy="36" r="32" />
        <circle cx="116" cy="52" r="24" />
        <rect x="30" y="50" width="100" height="26" rx="13" />
      </g>
      <g fill="#f5b98d" opacity="0.25">
        <ellipse cx="80" cy="70" rx="56" ry="6" />
      </g>
    </svg>
  );
}

export function StorySection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [30, -90]);
  const y3 = useTransform(scrollYProgress, [0, 1], [90, -30]);

  return (
    <section
      id="story"
      ref={ref}
      aria-labelledby="story-title"
      className="pointer-events-auto relative overflow-hidden bg-cream px-5 py-20 sm:px-8 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[1.1fr_1fr]">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} transition={{ staggerChildren: 0.14 }}>
          <motion.div variants={reveal}>
            <Eyebrow className="text-caramel">Our story</Eyebrow>
          </motion.div>
          <motion.h2
            variants={reveal}
            id="story-title"
            className="font-display mt-4 text-[clamp(2rem,5.4vw,4rem)] font-semibold uppercase leading-[1.04] text-ink"
          >
            A small dream
            <br />
            in a very big sky.
          </motion.h2>
          <motion.p variants={reveal} className="mt-6 max-w-lg text-lg leading-relaxed text-ink/80">
            Sumy Brew began as a little dream of creating a peaceful place above the clouds.
          </motion.p>
          <motion.ul variants={reveal} className="font-display mt-6 space-y-1 text-2xl italic text-wood sm:text-[1.7rem]">
            <li>A place to slow down.</li>
            <li>A place to enjoy a warm cup.</li>
            <li>A place to watch the world drift by.</li>
          </motion.ul>
          <motion.div variants={reveal} className="mt-8 grid max-w-lg gap-3 sm:grid-cols-1">
            {[
              "Every floating island has its own little story.",
              "Every cup brings a little warmth.",
              "Every visit feels like a small escape.",
            ].map((t, i) => (
              <p key={t} className="flex items-start gap-3 text-[15px] leading-relaxed text-ink/80">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/60 text-xs font-semibold text-wood">
                  {i + 1}
                </span>
                {t}
              </p>
            ))}
          </motion.div>
        </motion.div>

        <div className="relative mx-auto aspect-square w-full max-w-md" aria-hidden="true">
          <div className="absolute inset-[8%] rounded-full bg-gradient-to-br from-peach/50 via-gold/30 to-sky/40 blur-2xl" />
          <Floaty y={y1} className="left-[4%] top-[2%] w-[48%]">
            <PuffCloud className="h-auto w-full" />
          </Floaty>
          <Floaty y={y2} className="right-[0%] top-[10%] w-[58%]" rotate={4}>
            <AirshipSvg className="h-auto w-full drop-shadow-[0_16px_18px_rgba(139,94,60,0.25)]" />
          </Floaty>
          <Floaty y={y3} className="left-[16%] top-[34%] w-[56%]">
            <ProductArt kind="cappuccino" className="h-auto w-full drop-shadow-[0_18px_18px_rgba(139,94,60,0.2)]" />
          </Floaty>
          <Floaty y={y1} className="bottom-[4%] right-[4%] w-[38%]" rotate={-6}>
            <ProductArt kind="croissant" className="h-auto w-full" />
          </Floaty>
          <Floaty y={y2} className="bottom-[26%] left-[2%] w-[9%]" rotate={-20}>
            <Bean className="h-auto w-full" />
          </Floaty>
          <Floaty y={y3} className="bottom-[40%] right-[8%] w-[7%]" rotate={25}>
            <Bean className="h-auto w-full" />
          </Floaty>
          <Floaty y={y1} className="bottom-[0%] left-[22%] w-[30%]">
            <PuffCloud className="h-auto w-full opacity-90" />
          </Floaty>
        </div>
      </div>
    </section>
  );
}
