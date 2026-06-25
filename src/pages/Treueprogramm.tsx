import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Stamp, Gift, Sparkles, Calendar, CreditCard, Truck, Heart, Repeat } from "lucide-react";
import Navigation from "@/components/site/Navigation";
import Footer from "@/components/site/Footer";
import { useReveal } from "@/hooks/useReveal";
import sectionBg from "@/assets/section-bg.jpg";

const STAMP_POINTS = [
  { icon: Stamp, title: "1 Miete = 1 Stempel", text: "Jede abgeschlossene Miete bringt dir automatisch einen Stempel auf deiner digitalen Karte. Ohne App, ohne Aufwand — wir tracken alles für dich." },
  { icon: Repeat, title: "5 Stempel = 1 Gratis-Tag", text: "Nach fünf Mieten schenken wir dir einen kompletten Miettag auf das Fahrzeug deiner Wahl. Auch Premium-Modelle inklusive." },
  { icon: Calendar, title: "Keine Frist", text: "Deine Stempel verfallen nie. Sammle in deinem Tempo — egal ob du fünfmal im Monat oder zweimal im Jahr fährst." },
  { icon: Heart, title: "Übertragbar in der Familie", text: "Du kannst deine Stempelkarte mit Partner oder Familie teilen. Gemeinsam sammeln, gemeinsam profitieren." },
];

const GIFT_POINTS = [
  { icon: CreditCard, title: "Frei wählbarer Betrag", text: "Ab CHF 100 — du bestimmst den Wert. Egal ob ein Erlebnistag oder ein ganzes Wochenende, der Beschenkte wählt das passende Fahrzeug selbst." },
  { icon: Truck, title: "Persönliche Zustellung", text: "Hochwertig verpackt, mit persönlicher Botschaft. Auf Wunsch direkt zu dir oder als E-Card per Mail — Express-Lieferung in der Schweiz innert 48 Stunden." },
  { icon: Calendar, title: "12 Monate gültig", text: "Genug Zeit für die perfekte Gelegenheit. Geburtstag, Jubiläum, Bonus — der Beschenkte löst ein, wann es passt." },
  { icon: Sparkles, title: "Einlösbar auf der ganzen Flotte", text: "Vom sportlichen AMG bis zum eleganten Cabrio — die Geschenkkarte gilt für jedes Fahrzeug in unserem Bestand." },
];

const Treueprogramm = () => {
  const ref = useReveal<HTMLDivElement>();
  const location = useLocation();

  useEffect(() => {
    const hash = location.hash?.replace("#", "");
    if (hash) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <div ref={ref} className="bg-ink-900 min-h-screen">
      <Navigation />

      <main>
        {/* Hero */}
        <section
          className="relative overflow-hidden min-h-[70vh] flex items-center pt-32 pb-20"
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

          <div className="relative max-w-[1100px] mx-auto px-6 lg:px-12 text-center reveal w-full">
            <p className="text-gold uppercase tracking-[0.4em] text-[10px] mb-6 font-sans font-bold">
              Treue & Geschenke
            </p>
            <h1 className="font-serif font-medium text-5xl md:text-7xl lg:text-8xl text-bone leading-[1.02]">
              Belohnt. <span className="italic text-gold">Verschenkt.</span>
            </h1>
            <div className="w-12 h-px bg-gold mx-auto mt-10 mb-8" />
            <p className="font-sans text-bone-200/85 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              Zwei Wege, mehr aus Rent It zu machen: sammle Stempel und fahre gratis — oder verschenke ein unvergessliches Erlebnis.
            </p>
          </div>
        </section>

        {/* Stempelkarte */}
        <section id="stempelkarte" className="relative bg-ink-900 py-20 lg:py-28 overflow-hidden">
          <div className="relative max-w-[1200px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
              <div className="reveal">
                <p className="font-serif font-bold uppercase text-3xl md:text-4xl text-gold tracking-wide mb-6">Stempelkarte</p>
                <h2 className="font-serif font-medium text-4xl md:text-6xl text-bone leading-tight mb-8">
                  5× fahren.<br /><span className="italic text-gold">1× geschenkt.</span>
                </h2>
                <div className="w-12 h-px bg-gold mb-8" />
                <p className="font-sans text-bone-200/80 text-base leading-relaxed max-w-md">
                  Unsere Stempelkarte ist unser Dankeschön. Jede Miete bringt dich näher zu einem kompletten Gratis-Miettag — auf jedem Fahrzeug deiner Wahl.
                </p>
              </div>

              <div className="reveal">
                <div className="relative bg-gradient-to-br from-ink-800/60 to-ink-900/40 border border-gold/30 rounded-3xl p-10 lg:p-12 shadow-[0_30px_60px_-30px_rgba(229,183,59,0.3)]">
                  <div className="flex justify-between items-start mb-10">
                    <div>
                      <p className="text-gold text-[10px] tracking-[0.4em] uppercase font-sans font-bold">Rent It</p>
                      <p className="font-serif font-medium text-2xl mt-2 text-bone">Stempelkarte</p>
                    </div>
                    <Stamp className="w-5 h-5 text-gold" strokeWidth={1.2} />
                  </div>
                  <div className="grid grid-cols-5 gap-3 mb-8">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className={`aspect-square rounded-2xl border flex items-center justify-center ${i < 2 ? "border-gold bg-gold/10" : "border-gold/20"}`}>
                        {i < 2 ? <Stamp className="w-5 h-5 text-gold" strokeWidth={1.2} /> : <span className="text-bone-200/30 font-serif text-base">{i + 1}</span>}
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between border-t border-gold/15 pt-5">
                    <span className="text-bone-200/60 text-[10px] tracking-[0.3em] uppercase font-sans">2 von 5</span>
                    <span className="text-gold font-sans text-[10px] tracking-[0.3em] uppercase">+1 Gratis</span>
                  </div>
                </div>
              </div>
            </div>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 reveal">
              {STAMP_POINTS.map((p) => {
                const Icon = p.icon;
                return (
                  <li key={p.title} className="border border-gold/15 hover:border-gold/40 bg-ink-800/30 rounded-2xl p-7 transition-colors">
                    <Icon size={20} className="text-gold mb-4" strokeWidth={1.2} />
                    <h3 className="font-serif font-medium text-xl text-bone mb-2">{p.title}</h3>
                    <p className="font-sans text-bone-200/70 text-sm leading-relaxed">{p.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Geschenkkarte */}
        <section id="geschenkkarte" className="relative bg-ink-900 py-20 lg:py-28 overflow-hidden">
          <div className="relative max-w-[1200px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
              <div className="reveal lg:order-1 order-2">
                <div className="relative bg-gradient-to-br from-ink-800/60 to-ink-900/40 border border-gold/30 rounded-3xl p-10 lg:p-12 shadow-[0_30px_60px_-30px_rgba(229,183,59,0.3)]">
                  <div className="flex justify-between items-start mb-12">
                    <div>
                      <p className="text-gold text-[10px] tracking-[0.4em] uppercase font-sans font-bold">Rent It</p>
                      <p className="font-serif font-medium text-2xl mt-2 text-bone">Gift Card</p>
                    </div>
                    <Sparkles className="w-5 h-5 text-gold" strokeWidth={1.2} />
                  </div>
                  <p className="text-bone-200/60 text-[10px] tracking-[0.3em] uppercase font-sans mb-3">Wert</p>
                  <p className="font-serif font-medium text-5xl text-gold mb-12">CHF —</p>
                  <div className="flex items-center justify-between border-t border-gold/15 pt-5">
                    <span className="text-bone-200/60 text-[10px] tracking-[0.3em] uppercase font-sans">12 Monate gültig</span>
                    <span className="text-bone-200/60 font-sans text-[10px] tracking-[0.3em]">— / —— / ——</span>
                  </div>
                </div>
              </div>

              <div className="reveal lg:order-2 order-1">
                <p className="font-serif font-bold uppercase text-3xl md:text-4xl text-gold tracking-wide mb-6">Geschenkkarte</p>
                <h2 className="font-serif font-medium text-4xl md:text-6xl text-bone leading-tight mb-8">
                  Verschenk ein<br /><span className="italic text-gold">Erlebnis</span>.
                </h2>
                <div className="w-12 h-px bg-gold mb-8" />
                <p className="font-sans text-bone-200/80 text-base leading-relaxed max-w-md mb-10">
                  Mehr als ein Gutschein. Eine Geschenkkarte von Rent It ist ein Versprechen auf Adrenalin, Eleganz und Erinnerungen, die bleiben.
                </p>
                <Link
                  to="/#kontakt-geschenkkarte"
                  className="inline-flex items-center justify-center gap-3 min-w-[240px] px-10 py-4 rounded-full bg-gold text-ink-900 uppercase tracking-[0.32em] text-xs font-sans font-bold hover:bg-gold-400 transition-all duration-500"
                >
                  <Gift size={16} strokeWidth={1.8} /> Bestellen
                </Link>
              </div>
            </div>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 reveal">
              {GIFT_POINTS.map((p) => {
                const Icon = p.icon;
                return (
                  <li key={p.title} className="border border-gold/15 hover:border-gold/40 bg-ink-800/30 rounded-2xl p-7 transition-colors">
                    <Icon size={20} className="text-gold mb-4" strokeWidth={1.2} />
                    <h3 className="font-serif font-medium text-xl text-bone mb-2">{p.title}</h3>
                    <p className="font-sans text-bone-200/70 text-sm leading-relaxed">{p.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Treueprogramm;
