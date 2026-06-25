import { useEffect, useState } from "react";
import { X, Check, Gauge, Zap, Cog, Users, Settings2, Wind } from "lucide-react";
import type { Vehicle } from "@/data/vehicles";

interface Props {
  vehicle: Vehicle | null;
  onClose: () => void;
  onRequest: (v: Vehicle) => void;
}

export default function VehicleDetailModal({ vehicle, onClose, onRequest }: Props) {
  const open = !!vehicle;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (open) {
      setMounted(true);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      const t = setTimeout(() => setMounted(false), 300);
      return () => clearTimeout(t);
    }
  }, [open]);

  if (!mounted && !open) return null;

  return (
    <div
      className={`fixed inset-0 z-[75] flex items-start sm:items-center justify-center p-2 sm:p-4 transition-opacity duration-300 ${
        open ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="absolute inset-0 bg-ink-900/90 backdrop-blur-md" onClick={onClose} />

      <div
        className={`relative bg-ink-900 border border-ink-700 rounded-3xl max-w-6xl w-full max-h-[95vh] overflow-y-auto transition-all duration-500 ${
          open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-ink-800/80 backdrop-blur text-bone p-2.5 rounded-full hover:rotate-90 hover:bg-gold hover:text-ink-900 transition-all duration-300"
          aria-label="Schliessen"
        >
          <X size={20} />
        </button>

        {vehicle && (
          <div className="grid grid-cols-1 lg:grid-cols-5">
            {/* Bild — auf Desktop sticky, sodass nur der Text scrollt */}
            <div className="lg:col-span-3 bg-black lg:sticky lg:top-0 lg:self-start lg:h-[95vh] flex items-center justify-center">
              <div className="relative w-full h-full flex items-center justify-center p-4 lg:p-8 aspect-[4/3] lg:aspect-auto">
                <img
                  src={`images/car-${vehicle.slug}.jpg`}
                  alt={vehicle.name}
                  className="w-full h-full object-contain"
                  onError={(e) => ((e.currentTarget.style.opacity = "0"))}
                />
                <span className="absolute top-4 left-4 border border-bone text-bone text-[10px] tracking-[0.25em] px-3 py-1 font-display font-semibold bg-ink-900/40 backdrop-blur-sm">
                  {vehicle.brand}
                </span>
              </div>
            </div>

            {/* Details */}
            <div className="lg:col-span-2 p-6 sm:p-8 lg:p-10 flex flex-col">
              <p className="text-gold text-[11px] uppercase tracking-[0.3em] mb-2 font-bold">Fahrzeug-Details</p>
              <h3 className="font-display font-extrabold text-bone text-3xl md:text-4xl lg:text-5xl leading-[0.9] mb-8">
                {vehicle.name}
              </h3>

              {/* Preisliste — zuerst */}
              <div className="mb-8">
                <p className="text-bone text-[11px] uppercase tracking-[0.25em] mb-3 font-bold">Preisliste</p>
                <div className="rounded-2xl border border-ink-700 overflow-hidden divide-y divide-ink-700">
                  {([
                    ["3 Stunden", vehicle.priceTiers.h3],
                    ["6 Stunden", vehicle.priceTiers.h6],
                    ["12 Stunden", vehicle.priceTiers.h12],
                    ["24 Stunden", vehicle.priceTiers.h24, true],
                    ["48 Stunden", vehicle.priceTiers.h48],
                  ] as [string, number, boolean?][]).map(([label, price, highlight]) => (
                    <div
                      key={label}
                      className={`flex items-center justify-between px-4 py-3.5 ${highlight ? "bg-gold/10" : ""}`}
                    >
                      <span className={`text-sm font-display tracking-wider font-semibold ${highlight ? "text-gold" : "text-bone"}`}>
                        {label}
                      </span>
                      <span className={`font-display text-xl font-extrabold ${highlight ? "text-gold" : "text-bone"}`}>
                        CHF {price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-bone text-[15px] leading-relaxed mb-8 font-medium">
                {vehicle.description}
              </p>

              {/* Highlights */}
              <div className="mb-8">
                <p className="text-bone text-[11px] uppercase tracking-[0.25em] mb-3 font-bold">Highlights</p>
                <ul className="grid grid-cols-1 gap-2.5">
                  {vehicle.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-[15px] text-bone font-medium">
                      <Check className="w-4 h-4 text-gold mt-1 shrink-0" strokeWidth={2.8} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech-Specs Grid */}
              <div className="grid grid-cols-2 gap-4 border-y border-ink-700 py-6 mb-8">
                <Spec icon={<Zap size={14} />} label="Leistung" value={vehicle.power} />
                <Spec icon={<Gauge size={14} />} label="0–100 km/h" value={vehicle.zeroToHundred} />
                <Spec icon={<Wind size={14} />} label="Top-Speed" value={vehicle.topSpeed} />
                <Spec icon={<Cog size={14} />} label="Antrieb" value={vehicle.drive} />
                <Spec icon={<Settings2 size={14} />} label="Getriebe" value={vehicle.transmission} />
                <Spec icon={<Users size={14} />} label="Sitzplätze" value={vehicle.seats} />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                <button
                  onClick={() => {
                    onClose();
                    setTimeout(() => onRequest(vehicle), 320);
                  }}
                  className="flex-1 bg-gold hover:bg-gold-400 text-ink-900 px-8 py-4 rounded-2xl font-display tracking-widest text-sm font-bold transition-colors"
                >
                  Jetzt anfragen
                </button>
                <button
                  onClick={onClose}
                  className="border border-bone text-bone hover:bg-bone hover:text-ink-900 px-8 py-4 rounded-2xl font-display tracking-widest text-sm font-bold transition-colors"
                >
                  Schliessen
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Spec({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="flex items-center gap-1.5 text-bone text-[11px] uppercase tracking-widest font-bold">
        <span className="text-gold">{icon}</span>
        {label}
      </span>
      <span className="font-display text-bone text-lg font-bold">{value}</span>
    </div>
  );
}
