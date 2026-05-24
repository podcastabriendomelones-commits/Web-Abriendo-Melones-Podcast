/* ============================================================
   Contact Section - Abriendo Melones
   Design: Neo-Tattoo Underground
   Three contact cards for different purposes
   ============================================================ */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Users, Mic, MessageSquare } from "lucide-react";

const contactOptions = [
  {
    icon: <Mic size={28} />,
    title: "¿Quieres que te entrevistemos?",
    description: "Si tienes algo interesante que contar y quieres ser invitado en el podcast, cuentanos tu historia.",
    cta: "RELLENA EL FORMULARIO",
    url: "https://linktr.ee/abriendomelones",
    color: "oklch(0.87 0.22 130)",
  },
  {
    icon: <Users size={28} />,
    title: "¿Quieres formar parte del equipo?",
    description: "Buscamos personas apasionadas que quieran unirse al proyecto. Cuentanos que puedes aportar.",
    cta: "ÚNETE A NUESTRO EQUIPO",
    url: "https://linktr.ee/abriendomelones",
    color: "oklch(0.72 0.12 75)",
  },
  {
    icon: <MessageSquare size={28} />,
    title: "¿Quieres decirnos algo?",
    description: "Feedback, sugerencias de temas, colaboraciones comerciales o simplemente saludarnos. Escribenos.",
    cta: "ENVIAR MENSAJE",
    url: "https://linktr.ee/abriendomelones",
    color: "oklch(0.65 0.15 240)",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" ref={ref} className="relative py-24 overflow-hidden" style={{ background: "oklch(0.10 0.005 285)" }}>
      <div className="container relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8" style={{ background: "oklch(0.87 0.22 130)" }} />
            <span className="font-display text-xs tracking-[0.3em]" style={{ color: "oklch(0.87 0.22 130)" }}>CONTACTO</span>
          </div>
          <h2 className="font-display leading-tight" style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", color: "oklch(0.96 0.012 80)" }}>
            ¿HAY ALGÚN MELÓN<br />QUE QUIERAS <span style={{ color: "oklch(0.87 0.22 130)" }}>ABRIR</span>?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          {contactOptions.map((option, i) => (
            <motion.div key={option.title} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }} className="relative overflow-hidden transition-all duration-300" style={{ background: "oklch(0.14 0.006 285)", border: "1px solid oklch(0.22 0.006 285)", borderRadius: "0.25rem" }}>
              <div className="h-1" style={{ background: option.color }} />
              <div className="p-6">
                <div className="mb-4 w-12 h-12 flex items-center justify-center" style={{ color: option.color, background: option.color + "15", borderRadius: "0.25rem" }}>
                  {option.icon}
                </div>
                <h3 className="font-display text-xl leading-tight mb-3" style={{ color: "oklch(0.96 0.012 80)" }}>{option.title}</h3>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "oklch(0.60 0.01 285)" }}>{option.description}</p>
                <a href={option.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-display text-xs tracking-widest px-4 py-2 transition-all duration-200" style={{ color: option.color, border: "1px solid " + option.color + "50", borderRadius: "0.125rem" }}>
                  {option.cta} &rarr;
                </a>
              </div>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  );
}
