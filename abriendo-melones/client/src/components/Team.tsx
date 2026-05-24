/* ============================================================
   Team Section - Abriendo Melones
   Design: Neo-Tattoo Underground
   Team member cards with Instagram links
   ============================================================ */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Instagram } from "lucide-react";

// Image loader component with animation and lazy loading

function ImageWithLoader({ src, alt, className }: { src: string; alt: string; className: string }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "50px" }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => {
      if (imgRef.current) {
        observer.unobserve(imgRef.current);
      }
    };
  }, []);

  return (
    <div className="relative" ref={imgRef}>
      {!isLoaded && (
        <div
          className={`${className} absolute inset-0 bg-gradient-to-r from-[oklch(0.22_0.006_285)] via-[oklch(0.30_0.006_285)] to-[oklch(0.22_0.006_285)] animate-pulse`}
        />
      )}
      {isInView && (
        <img
          src={src}
          alt={alt}
          className={`${className} transition-opacity duration-300 ${isLoaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setIsLoaded(true)}
          loading="lazy"
        />
      )}
    </div>
  );
}

const team = [
  {
    name: "Albert González",
    role: "Director & Presentador",
    instagram: "albertglez7",
    description:
      "El director de orquestra, la mente pensante. Periodista de profesión y de vocación. Vive para comunicar y entretener. Es un alma creativa que no puede dejar de pensar hasta que se va a dormir.",
    initial: "AG",
    color: "oklch(0.87 0.22 130)",
    photo: "/manus-storage/presenter1_ee060bab.jpg",
  },
  {
    name: "Albert García",
    role: "Colaborador",
    instagram: "caligula34",
    description:
      "El cómplice ideal, un trabajador incansable. La voz crítica del equipo. Albert García aporta perspectivas únicas y no tiene miedo de llevar la conversación a territorios inexplorados.",
    initial: "AG",
    color: "oklch(0.72 0.12 75)",
    photo: "/manus-storage/presenter3_8ff29b0a.jpg",
  },
  {
    name: "Albert Vázquez",
    role: "Colaborador",
    instagram: "albert.vf_",
    description:
      "La voz crítica del equipo, el que rompe con lo convencional. Empresario y tiburón de las finanzas. Tiene un gran sentido del humor que siempre consigue sacar a todo el mundo una sonrisa.",
    initial: "AV",
    color: "oklch(0.65 0.15 240)",
    photo: "/manus-storage/presenter2_3e43de24.jpg",
  },
  {
    name: "Marina Casasola",
    role: "Colaboradora & social media",
    instagram: "mmandarina_",
    description:
      "El ojo crítico, la voz que conecta. Especialista en edición de vídeo y redes sociales. Exigente consigo misma hasta el último detalle. Gran conversadora y amante de lo artístico.",
    initial: "MC",
    color: "oklch(0.70 0.18 350)",
    photo: "/manus-storage/marina_casasola_b4cb710b.jpg",
  },
  {
    name: "Celeste Capdevila",
    role: "Colaboradora & social media",
    instagram: "cccapdevilar",
    description:
      "La creativa y soñadora. Siempre ha tenido una especial sensibilidad en todo lo que hace. Sincera y transparente, siempre dice lo que piensa de forma respetuosa.",
    initial: "CC",
    color: "oklch(0.65 0.20 280)",
    photo: "/manus-storage/celeste_capdevila_cdfcd319.jpg",
  },
  {
    name: "Luis López",
    role: "Editor de vídeo",
    instagram: "luloiss",
    description:
      "El mago de la edición, el que marca la diferencia. Con su amplia experiencia trabajando en televisión lleva cada episodio al siguiente nivel. Si estamos en sus manos, sabemos que todo va a ir bien.",
    initial: "LL",
    color: "oklch(0.65 0.15 300)",
    photo: "/manus-storage/luis_lopez_c172a034.jpg",
  },
];

export default function Team() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="team"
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
            <div
              className="h-px w-8"
              style={{ background: "oklch(0.87 0.22 130)" }}
            />
            <span
              className="font-display text-xs tracking-[0.3em]"
              style={{ color: "oklch(0.87 0.22 130)" }}
            >
              EL EQUIPO
            </span>
          </div>
          <h2
            className="font-display leading-tight"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
              color: "oklch(0.96 0.012 80)",
            }}
          >
            LOS QUE
            <br />
            <span style={{ color: "oklch(0.87 0.22 130)" }}>ABREN</span> LOS
            <br />
            MELONES
          </h2>
        </motion.div>

        {/* Team grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
              className="group relative"
            >
              <div
                className="relative overflow-hidden transition-all duration-300"
                style={{
                  background: "oklch(0.14 0.006 285)",
                  border: "1px solid oklch(0.22 0.006 285)",
                  borderRadius: "0.25rem",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    member.color;
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(-4px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 30px ${member.color} / 0.15`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "oklch(0.22 0.006 285)";
                  (e.currentTarget as HTMLElement).style.transform = "none";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                {/* Top accent line */}
                <div
                  className="h-1 w-full"
                  style={{ background: member.color }}
                />

                <div className="p-6">
                  {/* Avatar or Photo */}
                  {member.photo ? (
                    <ImageWithLoader
                      src={member.photo}
                      alt={member.name}
                      className="w-16 h-16 rounded-full object-cover mb-4"
                    />
                  ) : (
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center font-display text-xl mb-4"
                      style={{
                        background: `${member.color} / 0.15`,
                        border: `2px solid ${member.color} / 0.4`,
                        color: member.color,
                      }}
                    >
                      {member.initial}
                    </div>
                  )}

                  {/* Name & Role */}
                  <h3
                    className="font-display text-xl leading-tight mb-1"
                    style={{ color: "oklch(0.96 0.012 80)" }}
                  >
                    {member.name}
                  </h3>
                  <div
                    className="font-display text-xs tracking-widest mb-3"
                    style={{ color: member.color }}
                  >
                    {member.role}
                  </div>

                  {/* Description */}
                  <p
                    className="text-sm leading-relaxed mb-4"
                    style={{ color: "oklch(0.60 0.01 285)" }}
                  >
                    {member.description}
                  </p>

                  {/* Instagram link */}
                  <a
                    href={`https://www.instagram.com/${member.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm transition-colors duration-200"
                    style={{ color: "oklch(0.50 0.01 285)" }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.color =
                        member.color)
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.color =
                        "oklch(0.50 0.01 285)")
                    }
                  >
                    <Instagram size={14} />
                    @{member.instagram}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
