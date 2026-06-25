import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ClipboardCheck,
  Camera,
  Megaphone,
  ShieldCheck,
  UserCheck,
  KeyRound,
  FileBarChart,
} from "lucide-react";
import Navigation from "@/components/site/Navigation";
import Footer from "@/components/site/Footer";
import { useReveal } from "@/hooks/useReveal";
import sectionBg from "@/assets/section-bg.jpg";

const POINTS = [
  {
    icon: ClipboardCheck,
    title: "Kostenlose Bewertung",
    text: "Wir prüfen dein Fahrzeug, analysieren Marktpotenzial und realistischen Mietpreis — transparent und unverbindlich.",
  },
  {
    icon: Camera,
    title: "Professionelles Shooting",
    text: "Premium-Fotografie im Studio oder Outdoor. Hochwertige Bilder sind der wichtigste Hebel für hohe Buchungsraten.",
  },
  {
    icon: Megaphone,
    title: "Marketing & Listing",
    text: "Wir präsentieren dein Fahrzeug auf Website, Social Media und gezielten Kampagnen — sichtbar für die richtige Zielgruppe.",
  },
  {
    icon: UserCheck,
    title: "Strenges Mieter-Screening",
    text: "Identitätsprüfung, Führerschein-Check und Bonitätskontrolle. Wir vermieten nur an seriöse, erfahrene Fahrer.",
  },
  {
    icon: ShieldCheck,
    title: "Vollkasko & Schutz",
    text: "Premium-Vollkaskoversicherung, 24/7-Pannenhilfe, Schutz bei Diebstahl und Vandalismus — du bist umfassend abgesichert.",
  },
  {
    icon: KeyRound,
    title: "Übergabe & Pflege",
    text: "Komplette Übergabe inklusive Zustandsprotokoll, professionelle Reinigung nach jeder Miete — kein Aufwand für dich.",
  },
  {
    icon: FileBarChart,
    title: "Transparente Abrechnung",
    text: "Monatliche Übersicht über Buchungen, Einnahmen und Auszahlungen. Alles digital, keine versteckten Gebühren.",
  },
];

const CarSharing = () => {
  const ref = useReveal<HTMLDivElement>();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div ref={ref} className="bg-ink-900 min-h-screen">
      <Navigation />

      <main>
        {/* Hero with fixed parallax background */}
        <section
          className="relative overflow-hidden min-h-[80vh] flex items-center pt-32 pb-20"
          style={{ clipPath: "inset(0)" }}
        >
          <div
            className="fixed inset-0 bg-center bg-cover pointer-events-none -z-10"
            style={{ backgroundImage: `url(${sectionBg})` }}
          />
          <div className="absolute inset-0 bg-ink-900/30 pointer-events-none" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to bottom, rgba(10,10,10,1) 0%, rgba(10,10,10,0.55) 15%, rgba(10,10,10,0.1) 40%, rgba(10,10,10,0.1) 60%, rgba(10,10,10,0.7) 88%, rgba(10,10,10,1) 100%)",
            }}
          />

          <div className="relative max-w-[1100px] mx-auto px-6 lg:px-12 text-center reveal w-full">
            <p className="text-gold uppercase tracking-[0.4em] text-[10px] mb-6 font-sans font-bold">
              Car Sharing
            </p>
            <h1 className="font-serif font-medium text-5xl md:text-7xl lg:text-8xl text-bone leading-[1.02]">
              Dein Auto. <span className="italic text-gold">Verdient mit.</span>
            </h1>
            <div className="w-12 h-px bg-gold mx-auto mt-10 mb-8" />
            <p className="font-sans text-bone-200/85 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              Vermiete dein Premium-Fahrzeug über uns — versichert, geprüft, diskret abgewickelt.
              Wir kümmern uns um alles, damit dein Auto für dich arbeitet, statt nur in der Garage zu stehen.
            </p>
          </div>
        </section>

        {/* 7 Punkte */}
        <section className="relative bg-ink-900 py-24 lg:py-32 overflow-hidden">
          <div
            className="absolute inset-0 bg-center bg-cover opacity-10 pointer-events-none"
            style={{ backgroundImage: `url(${sectionBg})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-900/90 to-ink-900 pointer-events-none" />

          <div className="relative max-w-[1200px] mx-auto px-6 lg:px-12">
            <div className="text-center mb-20 reveal">
              <p className="text-gold uppercase tracking-[0.4em] text-[10px] mb-6 font-sans font-bold">
                So machen wir das
              </p>
              <h2 className="font-serif font-medium text-4xl md:text-6xl text-bone leading-tight">
                Sieben Schritte, <span className="italic text-gold">null Aufwand</span>.
              </h2>
              <div className="w-12 h-px bg-gold mx-auto mt-8" />
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 reveal">
              {POINTS.map((p, i) => {
                const Icon = p.icon;
                return (
                  <li
                    key={p.title}
                    className="group relative border border-gold/15 hover:border-gold/50 bg-gradient-to-br from-ink-800/50 to-ink-900/30 hover:from-ink-800/70 hover:to-ink-900/50 rounded-2xl p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(212,175,55,0.25)]"
                  >
                    <div className="flex items-baseline justify-between mb-6">
                      <span className="font-serif text-gold text-3xl">
                        {(i + 1).toString().padStart(2, "0")}
                      </span>
                      <Icon size={22} className="text-gold" strokeWidth={1.2} />
                    </div>
                    <h3 className="font-serif font-medium text-2xl text-bone mb-3 leading-tight">
                      {p.title}
                    </h3>
                    <p className="font-sans text-bone-200/70 text-sm leading-relaxed">
                      {p.text}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* CTA */}
        <section
          className="relative bg-ink-900 py-24 lg:py-32 overflow-hidden"
          style={{ clipPath: "inset(0)" }}
        >
          <div
            className="fixed inset-0 bg-center bg-cover pointer-events-none -z-10"
            style={{ backgroundImage: `url(${sectionBg})` }}
          />
          <div className="absolute inset-0 bg-ink-900/30 pointer-events-none" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to bottom, rgba(10,10,10,1) 0%, rgba(10,10,10,0.6) 15%, rgba(10,10,10,0.1) 40%, rgba(10,10,10,0.1) 60%, rgba(10,10,10,0.7) 88%, rgba(10,10,10,1) 100%)",
            }}
          />
          <div className="relative max-w-[900px] mx-auto px-6 lg:px-12 text-center reveal">
            <h2 className="font-serif font-medium text-4xl md:text-6xl text-bone leading-tight mb-8">
              Bereit, dein Auto <span className="italic text-gold">arbeiten zu lassen</span>?
            </h2>
            <p className="font-sans text-bone-200/80 text-base leading-relaxed max-w-xl mx-auto mb-10">
              Unverbindliches Erstgespräch, kostenlose Fahrzeugbewertung — wir melden uns innert 24 Stunden.
            </p>
            <Link
              to="/#kontakt-vermieten"
              className="inline-flex items-center justify-center min-w-[240px] px-10 py-4 rounded-full bg-gold text-ink-900 uppercase tracking-[0.32em] text-xs font-sans font-bold hover:bg-gold-400 transition-all duration-500 shadow-[0_15px_40px_-12px_rgba(212,175,55,0.5)]"
            >
              Auto anmelden
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CarSharing;
