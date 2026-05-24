/* ============================================================
   Hero Section - Abriendo Melones
   Design: Neo-Tattoo Underground
   Full-viewport hero with background image, grain overlay, diagonal clip
   ============================================================ */

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const scrollToAbout = () => {
    const el = document.getElementById("about");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: "oklch(0.07 0.003 285)",
      }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(/manus-storage/cover_image_c7b0e4bc.jpg)`,
        }}
      />

      {/* Dark veil overlay for better contrast */}
      <div
        className="absolute inset-0"
        style={{
          background: "rgba(0, 0, 0, 0.5)",
        }}
      />

      {/* Content */}
      <div className="container relative z-10 pt-6 sm:pt-12 md:pt-20">
        {/* Mobile and Tablet Layout */}
        <div className="flex md:hidden items-center gap-4 sm:gap-6">
          <div className="flex-1">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-3 mb-6"
            >
              <div
                className="h-px w-12"
                style={{ background: "oklch(0.87 0.22 130)" }}
              />
              <span
                className="font-display text-sm tracking-[0.3em]"
                style={{ color: "oklch(0.87 0.22 130)" }}
              >
                PRESENTACIÓN
              </span>
            </motion.div>

            {/* Main title */}
            <motion.h1
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
              className="font-display leading-none mb-4"
              style={{
                fontSize: "clamp(4rem, 12vw, 10rem)",
                color: "oklch(0.96 0.012 80)",
                textShadow: "0 0 80px oklch(0.87 0.22 130 / 0.2)",
              }}
            >
              ABRIENDO
              <br />
              <span style={{ color: "oklch(0.87 0.22 130)" }}>MELONES</span>
            </motion.h1>
          </div>

          {/* Logo - Mobile/Tablet */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
            className="flex-shrink-0 w-28 h-28 sm:w-40 sm:h-40 mt-2"
          >
            <img
              src="/manus-storage/abriendo_melones_logo_79be0028.png"
              alt="Abriendo Melones Logo"
              className="w-full h-full object-contain drop-shadow-2xl"
            />
          </motion.div>
        </div>

        {/* Desktop Layout - Centered Grid */}
        <div className="hidden md:grid grid-cols-3 gap-0 items-center">
          {/* Left column - empty */}
          <div></div>

          {/* Center column - Logo and Text */}
          <div className="flex items-center justify-center gap-20">
            {/* Logo - Desktop */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
              className="flex-shrink-0 w-66 h-66 lg:w-80 lg:h-80 xl:w-88 xl:h-88"
            >
              <img
                src="/manus-storage/abriendo_melones_logo_79be0028.png"
                alt="Abriendo Melones Logo"
                className="w-full h-full object-contain drop-shadow-2xl"
              />
            </motion.div>

            {/* Text content */}
            <div>
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex items-center gap-3 mb-6"
              >
                <div
                  className="h-px w-12"
                  style={{ background: "oklch(0.87 0.22 130)" }}
                />
                <span
                  className="font-display text-sm tracking-[0.3em]"
                  style={{ color: "oklch(0.87 0.22 130)" }}
                >
                  PRESENTACIÓN
                </span>
              </motion.div>

              {/* Main title */}
              <motion.h1
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                className="font-display leading-none mb-4"
                style={{
                  fontSize: "clamp(4rem, 12vw, 10rem)",
                  color: "oklch(0.96 0.012 80)",
                  textShadow: "0 0 80px oklch(0.87 0.22 130 / 0.2)",
                }}
              >
                ABRIENDO
                <br />
                <span style={{ color: "oklch(0.87 0.22 130)" }}>MELONES</span>
              </motion.h1>
            </div>
          </div>

          {/* Right column - empty */}
          <div></div>
        </div>

        {/* Tagline - moved to separate Tagline component */}
        <div className="mt-8"></div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-wrap gap-4 mt-8"
        >
          <a
            href="https://open.spotify.com/show/0oZAxbNvCnaJgaFUvnBDUx"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 font-display text-sm tracking-widest transition-all duration-300"
            style={{
              background: "oklch(0.87 0.22 130)",
              color: "oklch(0.10 0.005 285)",
              borderRadius: "0.25rem",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow =
                "0 0 30px oklch(0.87 0.22 130 / 0.5)";
              (e.currentTarget as HTMLElement).style.transform =
                "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
              (e.currentTarget as HTMLElement).style.transform = "none";
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
            </svg>
            ESCUCHAR EN SPOTIFY
          </a>

          <a
            href="https://www.youtube.com/@AbriendoMelonesPodcast?sub_confirmation=1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 font-display text-sm tracking-widest transition-all duration-300"
            style={{
              background: "#FF0000",
              color: "oklch(0.96 0.012 80)",
              border: "1px solid #FF0000",
              borderRadius: "0.25rem",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor =
                "oklch(0.87 0.22 130)";
              (e.currentTarget as HTMLElement).style.color =
                "#ffffff";
              (e.currentTarget as HTMLElement).style.transform =
                "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor =
                "#FF0000";
              (e.currentTarget as HTMLElement).style.color =
                "#ffffff";
              (e.currentTarget as HTMLElement).style.transform = "none";
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            VER EN YOUTUBE
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-300 hover:opacity-70"
        style={{ color: "oklch(0.60 0.01 285)" }}
      >
        <span className="font-display text-xs tracking-widest">SCROLL</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.button>

      {/* Bottom diagonal clip */}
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
