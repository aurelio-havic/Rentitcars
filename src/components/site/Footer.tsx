import logo from "@/assets/logo.webp";

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-bone border-t border-gold/15 pt-20 pb-10">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-12 text-center">
        <img src={logo} alt="RENT IT — Dein Traum" className="h-24 w-auto mx-auto mb-10" />

        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 mb-10">
          {[
            ["/#Fahrzeuge", "Fahrzeuge"],
            ["/carsharing", "Car Sharing"],
            ["/treueprogramm#stempelkarte", "Stempelkarte"],
            ["/treueprogramm#geschenkkarte", "Geschenkkarte"],
            ["/#kontakt", "Kontakt"],
          ].map(([href, label]) => (
            <a
              key={label}
              href={href}
              className="font-sans font-normal text-[11px] uppercase tracking-[0.3em] text-bone hover:text-gold transition-colors"
            >
              {label}
            </a>
          ))}
        </div>

        <a
          href="tel:+41775359681"
          className="font-serif font-medium text-3xl md:text-4xl text-gold hover:text-gold-400 transition-colors block mb-12"
        >
          077 535 96 81
        </a>

        <div className="w-12 h-px bg-gold/40 mx-auto mb-8" />

        <p className="font-sans font-normal text-bone-200/50 text-[10px] uppercase tracking-[0.3em]">
          © {new Date().getFullYear()} Rent It · Schweiz
        </p>

        <p className="mt-6 font-sans font-normal text-bone-200/40 text-[10px] tracking-[0.2em]">
          Made by{" "}
          <a
            href="https://a2studiox.netlify.app/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-gold transition-colors"
          >
            A²STUDIO
          </a>
        </p>
      </div>
    </footer>
  );
}
