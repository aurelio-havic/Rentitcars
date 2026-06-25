import { Stamp, Gift, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function LoyaltyAndGift() {
  return (
    <>
      {/* ============== STEMPELKARTE ============== */}
      <section id="stempelkarte" className="relative bg-ink-900 text-bone py-28 lg:py-40 overflow-hidden">
        <div className="relative max-w-[1100px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="reveal text-center lg:text-left">
            <p className="text-gold uppercase tracking-[0.4em] text-[10px] mb-6 font-sans font-bold">Treueprogramm</p>
            <h2 className="font-serif font-medium text-5xl md:text-7xl text-bone leading-tight mb-8">
              5× fahren.<br /><span className="italic text-gold">1× geschenkt.</span>
            </h2>
            <div className="w-12 h-px bg-gold mb-8 mx-auto lg:mx-0" />
            <p className="font-sans font-normal text-bone-200/80 text-base leading-relaxed max-w-md mx-auto lg:mx-0">
              Jede Miete ein Stempel. Die sechste Fahrt geht aufs Haus.
            </p>
          </div>

          <div className="reveal">
            <div className="relative bg-gradient-to-br from-ink-800/60 to-ink-900/40 border border-gold/30 rounded-3xl p-10 lg:p-12 shadow-[0_30px_60px_-30px_rgba(201,168,76,0.25)]">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <p className="text-gold text-[10px] tracking-[0.4em] uppercase font-sans font-bold">Rent It</p>
                  <p className="font-serif font-medium text-2xl mt-2 text-bone">Stempelkarte</p>
                </div>
                <Stamp className="w-5 h-5 text-gold" strokeWidth={1.2} />
              </div>

              <div className="grid grid-cols-5 gap-3 mb-8">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className={`aspect-square rounded-2xl border flex items-center justify-center transition-colors ${
                      i < 2 ? "border-gold bg-gold/10" : "border-gold/20"
                    }`}
                  >
                    {i < 2 ? (
                      <Stamp className="w-5 h-5 text-gold" strokeWidth={1.2} />
                    ) : (
                      <span className="text-bone-200/30 font-serif text-base">{i + 1}</span>
                    )}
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
      </section>

      {/* ============== GESCHENKKARTE ============== */}
      <section id="geschenkkarte" className="relative bg-ink-900 text-bone py-28 lg:py-40 overflow-hidden">
        <div className="relative max-w-[1100px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="reveal lg:order-1 order-2">
            <div className="relative bg-gradient-to-br from-ink-800/60 to-ink-900/40 border border-gold/30 rounded-3xl p-10 lg:p-12 shadow-[0_30px_60px_-30px_rgba(201,168,76,0.25)]">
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

          <div className="reveal lg:order-2 order-1 text-center lg:text-left">
            <p className="text-gold uppercase tracking-[0.4em] text-[10px] mb-6 font-sans font-bold">Verschenken</p>
            <h2 className="font-serif font-medium text-5xl md:text-7xl text-bone leading-tight mb-8">
              Verschenk ein<br /><span className="italic text-gold">Erlebnis</span>.
            </h2>
            <div className="w-12 h-px bg-gold mb-8 mx-auto lg:mx-0" />
            <p className="font-sans font-normal text-bone-200/80 text-base leading-relaxed max-w-md mx-auto lg:mx-0 mb-10">
              Beliebiger CHF-Betrag, einlösbar für jedes Fahrzeug. 12 Monate gültig, direkt zu dir nach Hause geliefert.
            </p>

            <Link
              to="/#kontakt-geschenkkarte"
              className="inline-flex items-center justify-center gap-3 min-w-[240px] px-10 py-4 rounded-full border border-gold/70 text-gold uppercase tracking-[0.32em] text-xs font-sans font-bold hover:bg-gold hover:text-ink-900 transition-all duration-500"
            >
              <Gift size={16} strokeWidth={1.2} /> Bestellen
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
