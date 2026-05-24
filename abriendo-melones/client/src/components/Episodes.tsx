/* ============================================================
   Episodes Section - Abriendo Melones
   Design: Neo-Tattoo Underground
   Episode cards with episode number as large decorative element
   ============================================================ */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Play, Clock } from "lucide-react";

const episodes = [
  {
    number: "26",
    title: "Com va venir a Espanya? Ha patit racisme ?",
    description:
      "Un testimoni increïble, d'una persona que ha lluitat per aconseguir una vida millor i per adaptar-se a la seva nova terra.",
    duration: "1h 15min",
    tag: "Cultura",
    youtubeId: "d22p_Mx5vFI",
    url: "https://www.youtube.com/watch?v=d22p_Mx5vFI",
  },
  {
    number: "25",
    title: "Parlem amb Lluïsa Moret, l'alcaldessa de Sant Boi",
    description:
      "Xerrem de política local, autonòmica i de la Diputació de Barcelona, així com de la part negativa de dedicar-te a fer política.",
    duration: "1h 10min",
    tag: "Política",
    youtubeId: "BPuGvKJkX8w",
    url: "https://www.youtube.com/watch?v=BPuGvKJkX8w",
  },
  {
    number: "24",
    title: "¿Tendremos jubilación los jóvenes de ahora?",
    description:
      "Debatimos sobre el futuro de las pensiones, las inversiones y qué hacer con el dinero en tiempos de incertidumbre.",
    duration: "1h 7min",
    tag: "Economía",
    youtubeId: "4Nvc9GJpQzY",
    url: "https://www.youtube.com/watch?v=4Nvc9GJpQzY",
  },
  {
    number: "20",
    title: "Relaciones, política, gaming y mucho más",
    description:
      "Tras una plantada del invitado aprovechamos para arreglar el mundo, abriendo todos los melones posibles.",
    duration: "1h 31min",
    tag: "Variado",
    youtubeId: "yphuBlkkNT8",
    url: "https://www.youtube.com/watch?v=yphuBlkkNT8",
  },
  {
    number: "19",
    title: "Mitos del fitness, salud y lifestyle",
    description:
      "En este episodio hablamos de deporte y, en definitiva, de salud, con uno de los mejores coach que podrías encontrar.",
    duration: "1h 5min",
    tag: "Salud",
    youtubeId: "kSeZEcxSgLI",
    url: "https://www.youtube.com/watch?v=kSeZEcxSgLI",
  },
  {
    number: "18",
    title: "Veritats, polèmiques i mites del porno",
    description:
      "Entrevistem Toni Ribas, l'ex actor de cinema per a adults, que actualment dirigeix escenes per la companyia Brazzers.",
    duration: "1h 20min",
    tag: "Sexe",
    youtubeId: "mkaa6gUg8QM",
    url: "https://www.youtube.com/watch?v=mkaa6gUg8QM",
  },
];

const tagColors: Record<string, string> = {
  Política: "oklch(0.65 0.15 240)",
  Economía: "oklch(0.72 0.12 75)",
  Naturaleza: "oklch(0.70 0.18 145)",
  "Salud Mental": "oklch(0.65 0.15 300)",
  Música: "oklch(0.87 0.22 130)",
  Variado: "oklch(0.65 0.12 30)",
  Cultura: "oklch(0.68 0.18 200)",
  Salud: "oklch(0.70 0.15 140)",
  Sexe: "oklch(0.65 0.18 10)",
};

export default function Episodes() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="episodes"
      ref={ref}
      className="relative py-24 overflow-hidden"
      style={{ background: "oklch(0.08 0.004 285)" }}
    >
      {/* Top diagonal */}
      <div
        className="absolute top-0 left-0 right-0 h-24 pointer-events-none"
        style={{
          background: "oklch(0.10 0.005 285)",
          clipPath: "polygon(0 0, 100% 0, 100% 40%, 0 100%)",
        }}
      />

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
              EPISODIOS
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2
              className="font-display leading-tight"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 4rem)",
                color: "oklch(0.96 0.012 80)",
              }}
            >
              Últimos
              <br />
              <span style={{ color: "oklch(0.87 0.22 130)" }}>invitados</span>
            </h2>
            <a
              href="https://www.youtube.com/@AbriendoMelonesPodcast"
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-sm tracking-widest transition-colors duration-200 self-start md:self-auto"
              style={{ color: "oklch(0.60 0.01 285)" }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.color =
                  "oklch(0.87 0.22 130)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.color =
                  "oklch(0.60 0.01 285)")
              }
            >
              VER TODOS →
            </a>
          </div>
        </motion.div>

        {/* Episodes grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {episodes.map((ep, i) => (
            <div
              key={ep.number}
              className="episode-card group block relative overflow-hidden"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              >
                {/* Episode number - large decorative */}
                <div
                  className="absolute -right-2 -top-2 font-display leading-none pointer-events-none select-none"
                  style={{
                    fontSize: "5rem",
                    color: "oklch(0.18 0.006 285)",
                    lineHeight: 1,
                  }}
                >
                  #{ep.number}
                </div>

                <div className="relative z-10 p-5">
                  {/* Tag */}
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="font-display text-xs tracking-widest px-2 py-1"
                      style={{
                        color: tagColors[ep.tag] || "oklch(0.87 0.22 130)",
                        background: `${tagColors[ep.tag] || "oklch(0.87 0.22 130)"} / 0.1`,
                        border: `1px solid ${tagColors[ep.tag] || "oklch(0.87 0.22 130)"} / 0.3`,
                        borderRadius: "0.125rem",
                      }}
                    >
                      {ep.tag}
                    </span>
                    <div
                      className="flex items-center gap-1 text-xs"
                      style={{ color: "oklch(0.50 0.01 285)" }}
                    >
                      <Clock size={12} />
                      <span>{ep.duration}</span>
                    </div>
                  </div>

                  {/* Episode number small */}
                  <div
                    className="font-display tracking-widest mb-2"
                    style={{ color: "oklch(0.87 0.22 130)", fontSize: "18px" }}
                  >
                    #{ep.number}
                  </div>

                  {/* Title */}
                  <h3
                    className="font-display text-lg leading-tight mb-3 group-hover:text-[oklch(0.87_0.22_130)] transition-colors duration-200"
                    style={{ color: "oklch(0.96 0.012 80)" }}
                  >
                    {ep.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="text-sm leading-relaxed mb-4 line-clamp-2"
                    style={{ color: "oklch(0.60 0.01 285)" }}
                  >
                    {ep.description}
                  </p>

                  {/* YouTube Embedded Video */}
                  <div className="mt-4 -mx-5 -mb-5 overflow-hidden">
                    <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, overflow: "hidden" }}>
                      <iframe
                        src={`https://www.youtube.com/embed/${ep.youtubeId}`}
                        title={ep.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          width: "100%",
                          height: "100%",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom diagonal */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{
          background: "oklch(0.10 0.005 285)",
          clipPath: "polygon(0 60%, 100% 0, 100% 100%, 0 100%)",
        }}
      />
    </section>
  );
}
