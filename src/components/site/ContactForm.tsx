import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { VEHICLES } from "@/data/vehicles";

type RequestType = "miete" | "geschenkkarte" | "vermieten";

interface Props {
  preselectVehicle?: string;
  initialType?: RequestType;
}

export default function ContactForm({ preselectVehicle, initialType }: Props) {
  const [type, setType] = useState<RequestType>(initialType ?? "miete");
  const [vehicle, setVehicle] = useState(preselectVehicle ?? "");
  const [submitting, setSubmitting] = useState(false);

  // Allow deep-linking via hash + custom event
  useEffect(() => {
    const apply = () => {
      const h = window.location.hash;
      if (h.includes("geschenkkarte")) setType("geschenkkarte");
      else if (h.includes("vermieten") || h.includes("auto-anmelden")) setType("vermieten");
      else if (h === "#kontakt") setType("miete");
      if (h.startsWith("#kontakt")) {
        setTimeout(() => {
          document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 50);
      }
    };
    apply();
    const onCustom = (e: Event) => {
      const detail = (e as CustomEvent<RequestType>).detail;
      if (detail) setType(detail);
      setTimeout(() => {
        document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    };
    window.addEventListener("hashchange", apply);
    window.addEventListener("openContactForm", onCustom as EventListener);
    return () => {
      window.removeEventListener("hashchange", apply);
      window.removeEventListener("openContactForm", onCustom as EventListener);
    };
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    setSubmitting(true);
    setTimeout(() => {
      const labels: Record<RequestType, string> = {
        miete: "Anfrage gesendet",
        geschenkkarte: "Geschenkkarte bestellt",
        vermieten: "Fahrzeug-Anmeldung gesendet",
      };
      toast.success(labels[type], {
        description: "Wir melden uns innert 24 Stunden bei dir.",
      });
      (e.currentTarget as HTMLFormElement).reset();
      setVehicle("");
      setSubmitting(false);
    }, 400);
  }

  const isMiete = type === "miete";
  const isGeschenk = type === "geschenkkarte";
  const isVermieten = type === "vermieten";

  return (
    <form
      name="anfrage"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-2 gap-5"
    >
      <input type="hidden" name="form-name" value="anfrage" />
      <input type="hidden" name="anfrageart" value={type} />
      <p className="hidden">
        <label>Don't fill: <input name="bot-field" /></label>
      </p>

      {/* Anfrageart Tabs */}
      <div className="md:col-span-2 flex flex-col gap-2">
        <label className="text-bone-200 text-[10px] uppercase tracking-[0.25em]">Anfrageart</label>
        <div className="grid grid-cols-3 gap-2 p-1 bg-ink-800 border border-ink-700 rounded-xl">
          {([
            ["miete", "Mieten"],
            ["geschenkkarte", "Geschenkkarte"],
            ["vermieten", "Auto anmelden"],
          ] as [RequestType, string][]).map(([k, label]) => (
            <button
              type="button"
              key={k}
              onClick={() => setType(k)}
              className={`px-3 py-2.5 rounded-lg font-display tracking-widest text-[11px] sm:text-xs font-bold transition-colors ${
                type === k ? "bg-gold text-ink-900" : "text-bone-200 hover:text-bone"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <Field name="vorname" label="Vorname" />
      <Field name="nachname" label="Nachname" />
      <Field name="adresse" label={isGeschenk ? "Lieferadresse" : "Adresse"} colSpan />
      <Field name="telefon" label="Telefon" type="tel" />
      <Field name="email" label="E-Mail" type="email" />

      {isMiete && (
        <>
          <Field name="geburtsdatum" label="Geburtsdatum" type="date" colSpan />

          <div className="md:col-span-2 flex flex-col gap-2">
            <label className="text-bone-200 text-[10px] uppercase tracking-[0.25em]">Fahrzeug</label>
            <select
              required
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              name="fahrzeug"
              className="bg-ink-800 border border-ink-700 text-bone px-4 py-3.5 rounded-xl font-sans focus:outline-none focus:border-gold transition-all"
            >
              <option value="" disabled>Fahrzeug wählen…</option>
              {VEHICLES.map((v) => (
                <option key={v.slug} value={v.name}>{v.name}</option>
              ))}
            </select>
          </div>

          <Field name="datum-von" label="Datum von" type="date" />
          <TimeSelect name="zeit-von" label="Zeit von" />
          <Field name="datum-bis" label="Datum bis" type="date" required={false} />
          <TimeSelect name="zeit-bis" label="Zeit bis" required={false} />
        </>
      )}

      {isGeschenk && (
        <Field name="betrag" label="Gewünschter Betrag (CHF)" colSpan />
      )}

      {isVermieten && (
        <>
          <Field name="auto-marke" label="Marke" />
          <Field name="auto-modell" label="Modell" />
          <Field name="auto-jahr" label="Baujahr" colSpan />
        </>
      )}

      <div className="md:col-span-2 flex flex-col gap-2">
        <label className="text-bone-200 text-[10px] uppercase tracking-[0.25em]">
          {isGeschenk ? "Persönliche Nachricht" : isVermieten ? "Beschreibung deines Fahrzeugs" : "Bemerkungen"}
        </label>
        <textarea
          name="bemerkung"
          rows={4}
          className="bg-ink-800 border border-ink-700 text-bone px-4 py-3.5 rounded-xl font-sans resize-none focus:outline-none focus:border-gold transition-all"
          placeholder={isGeschenk ? "Optional…" : isVermieten ? "Zustand, Ausstattung, gewünschter Mietpreis…" : "Erzähl uns kurz was du planst…"}
        />
      </div>

      <div className="md:col-span-2">
        <button
          type="submit"
          disabled={submitting}
          className="w-full md:w-auto bg-gold text-ink-900 px-10 py-4 rounded-2xl font-display tracking-widest text-base font-bold hover:bg-gold-400 transition-colors disabled:opacity-60"
        >
          {isGeschenk ? "Geschenkkarte bestellen" : isVermieten ? "Auto anmelden" : "Anfrage senden"}
        </button>
      </div>
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  colSpan = false,
  required = true,
}: {
  name: string;
  label: string;
  type?: string;
  colSpan?: boolean;
  required?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-2 ${colSpan ? "md:col-span-2" : ""}`}>
      <label className="text-bone-200 text-[10px] uppercase tracking-[0.25em]">{label}</label>
      <input
        required={required}
        type={type}
        name={name}
        className="bg-ink-800 border border-ink-700 text-bone px-4 py-3.5 rounded-xl font-sans focus:outline-none focus:border-gold transition-all"
      />
    </div>
  );
}

function TimeSelect({ name, label, required = true }: { name: string; label: string; required?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-bone-200 text-[10px] uppercase tracking-[0.25em]">{label}</label>
      <select
        required={required}
        name={name}
        defaultValue=""
        className="bg-ink-800 border border-ink-700 text-bone px-4 py-3.5 rounded-xl font-sans focus:outline-none focus:border-gold transition-all"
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
