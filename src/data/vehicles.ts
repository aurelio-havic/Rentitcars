export type Brand = "AMG" | "BMW M" | "Audi RS" | "Porsche";

export interface Vehicle {
  slug: string;        // wird im Bildpfad verwendet: images/car-{slug}.jpg
  name: string;
  brand: Brand;
  power: string;       // PS
  zeroToHundred: string; // 0-100
  drive: string;       // Antrieb
  topSpeed: string;    // Höchstgeschwindigkeit
  transmission: string;// Getriebe
  seats: string;       // Sitzplätze
  pricePerDay: number; // CHF (= 24h)
  priceTiers: { h3: number; h6: number; h12: number; h24: number; h48: number }; // CHF pro Mietdauer
  description: string; // ausführlicher Beschreibungstext
  highlights: string[];// 3-5 Highlight-Bullets
  gallery?: string[];  // optionale Bildpfade (z. B. images/car-amg-gt-2.jpg)
}

export const VEHICLES: Vehicle[] = [
  {
    slug: "amg-gt", name: "Mercedes-AMG GT", brand: "AMG",
    power: "530 PS", zeroToHundred: "3.7 s", drive: "Heckantrieb",
    topSpeed: "310 km/h", transmission: "7-Gang DCT", seats: "2",
    pricePerDay: 690, priceTiers: { h3: 207, h6: 345, h12: 518, h24: 690, h48: 1242 },
    description:
      "Der AMG GT ist purer Front-Mid-Engine-V8-Genuss. Lange Haube, knappes Heck, brachiales Sound-Erlebnis. Ein Fahrzeug, das jede Strecke zur Bühne macht — kompromisslos auf Performance ausgelegt und dennoch alltagstauglich.",
    highlights: ["Handgefertigter 4.0L V8 Biturbo", "Aktive Aero & Sportauspuff", "Race-Modus mit Launch Control", "Carbon-Keramik-Bremsen optional"],
    gallery: [],
  },
  {
    slug: "amg-c63", name: "Mercedes-AMG C 63 S", brand: "AMG",
    power: "510 PS", zeroToHundred: "3.9 s", drive: "Allrad 4MATIC",
    topSpeed: "290 km/h", transmission: "9-Gang MCT", seats: "5",
    pricePerDay: 590, priceTiers: { h3: 177, h6: 295, h12: 442, h24: 590, h48: 1062 },
    description:
      "Limousine am Tag, Rennwagen auf Knopfdruck. Der C 63 S vereint Alltagstauglichkeit mit kompromissloser AMG-DNA und 4MATIC+ Allradantrieb für maximale Traktion bei jedem Wetter.",
    highlights: ["Drift-Modus für puren Spass", "AMG Performance Sitze", "Burmester High-End Sound", "Adaptive Sportfahrwerk"],
    gallery: [],
  },
  {
    slug: "m4", name: "BMW M4 Competition", brand: "BMW M",
    power: "510 PS", zeroToHundred: "3.5 s", drive: "Heckantrieb",
    topSpeed: "290 km/h", transmission: "8-Gang Steptronic", seats: "4",
    pricePerDay: 590, priceTiers: { h3: 177, h6: 295, h12: 442, h24: 590, h48: 1062 },
    description:
      "Der M4 Competition ist die Antwort auf die Frage 'Wie viel Sportwagen brauchst du im Alltag?'. Reihen-Sechszylinder mit Twin-Turbo, präzises Fahrwerk und ein Sound, der Gänsehaut macht.",
    highlights: ["3.0L Biturbo Reihensechszylinder", "M Sport Differenzial", "Carbon-Schalensitze", "M Drive Professional"],
    gallery: [],
  },
  {
    slug: "m8", name: "BMW M8 Competition", brand: "BMW M",
    power: "625 PS", zeroToHundred: "3.2 s", drive: "Allrad xDrive",
    topSpeed: "305 km/h", transmission: "8-Gang Steptronic", seats: "4",
    pricePerDay: 790, priceTiers: { h3: 237, h6: 395, h12: 592, h24: 790, h48: 1422 },
    description:
      "Gran Turismo der Extraklasse. 625 PS, M xDrive und kompromissloser Luxus auf jedem Meter. Der M8 macht jede Strecke zum Erlebnis — ob Alpenpass oder Autobahn.",
    highlights: ["4.4L V8 M Biturbo", "M xDrive Allrad", "Merino-Leder Vollausstattung", "Bowers & Wilkins Diamond Surround"],
    gallery: [],
  },
  {
    slug: "rs6", name: "Audi RS6 Avant", brand: "Audi RS",
    power: "600 PS", zeroToHundred: "3.6 s", drive: "Quattro Allrad",
    topSpeed: "305 km/h", transmission: "8-Gang Tiptronic", seats: "5",
    pricePerDay: 690, priceTiers: { h3: 207, h6: 345, h12: 518, h24: 690, h48: 1242 },
    description:
      "Der wohl coolste Kombi der Welt. 600 PS V8, Quattro-Allrad und Platz für die Familie inklusive Hund und Snowboards. Understatement-Performance auf höchstem Niveau.",
    highlights: ["4.0L V8 Biturbo", "Quattro Sport-Differenzial", "Luftfederung adaptiv", "Bis zu 1680 L Ladevolumen"],
    gallery: [],
  },
  {
    slug: "rs7", name: "Audi RS7 Sportback", brand: "Audi RS",
    power: "600 PS", zeroToHundred: "3.6 s", drive: "Quattro Allrad",
    topSpeed: "305 km/h", transmission: "8-Gang Tiptronic", seats: "5",
    pricePerDay: 720, priceTiers: { h3: 216, h6: 360, h12: 540, h24: 720, h48: 1296 },
    description:
      "Coupé-Linie trifft V8-Power. Der RS7 Sportback ist der Inbegriff von schneller Eleganz: dramatisches Design, brachiale Beschleunigung und ein Innenraum auf Lounge-Niveau.",
    highlights: ["Mild-Hybrid V8 Biturbo", "Allradlenkung dynamisch", "Matrix LED Laserlicht", "RS Designpaket Carbon"],
    gallery: [],
  },
  {
    slug: "porsche-911", name: "Porsche 911 Carrera S", brand: "Porsche",
    power: "450 PS", zeroToHundred: "3.7 s", drive: "Heckantrieb",
    topSpeed: "308 km/h", transmission: "8-Gang PDK", seats: "4",
    pricePerDay: 750, priceTiers: { h3: 225, h6: 375, h12: 562, h24: 750, h48: 1350 },
    description:
      "Eine Ikone seit 1963. Der 992 Carrera S verbindet 60 Jahre Erfahrung mit modernster Technik. Boxer-Sound, präziseste Lenkung und ein Fahrgefühl, das Massstäbe setzt.",
    highlights: ["3.0L Biturbo Boxer", "PDK Doppelkupplungsgetriebe", "Sport Chrono Paket", "PASM Sportfahrwerk"],
    gallery: [],
  },
  {
    slug: "porsche-cayman", name: "Porsche 718 Cayman GTS", brand: "Porsche",
    power: "400 PS", zeroToHundred: "4.5 s", drive: "Heckantrieb",
    topSpeed: "293 km/h", transmission: "6-Gang manuell", seats: "2",
    pricePerDay: 540, priceTiers: { h3: 162, h6: 270, h12: 405, h24: 540, h48: 972 },
    description:
      "Mittelmotor-Sportler in Reinkultur. Der 718 Cayman GTS 4.0 mit Saug-Sechszylinder und manuellem Getriebe ist Fahrerwagen pur — perfekt ausbalanciert, nahezu telepathisch in der Reaktion.",
    highlights: ["4.0L Saug-Sechszylinder", "Manuelles 6-Gang Getriebe", "PASM 20mm tiefer", "Porsche Torque Vectoring"],
    gallery: [],
  },
];

export const BRANDS: ("Alle" | Brand)[] = ["Alle", "AMG", "BMW M", "Audi RS", "Porsche"];
