import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone } from "lucide-react";
import logo from "@/assets/logo.webp";

const links = [
  { href: "/#Fahrzeuge", label: "Fahrzeuge" },
  { href: "/carsharing", label: "Car Sharing" },
  { href: "/treueprogramm", label: "Stempelkarte" },
  { href: "/treueprogramm#geschenkkarte", label: "Geschenkkarte" },
  { href: "/#kontakt", label: "Kontakt" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const showLogo = !isHome || scrolled;
  const showNavLogo = showLogo && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          open
            ? "bg-transparent py-2"
            : scrolled
            ? "bg-ink-900/85 backdrop-blur-xl py-2"
            : "bg-transparent py-5"
        }`}
      >
        <nav className="max-w-[1400px] mx-auto px-5 lg:px-10 flex items-center justify-between gap-4">
          <Link
            to="/"
            onClick={() => {
              if (location.pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={`shrink-0 flex items-center relative z-10 transition-opacity duration-500 ${
              showNavLogo ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            aria-label="Rent It — Home"
          >
            <img
              src={logo}
              alt="RENT IT"
              className={`transition-all duration-500 w-auto ${scrolled ? "h-16" : "h-24"}`}
            />
          </Link>

          <ul className="hidden lg:flex items-center gap-10">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="font-sans font-semibold text-[11px] uppercase tracking-[0.3em] text-bone hover:text-gold transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="tel:+41775359681"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full border border-gold/70 text-gold hover:bg-gold hover:text-ink-900 transition-all duration-500 font-sans font-bold text-[11px] uppercase tracking-[0.3em]"
              >
                <Phone size={12} strokeWidth={1.5} /> Anrufen
              </a>
            </li>
          </ul>

          {/* Hamburger Button */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden relative w-11 h-11 rounded-full border border-gold/40 flex items-center justify-center text-gold hover:bg-gold/10 transition-all shrink-0 z-[60]"
            aria-label={open ? "Menü schliessen" : "Menü öffnen"}
            aria-expanded={open}
          >
            <span className="relative w-5 h-3 block">
              <span
                className={`absolute left-0 right-0 h-px bg-gold transition-all duration-500 ${
                  open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 right-0 h-px bg-gold transition-all duration-500 ${
                  open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
                }`}
              />
            </span>
          </button>
        </nav>
      </header>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-ink-900/95 backdrop-blur-2xl"
          onClick={() => setOpen(false)}
        />

        <div className="relative h-full overflow-y-auto flex flex-col items-center justify-center px-6 py-10">
          <Link
            to="/"
            onClick={() => {
              setOpen(false);
              if (location.pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={`mb-6 sm:mb-10 transition-all duration-700 ${
              open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
            }`}
            aria-label="Rent It — Home"
          >
            <img src={logo} alt="RENT IT" className="h-20 sm:h-28 md:h-36 w-auto" />
          </Link>

          <ul className="flex flex-col items-center gap-4 sm:gap-6">
            {links.map((l, i) => (
              <li
                key={l.href}
                className={`transition-all duration-700 ${
                  open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: open ? `${120 + i * 80}ms` : "0ms" }}
              >
                <a
                  onClick={() => setOpen(false)}
                  href={l.href}
                  className="font-serif font-medium text-bone text-2xl sm:text-3xl tracking-wide hover:text-gold transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div
            className={`mt-8 sm:mt-12 flex flex-col gap-3 w-full max-w-[260px] transition-all duration-700 ${
              open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: open ? "520ms" : "0ms" }}
          >
            <a
              onClick={() => setOpen(false)}
              href="tel:+41775359681"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold text-ink-900 px-8 py-3.5 font-sans font-bold text-[11px] uppercase tracking-[0.3em] hover:bg-gold-400 transition-colors"
            >
              <Phone size={14} strokeWidth={1.8} /> Anrufen
            </a>
            <a
              onClick={() => setOpen(false)}
              href="/#Fahrzeuge"
              className="inline-flex items-center justify-center rounded-full border border-gold/60 text-gold px-8 py-3.5 font-sans font-bold text-[11px] uppercase tracking-[0.3em] hover:bg-gold/10 transition-colors"
            >
              Buchen
            </a>
          </div>

          <p className="mt-10 font-sans text-[9px] tracking-[0.4em] uppercase text-bone-200/40 text-center">
            Rent It · Dein Traum
          </p>
        </div>
      </div>
    </>
  );
}
