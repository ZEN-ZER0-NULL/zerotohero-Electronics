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
  2: [
    { teil: 'Gleichrichterdiode 1N4007', menge: '1 (besser 2)', ab: 'b-2-1', suche: '1N4007, Diode DO-41', zweck: 'Einbahnstraße für Strom, später Schutz am Relais', produkt: 'im Sortiment' },
    { teil: 'LEDs 5 mm in mehreren Farben', menge: '2 gleiche rote oder gelbe, 1 blaue oder weiße, insgesamt mindestens 4', ab: 'b-2-1', suche: 'LED Sortiment 5 mm', zweck: 'Durchlassspannungen vergleichen, binär zählen, Buddys Augen', produkt: 'im Sortiment' },
    { teil: 'Fotowiderstand', menge: '1', ab: 'b-2-2', suche: 'LDR, Fotowiderstand, GL5528', zweck: 'Buddy merkt, ob es hell oder dunkel ist', produkt: 'im Sortiment' },
    { teil: 'Thermistor 10 kΩ (NTC)', menge: '1', ab: 'b-2-2', suche: 'NTC 10k, Heißleiter, MF52-103', zweck: 'Wärme in eine Spannung verwandeln', produkt: 'im Sortiment' },
    { teil: 'NPN-Transistor S8050 oder PN2222', menge: '2 (besser 3)', ab: 'b-2-3', suche: 'S8050 TO-92, PN2222 TO-92', zweck: 'Schaltet Augen und Relais', produkt: 'im Sortiment', hinweis: 'Vorsicht beim P2N2222A: Der heißt fast gleich, hat aber laut Datenblatt eine andere Reihenfolge der Beine.' },
    { teil: 'Weitere Widerstände', menge: '4 × 220 Ω, 2 × 1 kΩ, 2 × 10 kΩ, 1 × 100 kΩ', ab: 'b-2-1', suche: 'Widerstand-Set 1/4 W', zweck: 'Vorwiderstände, Lichtteiler, Basiswiderstände', produkt: 'aus dem Sortiment aus Part 0' },
    { teil: 'Logic-Level-MOSFET IRLZ44N', menge: '1', ab: 'b-2-4', suche: 'IRLZ44N TO-220', zweck: 'Schalten ohne Steuerstrom, in Part 6 für den Motor', produkt: 'meist extra kaufen', hinweis: 'Auf das L achten: Der IRFZ44N ist kein Logic-Level-Typ. Fertige Module (D4184) gehen für Part 6, aber nicht für die Messungen in Experiment 2.4. Fehlt er noch, kannst du 2.4 vor Part 6 nachholen.' },
    { teil: 'Potentiometer 10 kΩ', menge: '1', ab: 'b-2-4', suche: 'Poti 10k linear, Trimmer 10k', zweck: 'Spannung am MOSFET von Hand einstellen', produkt: 'im Sortiment' },
    { teil: '5-V-Relais (einzeln, nicht als Modul)', menge: '1', ab: 'b-2-5', suche: 'Relais 5V 1 Wechsler, SRD-05VDC-SL-C', zweck: 'Klickt, wenn Buddy umkippt', produkt: 'oft im Sortiment', hinweis: 'Auf dem Gehäuse muss 5 V oder 05VDC stehen. Ein fertiges Relaismodul hat Transistor und Diode schon eingebaut, dann gibt es in Experiment 2.5 nichts mehr zu bauen.' },
    { teil: 'Neigungsschalter', menge: '1', ab: 'b-2-bau', suche: 'Tilt Switch, Kugelschalter, SW-520D', zweck: 'Buddy merkt, dass er umkippt', produkt: 'im Sortiment' },
  ],
};
