import { Shield, Clock, Calendar, MapPin, MessageCircle, Zap, Award, Key } from "lucide-react";

const ITEMS = [
  { icon: Shield,        title: "Vollkasko inklusive",     text: "Sorglos fahren — Versicherungsschutz im Tarif enthalten." },
  { icon: Clock,         title: "Flexible Mietdauer",       text: "Ab 3 Stunden bis mehrere Wochen." },
  { icon: Calendar,      title: "Wochentagstarife",         text: "Mo–Do günstiger fahren." },
  { icon: MapPin,        title: "Zentraler Standort",       text: "Schnell erreichbar, einfach abholen." },
  { icon: MessageCircle, title: "Persönliche Beratung",     text: "Kein Callcenter. Du sprichst direkt mit uns." },
  { icon: Zap,           title: "Sofortige Verfügbarkeit",  text: "Spontan? Wir machen es möglich." },
  { icon: Award,         title: "Premium-Pflege",           text: "Top gepflegt, geprüft, vollgetankt." },
  { icon: Key,           title: "Unkomplizierte Übergabe",  text: "Schlüssel, Briefing, los." },
];

export default function WhyUs() {
  return (
    <section className="bg-ink-900 text-bone py-28 lg:py-40">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 reveal">
          <p className="text-gold uppercase tracking-[0.4em] text-[10px] mb-6 font-sans font-normal">
            Warum Rent It
          </p>
          <h2 className="font-serif font-medium text-5xl md:text-7xl text-bone leading-tight">
            Wir liefern <span className="italic text-gold">Power</span>.<br />
            Du fährst Premium.
          </h2>
          <div className="w-12 h-px bg-gold mx-auto mt-8" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-gold/10">
          {ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group bg-ink-900 p-7 lg:p-9 flex flex-col gap-4 hover:bg-ink-800/60 transition-colors duration-500 reveal"
              >
                <Icon className="w-6 h-6 text-gold" strokeWidth={1.2} />
                <h3 className="font-serif font-medium text-xl text-bone leading-tight">{item.title}</h3>
                <p className="font-sans font-normal text-bone-200/70 text-xs lg:text-sm leading-relaxed">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
