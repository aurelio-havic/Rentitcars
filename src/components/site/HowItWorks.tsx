import sectionBg from "@/assets/section-bg.jpg";

const STEPS = [
  { n: "01", title: "Wählen", text: "Stöbere durch die Flotte und finde das Fahrzeug, das zu deinem Moment passt." },
  { n: "02", title: "Anfragen", text: "Sende dein Wunschdatum — oder ruf uns direkt an. Wir antworten innert 24 Stunden." },
  { n: "03", title: "Fahren", text: "Kurze Übergabe, Schlüssel in der Hand. Das Erlebnis beginnt." },
];

export default function HowItWorks() {
  return (
    <section
      id="how"
      className="relative bg-ink-900 text-bone py-28 lg:py-40 overflow-hidden"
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
            "linear-gradient(to bottom, rgba(10,10,10,1) 0%, rgba(10,10,10,0.6) 12%, rgba(10,10,10,0.1) 35%, rgba(10,10,10,0.1) 65%, rgba(10,10,10,0.6) 88%, rgba(10,10,10,1) 100%)",
        }}
      />

      <div className="relative max-w-[1100px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-20 lg:mb-28 reveal">
          <p className="text-gold uppercase tracking-[0.4em] text-[10px] mb-6 font-sans font-bold">
            So funktioniert's
          </p>
          <h2 className="font-serif font-medium text-5xl md:text-7xl text-bone leading-[1.05]">
            In drei Schritten zu <span className="italic text-gold">deinem Traum</span>.
          </h2>
          <div className="w-12 h-px bg-gold mx-auto mt-8" />
        </div>

        <ol className="relative grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 reveal">
          <div
            className="hidden md:block absolute top-[34px] left-[12%] right-[12%] h-px pointer-events-none"
            style={{
              background:
                "linear-gradient(to right, transparent, hsla(45,65%,52%,0.5), transparent)",
            }}
          />

          {STEPS.map((s) => (
            <li key={s.n} className="relative text-center">
              <div className="flex items-center justify-center mb-6 md:mb-8">
                <span className="relative flex items-center justify-center w-[68px] h-[68px] rounded-full border border-gold/50 bg-ink-900 shadow-[0_0_30px_-10px_rgba(212,175,55,0.5)]">
                  <span className="font-serif text-gold text-2xl">{s.n}</span>
                </span>
              </div>
              <h3 className="font-serif font-medium text-3xl text-bone mb-4 leading-tight">
                {s.title}
              </h3>
              <p className="font-sans text-bone-200/70 text-[15px] leading-relaxed max-w-[280px] mx-auto">
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
