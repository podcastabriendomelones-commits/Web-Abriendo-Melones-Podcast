/* ============================================================
   Sponsors Section - Abriendo Melones
   Design: Neo-Tattoo Underground
   Carousel of sponsors with links for SEO and link building
   ============================================================ */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const sponsors = [
  { id: 1, name: "Ràdio Sant Boi", logo: "/manus-storage/radio_sant_boi_5b652032.png", url: "https://www.radiosantboi.cat/" },
  { id: 2, name: "Farmacia Esther Collado", logo: "/manus-storage/image2_546cd582.png", url: "https://www.instagram.com/farmaciaesthercollado12h/" },
  { id: 3, name: "Espadas y Mas", logo: "/manus-storage/image3_68f88333.png", url: "https://espadasymas.com/" },
  { id: 4, name: "Celinda Floristeria", logo: "/manus-storage/image4_e5892327.png", url: "https://www.instagram.com/celindafloristeria/" },
  { id: 5, name: "Copiflash", logo: "/manus-storage/sponsor_new1_60c5bf73.png", url: "https://copiflash.cat/" },
  { id: 6, name: "Grade la Vila", logo: "/manus-storage/sponsor_new2_fe177fa0.png", url: "https://www.instagram.com/gradelavila/" },
  { id: 7, name: "Cuadros de Neon", logo: "/manus-storage/sponsor_final1_9fa227d7.png", url: "https://cuadrosdeneon.com/" },
  { id: 8, name: "One Padel Tour", logo: "/manus-storage/sponsor_final2_99d3316d.png", url: "https://onepadeltour.com/" },
  { id: 9, name: "Quimica Facil", logo: "/manus-storage/sponsor_final3_09b1fdac.png", url: "https://www.quimicafacil.es/" },
];

export default function Sponsors() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [shuffledSponsors, setShuffledSponsors] = useState<typeof sponsors>([]);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  // Shuffle sponsors on mount
  useEffect(() => {
    const shuffled = [...sponsors].sort(() => Math.random() - 0.5);
    setShuffledSponsors(shuffled);
  }, []);

  const displaySponsors = shuffledSponsors.length > 0 ? shuffledSponsors : sponsors;
  const itemsToShow = 8;

  // Auto-advance carousel every 15 seconds
  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % displaySponsors.length);
    }, 15000);
    return () => clearInterval(interval);
  }, [displaySponsors.length, isAutoPlay]);

  const handlePrev = () => {
    setIsAutoPlay(false);
    setCurrentIndex((prev) => (prev - 1 + displaySponsors.length) % displaySponsors.length);
  };

  const handleNext = () => {
    setIsAutoPlay(false);
    setCurrentIndex((prev) => (prev + 1) % displaySponsors.length);
  };

  // Get visible sponsors (with wrapping)
  const visibleSponsors = Array.from({ length: itemsToShow }).map((_, i) => 
    displaySponsors[(currentIndex + i) % displaySponsors.length]
  );

  return (
    <section
      id="sponsors"
      ref={ref}
      className="relative py-24 overflow-hidden"
      style={{ background: "oklch(0.10 0.005 285)" }}
    >
      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-6" style={{ background: "oklch(0.72 0.12 75)" }} />
            <span
              className="font-display text-xs tracking-[0.3em]"
              style={{ color: "oklch(0.72 0.12 75)" }}
            >
              NUESTROS PATROCINADORES
            </span>
          </div>
          <h2
            className="font-display leading-tight"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
              color: "oklch(0.96 0.012 80)",
            }}
          >
            COLABORADORES QUE<br />
            <span style={{ color: "oklch(0.72 0.12 75)" }}>NOS APOYAN</span>
          </h2>
          <p
            className="mt-4 text-lg max-w-2xl"
            style={{ color: "oklch(0.60 0.01 285)" }}
          >
            Gracias a nuestros patrocinadores por creer en el proyecto y hacer posible que sigamos abriendo melones.
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          {/* Sponsors Carousel - Conveyor Belt Style */}
          <div className="relative overflow-hidden mb-8 rounded-sm" style={{ background: "oklch(0.08 0.003 285)" }}>
            <div className="flex gap-4 md:gap-6 p-4 justify-center md:justify-start">
              {visibleSponsors.map((sponsor, i) => (
                <motion.a
                  key={`${sponsor.id}-${i}`}
                  href={sponsor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  layout
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="group relative flex-shrink-0 w-32 h-32 md:w-40 md:h-40 flex items-center justify-center overflow-hidden transition-all duration-300"
                  style={{
                    background: "oklch(0.14 0.006 285)",
                    border: "2px solid oklch(0.22 0.006 285)",
                    borderRadius: "0.25rem",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "oklch(0.72 0.12 75)";
                    el.style.transform = "scale(1.05)";
                    el.style.boxShadow = "0 10px 30px oklch(0.72 0.12 75 / 0.2)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "oklch(0.22 0.006 285)";
                    el.style.transform = "scale(1)";
                    el.style.boxShadow = "none";
                  }}
                >
                  {sponsor.logo ? (
                    <img
                      src={sponsor.logo}
                      alt={sponsor.name}
                      className="w-full h-full object-cover group-hover:opacity-80 transition-opacity duration-300"
                    />
                  ) : (
                    <div
                      className="text-center text-xs font-display tracking-widest px-2"
                      style={{ color: "oklch(0.50 0.01 285)" }}
                    >
                      {sponsor.name}
                    </div>
                  )}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={handlePrev}
              className="p-2 transition-all duration-300"
              style={{
                border: "1px solid oklch(0.40 0.006 285)",
                color: "oklch(0.70 0.01 285)",
                borderRadius: "0.25rem",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "oklch(0.72 0.12 75)";
                el.style.color = "oklch(0.72 0.12 75)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "oklch(0.40 0.006 285)";
                el.style.color = "oklch(0.70 0.01 285)";
              }}
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2">
              {Array.from({ length: displaySponsors.length }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setIsAutoPlay(false);
                    setCurrentIndex(i);
                  }}
                  className="w-2 h-2 rounded-full transition-all duration-300"
                  style={{
                    background:
                      i === currentIndex
                        ? "oklch(0.72 0.12 75)"
                        : "oklch(0.40 0.006 285)",
                  }}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-2 transition-all duration-300"
              style={{
                border: "1px solid oklch(0.40 0.006 285)",
                color: "oklch(0.70 0.01 285)",
                borderRadius: "0.25rem",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "oklch(0.72 0.12 75)";
                el.style.color = "oklch(0.72 0.12 75)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "oklch(0.40 0.006 285)";
                el.style.color = "oklch(0.70 0.01 285)";
              }}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 relative overflow-hidden p-8 md:p-12"
          style={{
            background: "oklch(0.14 0.006 285)",
            border: "1px solid oklch(0.22 0.006 285)",
            borderRadius: "0.25rem",
          }}
        >
          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3
                className="font-display text-2xl md:text-3xl mb-2"
                style={{ color: "oklch(0.96 0.012 80)" }}
              >
                ¿QUIERES SER<br />
                <span style={{ color: "oklch(0.72 0.12 75)" }}>PATROCINADOR?</span>
              </h3>
              <p className="text-sm" style={{ color: "oklch(0.60 0.01 285)" }}>
                Descubre nuestra propuesta de colaboración y cómo podemos crecer juntos.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href="https://tr.ee/syO74veqYd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 font-display text-sm tracking-widest transition-all duration-300"
                style={{
                  background: "oklch(0.72 0.12 75)",
                  color: "oklch(0.10 0.005 285)",
                  borderRadius: "0.25rem",
                }}
              >
                VER PROPUESTA
              </a>
              <a
                href="https://linktr.ee/abriendomelones"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 font-display text-sm tracking-widest transition-all duration-300"
                style={{
                  border: "1px solid oklch(0.40 0.006 285)",
                  color: "oklch(0.70 0.01 285)",
                  borderRadius: "0.25rem",
                }}
              >
                CONÓCENOS MAS
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
