import { Phone, MapPin, Clock } from "lucide-react";
import sectionBg from "@/assets/section-bg.jpg";

export default function Location() {
  return (
    <section
      className="relative bg-ink-900 text-bone py-28 lg:py-40 overflow-hidden"
      style={{ clipPath: "inset(0)" }}
    >
      <div
        className="fixed inset-0 bg-center bg-cover pointer-events-none -z-10"
        style={{ backgroundImage: `url(${sectionBg})` }}
      />
      <div className="absolute inset-0 bg-ink-900/30 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to bottom, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.05) 30%, rgba(10,10,10,0.05) 70%, rgba(10,10,10,0.85) 100%)" }} />

      <div className="relative max-w-[1200px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="reveal">
          <div className="relative aspect-[4/5] lg:aspect-square overflow-hidden border border-gold/20 group">
            <img
              src="images/showroom.jpg"
              alt="Showroom"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              onError={(e) => ((e.currentTarget.style.opacity = "0"))}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6">
              <p className="text-gold text-[10px] tracking-[0.4em] uppercase font-sans font-normal">Showroom</p>
              <p className="font-serif font-medium text-2xl text-bone mt-2">Rent It</p>
            </div>
          </div>
        </div>

        <div className="reveal">
          <p className="text-gold uppercase tracking-[0.4em] text-[10px] mb-6 font-sans font-normal">Standort</p>
          <h2 className="font-serif font-medium text-5xl md:text-7xl text-bone leading-tight mb-8">
            Komm <span className="italic text-gold">vorbei</span>.
          </h2>
          <div className="w-12 h-px bg-gold mb-10" />

          <ul className="space-y-8 mb-10">
            <Item icon={MapPin} label="Adresse" value={<>[Strasse, Nr.]<br />[PLZ Ort]</>} />
            <Item
              icon={Phone}
              label="Telefon"
              value={
                <a href="tel:+41775359681" className="text-gold hover:text-gold-400 transition-colors">
                  077 535 96 81
                </a>
              }
            />
            <Item icon={Clock} label="Öffnungszeiten" value={<>Mo–Fr: 09:00 – 19:00<br />Sa: 10:00 – 17:00<br />So: nach Vereinbarung</>} />
          </ul>

          <div className="aspect-video border border-gold/20">
            <iframe
              title="Standort"
              src="https://www.openstreetmap.org/export/embed.html?bbox=8.4180%2C47.3835%2C8.4380%2C47.3935&layer=mapnik"
              className="w-full h-full grayscale contrast-125"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Item({ icon: Icon, label, value }: { icon: typeof MapPin; label: string; value: React.ReactNode }) {
  return (
    <li className="flex items-start gap-5 border-b border-gold/15 pb-6">
      <Icon className="w-5 h-5 mt-1 text-gold shrink-0" strokeWidth={1.2} />
      <div>
        <p className="font-sans font-normal text-[10px] uppercase tracking-[0.3em] text-bone-200/60 mb-2">{label}</p>
        <p className="font-serif font-medium text-xl text-bone leading-snug">{value}</p>
      </div>
    </li>
  );
}
