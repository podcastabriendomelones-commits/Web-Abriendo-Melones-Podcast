/* ============================================================
   Navbar - Abriendo Melones
   Design: Neo-Tattoo Underground
   Sticky dark navbar with lime accent on scroll
   ============================================================ */

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "oklch(0.10 0.005 285 / 0.97)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid oklch(0.22 0.006 285)" : "none",
      }}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => scrollTo("hero")}
            className="flex items-center gap-3 group"
          >
            <img
              src="/manus-storage/channel_logo_90c7b069.webp"
              alt="Abriendo Melones"
              className="w-10 h-10 rounded-full border-2 border-transparent group-hover:border-[oklch(0.87_0.22_130)] transition-all duration-300"
            />
            <span
              className="font-display text-xl text-[oklch(0.96_0.012_80)] group-hover:text-[oklch(0.87_0.22_130)] transition-colors duration-300"
            >
              ABRIENDO MELONES
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {[
              { label: "Nuestro Podcast", id: "about" },
              { label: "Episodios", id: "episodes" },
              { label: "El Equipo", id: "team" },
              { label: "Escúchanos", id: "platforms" },
              { label: "Patrocinadores", id: "sponsors" },
              { label: "Contacto", id: "contact" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="font-display text-sm tracking-widest text-[oklch(0.80_0.01_285)] hover:text-[oklch(0.87_0.22_130)] transition-all duration-200 relative pb-1 group font-semibold"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[oklch(0.87_0.22_130)] to-transparent group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-[oklch(0.96_0.012_80)] hover:text-[oklch(0.87_0.22_130)] transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden border-t border-[oklch(0.22_0.006_285)]"
          style={{ background: "oklch(0.10 0.005 285 / 0.98)" }}
        >
          <div className="container py-4 flex flex-col gap-4">
            {[
              { label: "Nuestro Podcast", id: "about" },
              { label: "Episodios", id: "episodes" },
              { label: "El Equipo", id: "team" },
              { label: "Escúchanos", id: "platforms" },
              { label: "Patrocinadores", id: "sponsors" },
              { label: "Contacto", id: "contact" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="font-display text-lg tracking-widest text-[oklch(0.80_0.01_285)] hover:text-[oklch(0.87_0.22_130)] transition-all duration-200 text-left relative pl-4 group font-semibold"
              >
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0 h-1 bg-gradient-to-r from-[oklch(0.87_0.22_130)] to-transparent group-hover:w-3 transition-all duration-300" />
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}