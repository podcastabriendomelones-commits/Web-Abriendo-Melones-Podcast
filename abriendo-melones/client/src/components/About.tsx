/* ============================================================
   About Section - Abriendo Melones
   Design: Neo-Tattoo Underground
   Asymmetric two-column layout with image and stats
   ============================================================ */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "+100.000", label: "Visualizaciones" },
  { value: "+25", label: "Episodios" },
  { value: "∞", label: "Melones por abrir" },
  { value: "100%", label: "Sin censura" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-24 overflow-hidden"
      style={{ background: "oklch(0.10 0.005 285)" }}
    >
      {/* Background decoration - large episode number */}
      <div
        className="absolute -right-8 top-1/2 -translate-y-1/2 font-display leading-none pointer-events-none select-none"
        style={{
          fontSize: "clamp(12rem, 25vw, 22rem)",
          color: "oklch(0.14 0.006 285)",
          lineHeight: 1,
        }}
      >
        AM
      </div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div
              className="relative overflow-hidden"
              style={{ borderRadius: "0.25rem" }}
            >
              <img
                src="/manus-storage/about_bg_custom_7e954302.jpg"
                alt="Abriendo Melones Podcast - Presentadores"
                className="w-full object-cover"
                style={{ aspectRatio: "16/9" }}
              />
              {/* Overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.87 0.22 130 / 0.1) 0%, transparent 60%)",
                }}
              />
              {/* Corner accent */}
              <div
                className="absolute top-0 left-0 w-12 h-12"
                style={{
                  borderTop: "3px solid oklch(0.87 0.22 130)",
                  borderLeft: "3px solid oklch(0.87 0.22 130)",
                }}
              />
              <div
                className="absolute bottom-0 right-0 w-12 h-12"
                style={{
                  borderBottom: "3px solid oklch(0.72 0.12 75)",
                  borderRight: "3px solid oklch(0.72 0.12 75)",
                }}
              />
            </div>

            {/* Stats grid below image */}
            <div className="grid grid-cols-4 gap-0 mt-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="text-center py-4 px-2"
                  style={{
                    background: "oklch(0.14 0.006 285)",
                    borderRight:
                      i < stats.length - 1
                        ? "1px solid oklch(0.22 0.006 285)"
                        : "none",
                  }}
                >
                  <div
                    className="font-display text-2xl md:text-3xl"
                    style={{ color: "oklch(0.87 0.22 130)" }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-xs mt-1"
                    style={{ color: "oklch(0.60 0.01 285)" }}
                  >
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Section label */}
            <div className="flex items-center gap-3 mb-6">
              <div
                className="h-px w-8"
                style={{ background: "oklch(0.87 0.22 130)" }}
              />
              <span
                className="font-display text-xs tracking-[0.3em]"
                style={{ color: "oklch(0.87 0.22 130)" }}
              >
                NUESTRO PODCAST
              </span>
            </div>

            <h2
              className="font-display leading-tight mb-6"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                color: "oklch(0.96 0.012 80)",
              }}
            >
              AQUÍ
              <br />
              <span style={{ color: "oklch(0.87 0.22 130)" }}>HABLAMOS</span>
              <br />
              CLARO.
              <br />
              SIN MEDIAS TINTAS.
            </h2>

            <p
              className="text-base leading-relaxed mb-6"
              style={{ color: "oklch(0.70 0.01 285)" }}
            >
              Abriendo Melones es un podcast desenfadado en el que se habla de
              todos los temas, incluso de aquellos que nadie se atreve a hablar.
              Pretendemos hacer pensar y abrir la mente a personas que creen que
              todo tiene solamente una explicación.
            </p>

            <p
              className="text-base leading-relaxed mb-8"
              style={{ color: "oklch(0.70 0.01 285)" }}
            >
              Con invitados de lujo expertos en las temáticas a abordar, mucho
              humor y buen rollo. Cada episodio es un nuevo melón que abrimos
              juntos, explorando perspectivas que desafían lo convencional.
            </p>

            {/* Accent quote */}
            <blockquote
              className="border-l-2 pl-4 mb-8"
              style={{ borderColor: "oklch(0.72 0.12 75)" }}
            >
              <p
                className="font-accent text-lg"
                style={{ color: "oklch(0.72 0.12 75)" }}
              >
                "Aquí no hay censura porque hay muchos melones que merecen ser abiertos."🔪🍈
              </p>
            </blockquote>

            <a
              href="https://linktr.ee/abriendomelones"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-display text-sm tracking-widest transition-all duration-300"
              style={{ color: "oklch(0.87 0.22 130)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.gap = "12px";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.gap = "8px";
              }}
            >
              saber más
              <span>→</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
