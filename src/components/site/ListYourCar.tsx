import { Megaphone, Calendar, FileBarChart, FileSignature } from "lucide-react";
import { Link } from "react-router-dom";
import sectionBg from "@/assets/section-bg.jpg";

const steps = [
  { icon: Megaphone, title: "Marketing", text: "Wir präsentieren dein Fahrzeug professionell — Fotos, Texte, gezieltes Marketing." },
  { icon: Calendar, title: "Vermietung", text: "Wir übernehmen den gesamten Vermietungsprozess. Du musst dich um nichts kümmern." },
  { icon: FileBarChart, title: "Abrechnung", text: "Transparente Übersichten zu Einnahmen und Ausgaben." },
  { icon: FileSignature, title: "Vertrag", text: "Rechtssichere Verträge, alle Formalitäten erledigt." },
];

export default function ListYourCar() {
  return (
    <section id="auto-anmelden" className="relative bg-ink-900 text-bone py-28 lg:py-40 overflow-hidden" style={{ clipPath: "inset(0)" }}>
      <div className="fixed inset-0 bg-center bg-cover pointer-events-none -z-10" style={{ backgroundImage: `url(${sectionBg})` }} />
      <div className="absolute inset-0 bg-ink-900/30 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to bottom, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.05) 30%, rgba(10,10,10,0.05) 70%, rgba(10,10,10,0.85) 100%)" }} />
      <div className="relative max-w-[1200px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="reveal">
          <p className="text-gold uppercase tracking-[0.4em] text-[10px] mb-6 font-sans font-bold">Car Sharing</p>
          <h2 className="font-serif font-medium text-5xl md:text-7xl text-bone leading-tight mb-8">
            Dein Auto.<br /><span className="italic text-gold">Verdient mit.</span>
          </h2>
          <div className="w-12 h-px bg-gold mb-8" />
          <p className="font-sans font-normal text-bone-200/80 text-base leading-relaxed max-w-md mb-10">
            Vermiete dein Premium-Fahrzeug über uns — versichert, geprüft, diskret abgewickelt. Wir kümmern uns um Marketing, Buchungen und Vertrag.
          </p>
          <Link
            to="/#kontakt-vermieten"
            className="inline-flex items-center justify-center min-w-[220px] px-10 py-4 rounded-full border border-gold/70 text-gold uppercase tracking-[0.32em] text-xs font-sans font-bold hover:bg-gold hover:text-ink-900 transition-all duration-500"
          >
            Auto anmelden
          </Link>
        </div>

        <ol className="reveal space-y-6">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.title} className="group flex gap-6 items-start rounded-2xl border border-gold/10 hover:border-gold/30 bg-ink-800/30 hover:bg-ink-800/50 px-5 py-5 transition-all duration-500">
                <span className="font-serif text-gold text-2xl font-normal shrink-0 w-10">0{i + 1}</span>
                <Icon size={20} className="text-gold mt-1 shrink-0" strokeWidth={1.2} />
                <div className="flex-1 min-w-0">
                  <p className="font-serif font-medium text-xl text-bone mb-2 leading-tight">{s.title}</p>
                  <p className="font-sans font-normal text-bone-200/70 text-sm leading-relaxed">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
