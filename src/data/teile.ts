// Einkaufsliste pro Part.

export interface Teil {
  teil: string;
  zweck: string;
  menge?: string;         // Stückzahl, z. B. '1' oder '2'
  ab?: string;            // Mission, in der das Teil zum ersten Mal gebraucht wird (Missions-ID)
  suche?: string;         // Übliche Produktbezeichnungen zum Suchen in Shops
  produkt?: string;
  url?: string;
  hinweis?: string;
  optional?: boolean;
}

// ---------- Hauptkampagne: Road to Buddy ----------
// Bewusst ohne Shop-Links: Bei jedem Teil stehen Suchbegriffe, mit denen du es in jedem Elektronikshop findest.
// Viele Teile stecken in üblichen Einsteiger-Sortimenten. Was dort meist fehlt, ist als "meist extra kaufen" markiert.
export const TEILE_BUDDY: Record<number, Teil[]> = {
  0: [
    { teil: 'ESP32-DevKit (38 Pin, ESP-WROOM-32)', menge: '1', ab: 'b-0-bau', suche: 'ESP32 DevKit 38 Pin, ESP-WROOM-32, NodeMCU-32S, USB-C, CP2102', zweck: 'Buddys Gehirn. In Part 0 bis 2 nur als Stromquelle', produkt: 'meist extra kaufen', hinweis: 'Der Kurs ist für die 38-Pin-Variante mit USB-Chip CP2102 geschrieben. Andere ESP32-DevKits funktionieren auch, die Pin-Lage kann aber abweichen.' },
    { teil: 'USB-Datenkabel passend zum Board', menge: '1', ab: 'b-0-bau', suche: 'USB-C Datenkabel', zweck: 'Strom und später Programmieren', produkt: 'meist schon vorhanden', hinweis: 'Es muss Daten übertragen. Reine Ladekabel liefern Strom, aber dein Computer erkennt das Board damit nicht. Ab Part 3 wichtig.' },
    { teil: 'Steckbrett (830 Kontakte)', menge: '2', ab: 'b-0-4', suche: 'Breadboard 830, MB102, Steckplatine', zweck: 'Alle Schaltungen ohne Löten', produkt: 'eins oft im Sortiment, das zweite meist extra', hinweis: 'Das ESP32 ist so breit, dass es über zwei nebeneinanderliegende Steckbretter gesteckt wird. Alternative: ein Erweiterungsboard (siehe unten).' },
    { teil: 'Erweiterungsboard für ESP32 (38 Pin)', menge: '1', ab: 'b-0-bau', suche: 'ESP32 Expansion Board 38 Pin, ESP32 Breakout Board', zweck: 'Statt zwei Steckbrettern: alle Pins gut erreichbar', produkt: 'meist extra kaufen', optional: true },
    { teil: 'Steckbrücken', menge: '1 Set, Stecker–Stecker und Stecker–Buchse', ab: 'b-0-2', suche: 'Jumper Wire, Dupont-Kabel male-male, male-female', zweck: 'Verbindungen auf dem Steckbrett und zu Modulen', produkt: 'im Sortiment' },
    { teil: 'Digitales Multimeter', menge: '1', ab: 'b-0-5', suche: 'Digitalmultimeter, DMM mit Durchgangsprüfer', zweck: 'Fast jede Prüfung im Kurs', produkt: 'meist extra kaufen', hinweis: 'Gebraucht werden Gleichspannung (V⎓), Widerstand (Ω), Durchgangspiepser und ein mA-Bereich. Ein µA-Bereich hilft in Part 7.' },
    { teil: '9-V-Blockbatterie mit Clip', menge: '1', ab: 'b-0-5', suche: '9V Block, 6LR61, Batterieclip', zweck: 'Erste Spannungsmessung', produkt: 'oft im Sortiment' },
    { teil: 'Widerstandssortiment', menge: '1', ab: 'b-0-2', suche: 'Widerstand-Set 1/4 W, Metallschicht', zweck: 'Farbringe lesen, alle Vorwiderstände', produkt: 'im Sortiment', hinweis: 'In Part 0 und 1 brauchst du: 220 Ω, 330 Ω, 1 kΩ, 2 kΩ (oder 2,2 kΩ), 10 kΩ, je mindestens 2 Stück.' },
  ],
  1: [
    { teil: 'LEDs 5 mm', menge: 'mindestens 2 rote', ab: 'b-1-1', suche: 'LED 5 mm rot, Leuchtdiode bedrahtet', zweck: 'Buddys Herz', produkt: 'im Sortiment' },
    { teil: 'Taster 6 × 6 mm', menge: '2', ab: 'b-1-6', suche: 'Mikrotaster, Tactile Switch 4 Beine', zweck: 'Buddys Brust', produkt: 'im Sortiment' },
    { teil: 'Elektrolytkondensatoren 10 µF und 100 µF', menge: 'je 1', ab: 'b-1-6', suche: 'Elko 100 µF 16 V, Elko 10 µF', zweck: 'Das Herz glimmt nach', produkt: 'im Sortiment' },
  ],
};
