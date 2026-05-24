/* ============================================================
   Home Page - Abriendo Melones
   Design: Neo-Tattoo Underground
   Full one-page layout with all sections
   ============================================================ */

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Tagline from "@/components/Tagline";
import About from "@/components/About";
import Episodes from "@/components/Episodes";
import Team from "@/components/Team";
import Platforms from "@/components/Platforms";
import Sponsors from "@/components/Sponsors";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "oklch(0.10 0.005 285)" }}>
      <Navbar />
      <Hero />
      <Tagline />
      <About />
      <Episodes />
      <Team />
      <Platforms />
      <Sponsors />
      <Contact />
      <Footer />
    </div>
  );
}
