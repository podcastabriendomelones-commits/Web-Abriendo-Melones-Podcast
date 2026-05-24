/* ============================================================
   Platforms Section - Abriendo Melones
   Design: Neo-Tattoo Underground
   Platform links with icons and hover effects
   ============================================================ */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const platforms = [
  {
    name: "Spotify",
    url: "https://open.spotify.com/show/0oZAxbNvCnaJgaFUvnBDUx",
    color: "#1DB954",
    bgColor: "oklch(0.55 0.18 145)",
    description: "Escúchanos en Spotify",
    icon: `<svg viewBox="0 0 24 24" fill="currentColor" width="32" height="32"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>`,
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@AbriendoMelonesPodcast?sub_confirmation=1",
    color: "#FF0000",
    bgColor: "oklch(0.55 0.22 25)",
    description: "Míranos en YouTube",
    icon: `<svg viewBox="0 0 24 24" fill="currentColor" width="32" height="32"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/abriendomelones_podcast/",
    color: "#E1306C",
    bgColor: "oklch(0.55 0.20 0)",
    description: "Síguenos en Instagram",
    icon: `<svg viewBox="0 0 24 24" fill="currentColor" width="32" height="32"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`,
  },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@abriendomelones_podcast",
    color: "#69C9D0",
    bgColor: "oklch(0.70 0.10 200)",
    description: "Síguenos en TikTok",
    icon: `<svg viewBox="0 0 24 24" fill="currentColor" width="32" height="32"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.77 1.52V6.76a4.85 4.85 0 0 1-1-.07z"/></svg>`,
  },
  {
    name: "Podimo",
    url: "https://open.podimo.com/podcast/6749039d-b19c-4f9a-ba75-62d30dce83aa",
    color: "#FF6B35",
    bgColor: "oklch(0.65 0.18 45)",
    description: "Escúchanos en Podimo",
    icon: `<svg viewBox="0 0 24 24" fill="currentColor" width="32" height="32"><path d="M12 1a11 11 0 1 0 0 22A11 11 0 0 0 12 1zm0 4a7 7 0 1 1 0 14A7 7 0 0 1 12 5zm0 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/></svg>`,
  },
  {
    name: "Amazon Music",
    url: "https://music.amazon.es/podcasts/d1ea7c6a-e062-46e7-8a6f-f6f416225cae/abriendo-melones",
    color: "#00A8E1",
    bgColor: "oklch(0.65 0.15 220)",
    description: "Escúchanos en Amazon Music",
    icon: `<svg viewBox="0 0 24 24" fill="currentColor" width="32" height="32"><path d="M13.958 10.09c0 1.232.029 2.256-.591 3.351-.502.891-1.301 1.438-2.186 1.438-1.214 0-1.922-.924-1.922-2.292 0-2.692 2.415-3.182 4.699-3.182v.685zm3.186 7.705c-.209.189-.512.201-.745.074-1.052-.872-1.238-1.276-1.814-2.106-1.734 1.767-2.962 2.297-5.209 2.297-2.66 0-4.731-1.641-4.731-4.925 0-2.565 1.391-4.309 3.37-5.164 1.715-.754 4.11-.891 5.942-1.095v-.41c0-.753.06-1.642-.384-2.294-.385-.579-1.124-.82-1.775-.82-1.205 0-2.277.618-2.54 1.897-.054.285-.261.567-.549.582l-3.061-.333c-.259-.056-.548-.266-.472-.66.704-3.716 4.06-4.838 7.066-4.838 1.537 0 3.547.41 4.758 1.574 1.538 1.436 1.392 3.352 1.392 5.438v4.923c0 1.481.616 2.13 1.192 2.929.204.287.247.63-.01.839-.647.541-1.794 1.537-2.426 2.098l-.004-.006z"/></svg>`,
  },
];

export default function Platforms() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="platforms"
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
          className="mb-16 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8" style={{ background: "oklch(0.87 0.22 130)" }} />
            <span className="font-display text-xs tracking-[0.3em]" style={{ color: "oklch(0.87 0.22 130)" }}>
              ESCÚCHANOS
            </span>
            <div className="h-px w-8" style={{ background: "oklch(0.87 0.22 130)" }} />
          </div>
          <h2
            className="font-display leading-tight"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
              color: "oklch(0.96 0.012 80)",
            }}
          >
            DISPONIBLE EN
            <br />
            <span style={{ color: "oklch(0.87 0.22 130)" }}>TODAS LAS PLATAFORMAS</span>
          </h2>
        </motion.div>

        {/* Platforms grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {platforms.map((platform, i) => (
            <motion.a
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}
              className="group flex flex-col items-center gap-3 p-5 transition-all duration-300"
              style={{
                background: "oklch(0.14 0.006 285)",
                border: "1px solid oklch(0.22 0.006 285)",
                borderRadius: "0.25rem",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = platform.bgColor;
                el.style.transform = "translateY(-6px)";
                el.style.boxShadow = `0 10px 30px ${platform.color}30`;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "oklch(0.22 0.006 285)";
                el.style.transform = "none";
                el.style.boxShadow = "none";
              }}
            >
              <div
                className="transition-colors duration-300"
                style={{ color: "oklch(0.60 0.01 285)" }}
                dangerouslySetInnerHTML={{ __html: platform.icon }}
              />
              <span
                className="font-display text-sm tracking-wider text-center"
                style={{ color: "oklch(0.70 0.01 285)" }}
              >
                {platform.name}
              </span>
            </motion.a>
          ))}
        </div>

        {/* Linktree CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <a
            href="https://linktr.ee/abriendomelones"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 font-display text-sm tracking-widest transition-all duration-300"
            style={{
              border: "1px solid oklch(0.40 0.006 285)",
              borderRadius: "0.25rem",
              color: "oklch(0.70 0.01 285)",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "oklch(0.87 0.22 130)";
              el.style.color = "oklch(0.87 0.22 130)";
              el.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "oklch(0.40 0.006 285)";
              el.style.color = "oklch(0.70 0.01 285)";
              el.style.transform = "none";
            }}
          >
            VER más →
          </a>
        </motion.div>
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
