import { motion } from "framer-motion";
import img1 from "@/assets/experience-1.jpg";
import img2 from "@/assets/experience-2.jpg";
import img3 from "@/assets/experience-3.jpg";
import { Eyebrow } from "./ui";

const CARDS = [
  {
    img: img1,
    alt: "A wooden café on a tiny floating island among pink clouds",
    title: "A Café Above the Clouds",
    text: "Enjoy a peaceful atmosphere surrounded by a beautiful floating world.",
  },
  {
    img: img2,
    alt: "Round glowing windows and an arched wooden door on a cream café facade",
    title: "Handmade With Love",
    text: "Warm architecture, handcrafted details, and cozy little spaces.",
  },
  {
    img: img3,
    alt: "A steaming cup of coffee on a small table above a sea of clouds",
    title: "A Moment to Slow Down",
    text: "Take a break from the ordinary and enjoy something beautiful.",
  },
];

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="pointer-events-auto relative overflow-hidden bg-gradient-to-b from-[#fbe0c8] via-[#fdeede] to-cloud px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow className="text-caramel">The café experience</Eyebrow>
          <h2 id="experience-title" className="font-display mt-3 text-[clamp(2rem,5vw,3.6rem)] font-semibold leading-[1.05] text-ink">
            Come for the coffee,
            <br />
            stay for the sky.
          </h2>
        </div>
        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {CARDS.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-[32px] border border-wood/10 bg-cloud shadow-[0_24px_50px_-30px_rgba(74,46,27,0.6)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={c.img}
                  alt={c.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night/25 via-transparent to-transparent" />
                <span className="font-display absolute bottom-4 left-5 text-sm font-semibold uppercase tracking-[0.25em] text-cloud">
                  0{i + 1}
                </span>
              </div>
              <div className="p-6 sm:p-7">
                <h3 className="font-display text-2xl font-semibold leading-tight text-ink">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/75">{c.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
