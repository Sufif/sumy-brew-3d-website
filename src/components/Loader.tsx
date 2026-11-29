import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useWorld } from "@/store/useWorld";
import logoFull from "@/assets/logo.png";

const CLOUDS = [
  { top: "12%", w: 220, dur: 46, delay: -10, o: 0.9 },
  { top: "28%", w: 160, dur: 58, delay: -32, o: 0.7 },
  { top: "62%", w: 280, dur: 52, delay: -20, o: 0.85 },
  { top: "78%", w: 190, dur: 64, delay: -4, o: 0.7 },
  { top: "45%", w: 120, dur: 70, delay: -50, o: 0.55 },
];

function SoftCloud({ w, o }: { w: number; o: number }) {
  return (
    <div className="relative" style={{ width: w, height: w * 0.45, opacity: o }}>
      <span className="absolute bottom-0 left-0 h-[55%] w-full rounded-full bg-cloud blur-[3px]" />
      <span className="absolute bottom-[25%] left-[14%] h-[70%] w-[38%] rounded-full bg-cloud blur-[3px]" />
      <span className="absolute bottom-[30%] left-[42%] h-[85%] w-[34%] rounded-full bg-cloud blur-[3px]" />
    </div>
  );
}

/** Cinematic loading screen. Progress follows the real readiness of the 3D scene. */
export function Loader() {
  const sceneReady = useWorld((s) => s.sceneReady);
  const webgl = useWorld((s) => s.webgl);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.classList.add("locked");
    const start = performance.now();
    let raf = 0;
    let p = 0;
    let done = false;
    let last = start;
    const tick = () => {
      const now = performance.now();
      const dt = Math.min((now - last) / 1000, 0.5);
      last = now;
      const elapsed = now - start;
      const ready = webgl ? useWorld.getState().sceneReady || elapsed > 9000 : elapsed > 1300;
      const target = ready ? 100 : Math.min(88, 10 + elapsed / 45);
      p += (target - p) * (1 - Math.exp(-dt * 4));
      setProgress(p);
      if (!done && ready && p > 99 && elapsed > 1500) {
        done = true;
        setProgress(100);
        setTimeout(() => {
          setVisible(false);
          document.body.classList.remove("locked");
          useWorld.getState().setIntroDone();
        }, 350);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.body.classList.remove("locked");
    };
  }, [webgl]);

  const pct = Math.round(progress);
  const label = sceneReady || pct >= 100 ? "Ready for take-off" : "Brewing the sky…";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: "linear-gradient(180deg,#a9d0f2 0%,#d6e3f5 45%,#ffe3cc 100%)" }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          role="status"
          aria-live="polite"
          aria-label="Loading Sumy Brew"
        >
          {CLOUDS.map((c, i) => (
            <div
              key={i}
              className="animate-drift absolute"
              style={{ top: c.top, left: "-25%", animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s` }}
            >
              <SoftCloud w={c.w} o={c.o} />
            </div>
          ))}
          <div className="relative flex flex-col items-center px-6 text-center">
            <img
              src={logoFull}
              alt="Sumy Brew"
              className="animate-bob h-auto w-48 drop-shadow-[0_18px_28px_rgba(139,94,60,0.35)] sm:w-64"
              width={256}
              height={202}
              decoding="async"
            />
            <p className="mt-4 font-display text-base italic text-wood">A little café above the clouds</p>
            <div className="mt-8 h-1.5 w-56 overflow-hidden rounded-full bg-cloud/70 sm:w-64">
              <div
                className="h-full rounded-full bg-gradient-to-r from-peach to-gold"
                style={{ width: `${pct}%`, transition: "width 0.2s linear" }}
              />
            </div>
            <p className="mt-3 text-xs font-medium uppercase tracking-[0.22em] text-wood">
              {label} · {pct}%
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
