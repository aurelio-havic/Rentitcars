import { useEffect, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";
import type { Vehicle } from "@/data/vehicles";

interface Props {
  vehicle: Vehicle | null;
  onClose: () => void;
}

export default function RequestModal({ vehicle, onClose }: Props) {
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

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    toast.success("Anfrage gesendet", {
      description: `Wir melden uns wegen ${vehicle?.name} bei dir.`,
    });
    onClose();
  }

  return (
    <div
      className={`fixed inset-0 z-[80] flex items-center justify-center p-4 transition-opacity duration-300 ${
        open ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="absolute inset-0 bg-ink-900/85 backdrop-blur-sm" onClick={onClose} />

      <div
        className={`relative bg-ink-900 border border-ink-700 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto transition-all duration-500 ${
          open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-bone p-2 hover:rotate-90 transition-transform duration-300"
          aria-label="Schliessen"
        >
          <X size={24} />
        </button>

        <div className="p-8 lg:p-12">
          <p className="text-bone-200 text-xs uppercase tracking-[0.3em] mb-2">Anfrage</p>
          <h3 className="font-display font-extrabold text-bone text-3xl md:text-5xl leading-[0.9] mb-8">
            {vehicle?.name}
          </h3>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ModalField name="firstName" label="Vorname" />
            <ModalField name="lastName" label="Nachname" />
            <ModalField name="phone" label="Telefon" type="tel" />
            <ModalField name="email" label="E-Mail" type="email" />

            <div className="flex flex-col gap-2">
              <label className="text-bone-200 text-[10px] uppercase tracking-[0.25em]">Datum von</label>
              <input
                required
                type="date"
                name="dateFrom"
                className="bg-ink-800 border border-ink-700 text-bone px-4 py-3 rounded-xl font-sans focus:outline-none focus:border-gold transition-all"
              />
            </div>
            <TimeField name="timeFrom" label="Zeit von" />

            <div className="flex flex-col gap-2">
              <label className="text-bone-200 text-[10px] uppercase tracking-[0.25em]">Datum bis</label>
              <input
                required
                type="date"
                name="dateUntil"
                className="bg-ink-800 border border-ink-700 text-bone px-4 py-3 rounded-xl font-sans focus:outline-none focus:border-gold transition-all"
              />
            </div>
            <TimeField name="timeUntil" label="Zeit bis" />

            <div className="md:col-span-2 flex flex-col gap-2">
              <label className="text-bone-200 text-[10px] uppercase tracking-[0.25em]">Nachricht</label>
              <textarea
                name="message"
                rows={3}
                className="bg-ink-800 border border-ink-700 text-bone px-4 py-3 font-sans resize-none focus:outline-none focus:border-bone focus:shadow-[0_0_0_1px_#F4F3EF] transition-all"
              />
            </div>

            <div className="md:col-span-2 flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 bg-gold hover:bg-gold-400 transition-colors text-ink-900 px-8 py-4 rounded-2xl font-display tracking-widest text-sm font-bold"
              >
                Anfrage bestätigen
              </button>
              <button
                type="button"
                onClick={onClose}
                className="border border-bone text-bone hover:bg-bone hover:text-ink-900 transition-colors px-8 py-4 rounded-2xl font-display tracking-widest text-sm font-bold"
              >
                Abbrechen
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function ModalField({ name, label, type = "text" }: { name: string; label: string; type?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-bone-200 text-[10px] uppercase tracking-[0.25em]">{label}</label>
      <input
        required
        type={type}
        name={name}
        className="bg-ink-800 border border-ink-700 text-bone px-4 py-3 rounded-xl font-sans focus:outline-none focus:border-gold transition-all"
      />
    </div>
  );
}

function TimeField({ name, label }: { name: string; label: string }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-bone-200 text-[10px] uppercase tracking-[0.25em]">{label}</label>
      <select
        required
        name={name}
        defaultValue=""
        className="bg-ink-800 border border-ink-700 text-bone px-4 py-3 rounded-xl font-sans focus:outline-none focus:border-gold transition-all"
      >
        <option value="" disabled>Stunde wählen…</option>
        {Array.from({ length: 24 }, (_, i) => {
          const h = i.toString().padStart(2, "0") + ":00";
          return <option key={h} value={h}>{h}</option>;
        })}
      </select>
    </div>
  );
}
