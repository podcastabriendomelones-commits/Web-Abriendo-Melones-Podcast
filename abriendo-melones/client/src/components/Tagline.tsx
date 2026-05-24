/* ============================================================
   Tagline Section - Abriendo Melones
   Design: Neo-Tattoo Underground
   Large decorative tagline between Hero and About
   ============================================================ */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Tagline() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative py-16 overflow-hidden"
      style={{ background: "oklch(0.10 0.005 285)" }}
    >
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2
            className="font-display leading-tight"
            style={{
              fontSize: "clamp(2.5rem, 8vw, 5rem)",
              color: "oklch(0.96 0.012 80)",
              textShadow: "0 0 60px oklch(0.87 0.22 130 / 0.15)",
            }}
          >
            "En cada programa
            <br />
            <span style={{ color: "oklch(0.87 0.22 130)" }}>abrimos un nuevo melón</span>
            <br />
            🔪🍈"
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
