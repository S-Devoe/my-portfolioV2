"use client";

import Particles from "@/components/effects/particles-effect";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

/**
 * One particle field fixed behind the whole page, so every section has the
 * same moving backdrop. Decorative only, and skipped for people who prefer
 * reduced motion.
 */
export default function Background() {
  // Assume reduced motion on the server so the canvas only mounts in the browser.
  const reducedMotion = usePrefersReducedMotion(true);

  if (reducedMotion) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 opacity-50 pointer-events-none">
      <Particles
        particleColors={["#f2f1ec", "#f2f1ec", "#2dd4bf"]}
        particleCount={420}
        particleSpread={14}
        speed={0.12}
        particleBaseSize={70}
        moveParticlesOnHover={false}
        alphaParticles
        disableRotation={false}
        className="absolute inset-0"
      />
    </div>
  );
}
