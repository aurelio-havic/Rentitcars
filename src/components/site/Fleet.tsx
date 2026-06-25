import { Info } from "lucide-react";
import { VEHICLES, type Vehicle } from "@/data/vehicles";

interface Props {
  onRequest: (v: Vehicle) => void;
  onDetails: (v: Vehicle) => void;
}

export default function Fleet({ onRequest, onDetails }: Props) {
  return (
    <section id="Fahrzeuge" className="bg-ink-900 text-bone py-28 lg:py-40">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-20 reveal">
          <p className="text-gold uppercase tracking-[0.4em] text-[10px] mb-6 font-sans font-normal">
            Die Flotte
          </p>
          <h2 className="font-serif font-medium text-5xl md:text-7xl text-bone leading-tight">
            Fahrzeuge
          </h2>
          <div className="w-12 h-px bg-gold mx-auto mt-8" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
          {VEHICLES.map((v) => (
            <article
              key={v.slug}
              onClick={() => onDetails(v)}
              className="group relative cursor-pointer overflow-hidden rounded-3xl bg-ink-800/40 border border-gold/10 hover:border-gold/40 transition-all duration-700 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(201,168,76,0.35)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-ink-800">
                <img
                  src={`images/car-${v.slug}.jpg`}
                  alt={v.name}
                  className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                  onError={(e) => ((e.currentTarget.style.opacity = "0"))}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/30 to-transparent pointer-events-none" />

                {/* Preis-Reveal Overlay (nur Desktop hover) */}
                <div className="hidden md:flex absolute inset-0 bg-ink-900/90 backdrop-blur-sm flex-col items-center justify-center px-6 opacity-0 translate-y-4 pointer-events-none transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto">
                  <p className="text-gold uppercase tracking-[0.35em] text-[10px] mb-6 font-sans">Preise</p>
                  <div className="w-full max-w-[240px] space-y-3 text-center">
                    <PriceRow label="3 Stunden" value={`CHF ${v.priceTiers.h3}`} />
                    <PriceRow label="12 Stunden" value={`CHF ${v.priceTiers.h12}`} />
                    <PriceRow label="24 Stunden" value={`CHF ${v.priceTiers.h24}`} />
                  </div>
                  <div className="flex gap-3 mt-8">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDetails(v);
                      }}
                      className="px-6 py-3 rounded-full border border-gold/60 text-gold uppercase tracking-[0.3em] text-[10px] font-sans hover:bg-gold/10 transition-colors"
                    >
                      Details
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRequest(v);
                      }}
                      className="px-6 py-3 rounded-full bg-gold text-ink-900 uppercase tracking-[0.3em] text-[10px] font-sans font-bold hover:bg-gold-400 transition-colors"
                    >
                      Anfragen
                    </button>
                  </div>
                </div>

                {/* Mobile Info Hinweis */}
                <div className="md:hidden absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-ink-900/70 backdrop-blur px-3 py-1.5 border border-gold/30">
                  <Info size={12} className="text-gold" strokeWidth={1.5} />
                  <span className="text-gold text-[9px] uppercase tracking-[0.25em] font-sans">Details</span>
                </div>
              </div>

              <div className="px-6 py-7 text-center">
                <p className="text-gold/80 uppercase tracking-[0.3em] text-[10px] font-sans font-bold mb-2">
                  {v.brand}
                </p>
                <h3 className="font-serif font-medium text-2xl text-bone leading-tight mb-5">
                  {v.name}
                </h3>
                <div className="flex items-center justify-center gap-4">
                  <span className="h-px w-8 bg-gold/40" />
                  <div className="flex flex-col items-center">
                    <span className="font-serif text-gold text-2xl leading-none tracking-wide">
                      CHF {v.priceTiers.h24}
                    </span>
                    <span className="font-sans text-bone-200/60 text-[9px] uppercase tracking-[0.35em] mt-1.5">
                      pro Tag
                    </span>
                  </div>
                  <span className="h-px w-8 bg-gold/40" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PriceRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-gold/15 pb-2">
      <span className="font-sans text-bone-200/70 text-[11px] uppercase tracking-[0.25em]">{label}</span>
      <span className="font-serif text-gold text-xl">{value}</span>
    </div>
  );
}
