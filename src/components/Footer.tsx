import { scrollToId } from "@/utils/webgl";
import { CloudEdge, InstagramIcon, Wordmark } from "./ui";

const NAV = [
  { id: "menu", label: "Menu" },
  { id: "story", label: "Our Story" },
  { id: "islands", label: "Floating Islands" },
  { id: "experience", label: "Experience" },
];

export function Footer() {
  return (
    <div className="pointer-events-auto relative z-10">
      <div className="relative z-10 -mb-px">
        <CloudEdge fill="#FFF1D6" />
      </div>
      <footer id="contact" className="bg-cream px-5 pb-10 pt-6 sm:px-8" aria-label="Footer">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-xs leading-relaxed text-ink/75">
              A cozy little café floating above the clouds. Slow mornings, warm cups and a view that never gets old.
            </p>
          </div>
          <nav aria-label="Footer">
            <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-caramel">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((n) => (
                <li key={n.id}>
                  <button
                    type="button"
                    onClick={() => scrollToId(n.id)}
                    className="text-ink/80 underline-offset-4 transition hover:text-wood hover:underline"
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-caramel">Contact</h2>
            <ul className="mt-4 space-y-3 text-ink/80">
              <li>
                <a
                  href="mailto:hello@sumybrew.cafe"
                  className="underline-offset-4 hover:text-wood hover:underline"
                >
                  hello@sumybrew.cafe
                </a>
                <span className="mt-0.5 block text-[11px] uppercase tracking-[0.18em] text-ink/45">demo</span>
              </li>
              <li>
                Sky Terrace Lane, Above the Clouds
                <span className="mt-0.5 block text-[11px] uppercase tracking-[0.18em] text-ink/45">demo</span>
              </li>
              <li>
                Open daily · 8am – golden hour
                <span className="mt-0.5 block text-[11px] uppercase tracking-[0.18em] text-ink/45">demo</span>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 underline-offset-4 hover:text-wood hover:underline"
                >
                  <InstagramIcon width={18} height={18} /> @sumybrew
                </a>
                <span className="mt-0.5 block text-[11px] uppercase tracking-[0.18em] text-ink/45">demo</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-wood/15 pt-6 text-sm text-ink/60 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p>© {new Date().getFullYear()} Sumy Brew. All rights reserved.</p>
            <p className="mt-1 text-xs text-ink/45">
              Portfolio / Concept — interactive 3D café experience demo. Not a real café.
            </p>
          </div>
          <p className="text-ink/55">Made with warmth, somewhere above the clouds.</p>
        </div>
      </footer>
    </div>
  );
}
