import { useEffect } from "react";
import heroBg from "@/assets/hero-bg.jpg";
import logo from "@/assets/logo.webp";

export default function Hero() {
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden bg-ink-900">
      {/* Bild — auf Desktop rechte Hälfte, auf Mobile vollflächig */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Lamborghini Urus"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: "center" }}
        />
      </div>

      {/* Weicher horizontaler Übergang von schwarz (links) ins Bild (rechts) — auch Mobile */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, rgba(10,10,10,1) 0%, rgba(10,10,10,0.98) 25%, rgba(10,10,10,0.85) 40%, rgba(10,10,10,0.55) 55%, rgba(10,10,10,0.2) 75%, rgba(10,10,10,0) 95%)",
        }}
      />

      {/* Top/Bottom Fade für sanften Sektionsübergang */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(10,10,10,0.6) 0%, rgba(10,10,10,0) 22%, rgba(10,10,10,0) 72%, rgba(10,10,10,0.98) 100%)",
        }}
      />

      {/* Inhalt — zentriert */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <div className="flex flex-col items-center">
          <img
            src={logo}
            alt="RENT IT — Dein Traum"
            className="w-[min(70vw,460px)] h-auto mb-10 md:mb-12 animate-fade-in-slow drop-shadow-[0_8px_40px_rgba(0,0,0,0.6)]"
          />

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center animate-fade-in-slow" style={{ animationDelay: "0.4s" }}>
            <a
              href="tel:+41775359681"
              className="group inline-flex items-center justify-center min-w-[200px] px-10 py-4 rounded-full border-2 border-gold/80 text-gold uppercase tracking-[0.32em] text-xs font-sans font-extrabold hover:bg-gold hover:text-ink-900 transition-all duration-500"
            >
              Anrufen
            </a>
            <a
              href="#Fahrzeuge"
              className="group inline-flex items-center justify-center min-w-[200px] px-10 py-4 rounded-full bg-gold text-ink-900 uppercase tracking-[0.32em] text-xs font-sans font-extrabold hover:bg-gold-400 transition-all duration-500"
            >
              Buchen
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-fade-in-slow" style={{ animationDelay: "1.2s" }}>
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-gold/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}
