import { lazy, Suspense, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { useWorld } from "@/store/useWorld";
import { useViewTracker } from "@/hooks/useViewTracker";
import { Loader } from "@/components/Loader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { IslandsSection } from "@/components/IslandsSection";
import { StorySection } from "@/components/StorySection";
import { MenuSection } from "@/components/MenuSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { FinalSection } from "@/components/FinalSection";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { StaticBackdrop } from "@/components/StaticBackdrop";
import { SceneBoundary } from "@/components/SceneBoundary";
import { CloudEdge } from "@/components/ui";

// The whole 3D stack is lazy-loaded so the loader paints immediately.
const Scene = lazy(() => import("@/three/Scene"));

export default function App() {
  const webgl = useWorld((s) => s.webgl);
  const night = useWorld((s) => s.night);

  useViewTracker();

  useEffect(() => {
    document.documentElement.classList.toggle("night", night);
  }, [night]);

  return (
    <MotionConfig reducedMotion="user">
      <Loader />
      {webgl ? (
        <SceneBoundary>
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </SceneBoundary>
      ) : (
        <StaticBackdrop />
      )}
      <Navbar />
      <CartDrawer />
      <main className="pointer-events-none relative z-10">
        <Hero />
        <IslandsSection />
        <div className="relative -mb-px">
          <CloudEdge fill="#FFF1D6" />
        </div>
        <StorySection />
        <MenuSection />
        <ExperienceSection />
        <FinalSection />
      </main>
      <Footer />
    </MotionConfig>
  );
}
