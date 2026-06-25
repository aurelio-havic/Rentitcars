import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section id="kontakt" className="bg-ink-900 text-bone py-28 lg:py-40">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
        <div className="reveal">
          <p className="text-gold uppercase tracking-[0.4em] text-[10px] mb-6 font-sans font-normal">Anfrage</p>
          <h2 className="font-serif font-medium text-5xl md:text-7xl text-bone leading-tight mb-8">
            Sag uns, was du<br /><span className="italic text-gold">fahren willst</span>.
          </h2>
          <div className="w-12 h-px bg-gold mb-8" />
          <p className="font-sans font-normal text-bone-200/80 text-base leading-relaxed max-w-md mb-12">
            Schick uns deine Anfrage — oder ruf direkt an. Wir melden uns innert 24 Stunden mit Verfügbarkeit und Angebot.
          </p>

          <a href="tel:+41775359681" className="inline-block group">
            <span className="block font-sans font-normal text-bone-200/60 text-[10px] uppercase tracking-[0.3em] mb-3">
              Direkt anrufen
            </span>
            <span className="font-serif font-medium text-4xl md:text-5xl text-gold group-hover:text-gold-400 transition-colors">
              077 535 96 81
            </span>
          </a>
        </div>

        <div className="reveal">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
