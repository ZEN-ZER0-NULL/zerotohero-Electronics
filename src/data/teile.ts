// Einkaufsliste pro Akt. Links zu Roboter-Bausatz.de, recherchiert im November 2026.
// Verfügbarkeit und Preise ändern sich: vor dem Kauf im Shop prüfen.
// Teile ohne url: im Shop nicht gefunden oder nicht verfügbar. Dann steht im Hinweis, worauf du achten musst.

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

const RB = 'https://www.roboter-bausatz.de';

export const TEILE: Record<number, Teil[]> = {
  0: [
    { teil: 'Steckbrett (830 Kontakte)', menge: '1', ab: 'm-0-3', suche: 'MB102, Breadboard 830, Steckplatine', zweck: 'Alle Schaltungen ohne Löten', produkt: 'MB102 Breadboard 830 Kontakte', url: `${RB}/p/mb102-breadboard-830-kontakte`, hinweis: 'Ab Akt 2 lohnt das 3er-Set, weil das ESP32 sehr breit ist.' },
    { teil: 'Steckbrücken', menge: '1 Set (mindestens 20 Stück)', ab: 'm-1-1', suche: 'Jumper Wire, Dupont-Kabel, Drahtbrücken male-male', zweck: 'Verbindungen auf dem Steckbrett', produkt: '65 Jumper Wire Kabel im Set', url: `${RB}/p/65-jumper-wire-kabel-im-set`, hinweis: 'In Mission 5.3 schneidest du acht Steckbrücken durch und lötest sie an die Module. Plane dafür vier rote und vier schwarze ein.' },
    { teil: 'Digitales Multimeter', menge: '1', ab: 'm-0-4', suche: 'Digitalmultimeter, DMM, Messgerät mit Durchgangsprüfer', zweck: 'Fast jede Prüfung im Kurs', produkt: 'Kategorie Messwerkzeuge', url: `${RB}/c/werkstattbedarf/werkzeuge/messwerkzeuge/`, hinweis: 'Du brauchst Gleichspannung (V⎓), Widerstand (Ω), einen Durchgangsprüfer mit Piepton und einen mA-Bereich. Für Mission 6.5 und 7.4 ist ein µA-Bereich sehr hilfreich. Die Produktseiten im Shop nennen nicht immer alle Bereiche, deshalb vor dem Kauf im Datenblatt nachsehen. Messleitungen und die 9-V-Batterie sind nicht immer dabei.' },
    { teil: 'Messleitungen mit Klemmen', menge: '1 Satz', ab: 'm-1-2', suche: 'Krokodilklemmen, Testclips, Messklemmen', zweck: 'Freihändig messen', produkt: 'Testclips Bananenstecker 1 m', url: `${RB}/p/testclips-bananenstecker-1m-fuer-multimeter`, optional: true },
  ],
  1: [
    { teil: 'Batteriehalter 2 × AA mit Schalter', menge: '1', ab: 'm-1-1', suche: 'Batteriebox 2xAA, Batteriefach 3 V mit Schalter', zweck: 'Stromquelle für Akt 1', produkt: 'Batteriehalter 2x AA 3V mit An/Aus-Schalter', url: `${RB}/p/batteriehalter-2x-aa-3v-mit-an-aus-schalter`, hinweis: 'Mit dem Schalter klappt „erst aufbauen, dann Strom an“ ohne Batterien herauszunehmen.' },
    { teil: 'AA-Batterien', menge: '2', ab: 'm-1-1', suche: 'Mignon, LR6, 1,5 V', zweck: 'Füllen den Batteriehalter', produkt: 'Kein Link: Supermarkt oder Drogerie', hinweis: 'Normale Alkaline-Batterien reichen.' },
    { teil: 'Widerstandssortiment', menge: '1 Sortiment', ab: 'm-1-1', suche: 'Metallschicht-Widerstand 1/4 W 1 %, Widerstand-Set', zweck: 'Alle Widerstände des Kurses', produkt: '300 Metallschicht-Widerstände, 30 Werte zu je 10 Stück', url: `${RB}/p/300-metallschicht-widerstaende-30-werte-zu-je-10-stueck-10-1m-ohm`, hinweis: 'Du brauchst daraus: 2 × 220 Ω (Missionen 1.1, 1.4, 2.5), 1 × 1 kΩ und 1 × 2,2 kΩ (Mission 1.5), 3 × 10 kΩ (Missionen 6.4 und 7.2). Laut Shop sind alle vier Werte im Sortiment.' },
    { teil: 'LEDs 5 mm', menge: '1 Sortiment (mindestens 1 rote)', ab: 'm-1-1', suche: 'Leuchtdiode 5 mm, LED rot bedrahtet', zweck: 'Erster Stromkreis, später Anzeige am ESP32', produkt: '100 x Leuchtdiode LED 5mm sortiert', url: `${RB}/p/100-x-leuchtdiode-led-5mm-sortiert-weiss-rot-gelb-blau-gruen` },
    { teil: 'Taster 6 × 6 mm', menge: 'mindestens 2', ab: 'm-1-7', suche: 'Mikrotaster, Tactile Switch, Drucktaster 4 Beine', zweck: 'Der Klingelknopf auf dem Steckbrett', produkt: 'Drucktaster Sortiment 6x6, 70 Stück', url: `${RB}/p/microschalter-drucktaster-sortiment-6-6-70-stueck`, hinweis: 'Gebraucht in den Missionen 1.7, 2.6, 6.3 und 7.2. Ein Ersatz schadet nicht.' },
    { teil: 'Aktiver Summer 3,3–5 V', menge: '1', ab: 'm-1-8', suche: 'Active Buzzer, Summer mit eingebautem Oszillator', zweck: 'Klingel v0', produkt: '10 Stück Aktiver Buzzer 3,3V-5V', url: `${RB}/p/10-stueck-aktiver-buzzer-3-3v-5v`, hinweis: 'Aktiv, nicht passiv: Nur der aktive piept an Gleichspannung von allein. Laut Shop unter 25 mA Stromaufnahme.' },
  ],
  2: [
    { teil: 'ESP32-DevKit', menge: '1', ab: 'm-2-1', suche: 'ESP32 DevKit V1, NodeMCU ESP32, ESP32-DevKitC, ESP-WROOM-32', zweck: 'Das Gehirn zum Lernen', produkt: 'ESP32 NodeMcu Entwicklungsboard ESP-WROOM-32', url: `${RB}/p/esp32-nodemcu-entwicklungsboard-esp-wroom-32`, hinweis: 'Mit USB-Chip CP2102. Alternative mit USB-C und 38 Pins: NodeMcu ESP32 USB-C 38 Pin.' },
    { teil: 'USB-Datenkabel', menge: '1', ab: 'm-2-1', suche: 'USB-Kabel mit Datenleitung, Micro-USB oder USB-C', zweck: 'Programmieren und serielle Ausgabe', produkt: 'Kein Link: vorhandenes Kabel nutzen', hinweis: 'Passend zum Board (Micro-USB oder USB-C). Es muss Daten übertragen, reine Ladekabel funktionieren nicht. Prüf auch die Buchse der ESP32-CAM-MB aus Akt 4.' },
    { teil: 'Zweites Steckbrett', menge: '1 (oder 3er-Set)', ab: 'm-2-5', suche: 'MB102 3er-Set', zweck: 'Platz neben dem breiten ESP32', produkt: '3x MB102 Breadboard 830 Kontakte', url: `${RB}/p/3x-mb102-breadboard-830-kontakte`, optional: true },
  ],
  4: [
    { teil: 'ESP32-CAM mit Kamera', menge: '1', ab: 'm-4-1', suche: 'ESP32-CAM AI-Thinker, OV2640', zweck: 'Auge und Endprodukt', produkt: 'ESP32-Cam Board mit OV2640 Kamera', url: `${RB}/p/esp32-cam-wifi-bluetooth-board-mit-ov2640-kamera-kompatibel-mit-arduino` },
    { teil: 'Programmierplatine ESP32-CAM-MB', menge: '1', ab: 'm-4-1', suche: 'ESP32-CAM-MB, CH340 USB-zu-TTL, Programmer-Board', zweck: 'USB-Anschluss für das ESP32-CAM', produkt: 'ESP32-Cam-MB USB-zu-TTL Modul', url: `${RB}/p/esp32-cam-mb-usb-zu-ttl-modul-fuer-esp32-cam`, hinweis: 'Hat einen CH340-Chip. Eventuell brauchst du dafür einen eigenen Treiber. Achte darauf, ob ESP32-CAM und MB-Platine einzeln oder im Set verkauft werden.' },
  ],
  5: [
    { teil: 'Lötstation mit Zubehör', menge: '1', ab: 'm-5-loeten', suche: 'Lötstation temperaturgeregelt 48 W, ZD-99', zweck: 'Kabel an die Module löten (Mission 5.3)', produkt: 'yourDroid regelbare Lötstation 48W ZD-99 mit Zubehör', url: `${RB}/p/yourdroid-regelbare-loetstation-48w-zd-99-mit-zubehoer`, hinweis: 'Laut Shop mit Ablage, Schwamm, 10 g Lötzinn und dritter Hand. Temperaturgeregelt, das ist für Einsteiger wichtig. Für Akt 8 brauchst du mehr Lötzinn: bleifrei, 0,5–1 mm, mit Flussmittelseele.' },
    { teil: 'Schutzbrille', menge: '1', ab: 'm-5-loeten', suche: 'Schutzbrille klar, EN 166', zweck: 'Augen beim Löten und Bohren schützen', produkt: 'Kein Link: Baumarkt', hinweis: 'Bei Roboter-Bausatz.de nicht gefunden (Stand November 2026). Brauchst du auch in Akt 8 beim Bohren.' },
    { teil: 'Seitenschneider', menge: '1', ab: 'm-5-loeten', suche: 'Elektronik-Seitenschneider, Abisolierzange', zweck: 'Kabel kürzen und abisolieren', produkt: 'Kein Link: vorhandenes Werkzeug nutzen', hinweis: 'Eine kleine Elektronik-Zange reicht. Eine Abisolierzange macht es bequemer.' },
    { teil: '18650-Akku', menge: '1', ab: 'm-5-2', suche: '18650 Li-Ion 3,6 V, Flat Top, ungeschützt', zweck: 'Energiespeicher', produkt: 'BAK 18650 Lithium-Ionen-Akku 2900 mAh (flacher Pluspol)', url: `${RB}/p/bak-18650-lithium-ionen-akku-2900mah-3-6v-3-7v`, hinweis: 'Diese Zelle hat keine eigene Schutzschaltung. Sie darf nur zusammen mit einem Lademodul mit Schutzschaltung verwendet werden.' },
    { teil: 'Batteriehalter für 1 × 18650', menge: '1', ab: 'm-5-2', suche: 'Batteriehalter 18650 mit Kabel, Akkuhalter 1-fach', zweck: 'Akku sicher halten, mit Kabeln', produkt: 'Batteriehalter 1x 18650 mit 15 cm Anschlusskabel', url: `${RB}/p/batteriehalter-1x-18650-batterie-mit-15cm-anschlusskabel`, hinweis: 'Laut Shop mit rotem und schwarzem Kabel, 15 cm. Die Zelle nie direkt anlöten.' },
    { teil: 'Lademodul mit Schutzschaltung', menge: '1', ab: 'm-5-loeten', suche: 'TP4056 mit DW01, TP4056 Protection, Li-Ion-Lademodul 1 A', zweck: 'Laden, Schutz vor Über- und Tiefentladung und Kurzschluss', produkt: 'TP4056 1A Lademodul USB-C (mit Schutzschaltung DW01)', url: `${RB}/p/tp4056-1a-lithium-ionen-lipo-lademodul-fuer-arduino-usb-c`, hinweis: 'Falls es ausverkauft ist, geht jedes andere TP4056-Modul mit DW01-Schutzschaltung. Woran du es erkennst: sechs Anschlüsse (IN+, IN−, B+, B−, OUT+, OUT−). Nicht verwechseln: Das „Step-Up Lademodul TP4056“ und das „TP4056 Solar Lademodul Micro USB“ haben laut Shop keine Schutzfunktionen.' },
    { teil: 'Buck-Boost-Wandler 3,3 V', menge: '1', ab: 'm-5-loeten', suche: 'TPS63070 3,3 V, Buck-Boost, Step-Up/Step-Down 3,3 V', zweck: 'Stabile 3,3 V, egal wie voll der Akku ist', produkt: 'TPS63070 Buck-Boost Modul 3,3 V DC (Eingang 2–16 V, bis 2 A)', url: `${RB}/p/tps63070-buck-boost-modul-automatische-step-up-step-down-spannungsregelung-3-3-v-dc`, hinweis: 'Genau die 3,3-V-Variante nehmen. Die 5-V- und 9-V-Varianten würden den ESP32-CAM am 3V3-Pin zerstören.' },
    { teil: 'USB-Netzteil 5 V', menge: '1', ab: 'm-5-3', suche: 'USB-Ladegerät 5 V 1 A', zweck: 'Zum Laden', produkt: 'Kein Link: vorhandenes Handy-Netzteil nutzen', hinweis: 'Ein einfaches 5-V-Netzteil mit mindestens 1 A. Manche USB-C-Schnellladegeräte liefern dem Modul laut Händler keine 5 V, dann hilft ein USB-A-Netzteil mit passendem Kabel.' },
    { teil: 'Nicht brennbare Unterlage', menge: '1', ab: 'm-5-3', suche: 'Fliese, Keramikteller', zweck: 'Darauf liegen Akku und Lademodul beim Laden', produkt: 'Kein neuer Kauf: zum Beispiel eine Fliese' },
    { teil: 'Elko 1000 µF', menge: '1', ab: 'm-5-5', suche: 'Elektrolytkondensator 1000 µF radial, mindestens 10 V', zweck: 'Puffer gegen Stromspitzen', produkt: '20x Elko Elektrolytkondensator 50V 1000uF 13x25mm Radial', url: `${RB}/p/20x-elko-elektrolytkondensator-50v-1000uf-13x25mm-radial`, hinweis: 'Ein Elko reicht, der Rest ist Vorrat. Elkos haben eine Richtung: Der Streifen auf dem Gehäuse markiert Minus.' },
  ],
  6: [
    { teil: '2 Widerstände 10 kΩ', menge: '2', ab: 'm-6-4', suche: '10 kOhm, Braun-Schwarz-Orange', zweck: 'Spannungsteiler für den Akkustand', produkt: 'Kein neuer Kauf: aus dem Widerstandssortiment aus Akt 1' },
    { teil: 'Taster', menge: '1', ab: 'm-6-3', zweck: 'Der Klingelknopf an GPIO 13', produkt: 'Kein neuer Kauf: ein Taster aus Akt 1' },
    { teil: 'Multimeter mit mA-Bereich', menge: '1', ab: 'm-6-2', zweck: 'Wachstrom und Ruhestrom messen', produkt: 'Kein neuer Kauf: dein Multimeter aus Akt 0', hinweis: 'Ein µA-Bereich macht Mission 6.5 genauer, ist aber kein Muss.' },
    { teil: 'Steckbrücke', menge: '1', ab: 'm-6-5', zweck: 'Brücke über das Multimeter', produkt: 'Kein neuer Kauf: aus dem Set aus Akt 0' },
  ],
  7: [
    { teil: 'MOSFET', menge: 'kein Einzelteil', ab: 'm-7-1', suche: 'P-Kanal-MOSFET', zweck: 'Der Schalter ohne bewegliche Teile', produkt: 'Kein eigener Kauf: steckt im Schaltmodul darunter', hinweis: 'Mission 7.1 erklärt den MOSFET am Trainer. Passende MOSFETs für eine einzelne Li-Ion-Zelle gibt es fast nur als winzige SMD-Bauteile, deshalb nutzt der Kurs ein fertiges Modul.' },
    { teil: 'Schaltmodul mit Selbsthaltung', menge: '1', ab: 'm-7-2', suche: 'Pololu 2808, Mini Pushbutton Power Switch LV, Soft-Power-Switch', zweck: 'Trennt die Klingel im Ruhezustand ganz vom Akku', produkt: 'Pololu Mini Pushbutton Power Switch with Reverse Voltage Protection, LV (Artikel 2808)', url: 'https://www.pololu.com/product/2808', hinweis: 'Bei Roboter-Bausatz.de nicht gefunden (Stand November 2026). Der Link führt zum Hersteller. Laut Pololu verkaufen es in Deutschland unter anderem Eckstein, BerryBase, Botland, RobotShop, TME und DigiKey. Wichtig ist die LV-Version: Laut Pololu arbeitet sie ab 2,2 V und damit an einer Li-Ion-Zelle. Stiftleisten liegen laut Pololu bei, du lötest sie selbst an (wie in Mission 5.3).' },
    { teil: 'Widerstand 10 kΩ', menge: '1', ab: 'm-7-2', zweck: 'Hält OFF beim Einschalten sicher auf LOW', produkt: 'Kein neuer Kauf: aus dem Widerstandssortiment aus Akt 1' },
  ],
  8: [
    { teil: 'Übungsplatine zum Löten', menge: '1', ab: 'm-8-1', suche: 'Lötübungsbausatz, Lötübung Anfänger', zweck: 'Löten lernen', produkt: 'Bausatz Übungsplatine zum Löten', url: `${RB}/p/bausatz-uebungsplatine-zum-loeten`, hinweis: 'Zum Testen braucht sie laut Shop 5 V an der Schraubklemme.' },
    { teil: 'Lochrasterplatine', menge: '1', ab: 'm-8-2', suche: 'Lochrasterplatine 2,54 mm, Punktraster, Perfboard, Prototyp-Platine 7 × 9 cm', zweck: 'Die Schaltung dauerhaft verlöten', produkt: 'Doppelseitige Lochrasterplatine 9 x 7 cm (Artikel RBS10916)', url: `${RB}/p/doppelseitige-lochrasterplatine-9-x-7-cm`, hinweis: 'Laut Shop Rastermaß 2,54 mm und Lötkontakte auf beiden Seiten. Punktraster heißt: jedes Loch hat sein eigenes Pad, keine durchgehenden Streifen. Das steht auf der Produktseite nicht ausdrücklich, deshalb beim Auspacken kurz ansehen.' },
    { teil: 'Buchsenleisten 2,54 mm', menge: 'etwa 3 Leisten', ab: 'm-8-2', suche: 'Buchsenleiste 40-polig 2,54 mm, Female Header einreihig', zweck: 'Steckplatz für ESP32-CAM, Wandler, Lademodul und Schaltmodul', produkt: '20x Buchsenleiste 40-polig 2,54 mm weiß (Artikel RBS18638)', url: `${RB}/p/20x-buchsenleiste-40-polig-2-54mm-weiss`, hinweis: 'Die Leisten lassen sich zwischen den Kontakten auf Länge brechen oder mit dem Seitenschneider kürzen. So bleibt die ESP32-CAM zum Programmieren abnehmbar.' },
    { teil: 'Stiftleisten 2,54 mm', menge: '1–2 Leisten', ab: 'm-8-2', suche: 'Stiftleiste 40 Pin einreihig, Male Header', zweck: 'Für Module, die noch Lötpads statt Stiften haben', produkt: '40 Pin 2,54 mm Stiftleiste einreihig (Artikel RBS10362)', url: `${RB}/p/40-pin-2-54-mm-stiftleiste-einreihig`, optional: true, hinweis: 'Nur nötig, wenn du Lademodul oder Wandler in die Buchsenleisten stecken willst statt sie mit Kabeln anzulöten.' },
    { teil: 'Schaltdraht', menge: 'einige Meter', ab: 'm-8-2', suche: 'Schaltdraht isoliert, Kupferlitze AWG 22–24, Silikonkabel rot/schwarz', zweck: 'Verbindungen auf der Lochrasterplatine, Kabel zu Akkuhalter und Taster', produkt: 'Kein fester Link: isolierter Draht, etwa 0,5 mm Durchmesser, rot und schwarz', hinweis: 'Das 22-AWG-Silikonkabel bei Roboter-Bausatz.de ist laut Shop nicht mehr verfügbar (Stand November 2026). Für die Leitungen vom Akku und vom Wandler etwas dicker nehmen, sie tragen den größten Strom.' },
    { teil: 'Gehäuse IP65', menge: '1', ab: 'm-8-3', suche: 'Abzweigdose IP65, Verteilerdose, Kunststoffgehäuse wasserdicht, ABS-Gehäuse IP65', zweck: 'Schutz vor Regen und Staub', produkt: 'Kein fester Link: Kunststoffgehäuse, Schutzart IP65, innen mindestens etwa 100 × 70 × 50 mm', hinweis: 'Bei Roboter-Bausatz.de kein Gehäuse mit Schutzart IP65 gefunden (Stand November 2026). Die ABS-Projektboxen dort haben laut Shop keine Schutzart und keine Dichtung, für draußen reichen sie nicht. Abzweigdosen aus dem Baumarkt sind oft IP65. Kunststoff, kein Metall: Metall schirmt das WLAN ab. Jedes Loch, das du bohrst, verschlechtert die Schutzart, deshalb jedes Loch abdichten.' },
    { teil: 'Wasserdichter Drucktaster', menge: '1', ab: 'm-8-3', suche: 'Drucktaster 16 mm wasserdicht, Metalltaster IP67, Momentary 1NO', zweck: 'Der Klingelknopf außen am Gehäuse', produkt: 'Drucktaster Knopf 16mm 250V 3A Wasserdicht (Artikel RBS17221)', url: `${RB}/p/drucktaster-knopf-16mm-250v-3a-wasserdicht`, hinweis: 'Laut Shop tastend (Momentary), Schließer (1NO), IP67, Einbauloch 16 mm, mit Mutter und Dichtung. Nicht verwechseln mit dem „Druckschalter 16mm“: Der rastet ein und bliebe gedrückt.' },
    { teil: 'Klare Scheibe und Dichtmasse', menge: '1 Stück, etwa 3 × 3 cm', ab: 'm-8-3', suche: 'Acrylglas 2 mm, Polycarbonat, Silikon transparent, Heißkleber', zweck: 'Kamerafenster', produkt: 'Kein fester Link: Acrylglas oder Polycarbonat, 1–2 mm, plus Silikon oder Heißkleber', hinweis: 'Reste aus dem Baumarkt reichen. Die Scheibe muss sauber und kratzfrei sein, sonst wird das Foto milchig.' },
    { teil: 'Bohrmaschine und Bohrer', menge: '1', ab: 'm-8-3', suche: 'Stufenbohrer, Bohrer 2 mm', zweck: 'Löcher für Taster (16 mm), Kamera und Kondenswasser (2 mm)', produkt: 'Kein neuer Kauf: leihen oder vorhandenes Werkzeug nutzen', hinweis: 'Für 16 mm in Kunststoff ist ein Stufenbohrer bequem. Gehäuse beim Bohren festklemmen.' },
    { teil: 'Befestigung für die Platine', menge: '4 Stück oder 1 Streifen', ab: 'm-8-3', suche: 'Abstandshalter M3 Nylon, doppelseitiges Schaumklebeband', zweck: 'Platine und Akkuhalter fest im Gehäuse', produkt: 'Kein fester Link: Kunststoff-Abstandshalter M3 oder doppelseitiges Schaumklebeband', hinweis: 'Das Nylon-Abstandshalter-Sortiment bei Roboter-Bausatz.de ist laut Shop nicht mehr verfügbar (Stand November 2026). Kunststoff statt Metall, dann gibt es keinen Kurzschluss.' },
    { teil: 'Montagematerial', menge: '1 Satz', ab: 'm-8-5', suche: 'Schrauben und Dübel, Montageklebeband', zweck: 'Die Klingel an der Wand befestigen', produkt: 'Kein fester Link: Schrauben mit Dübeln oder starkes Montageklebeband', hinweis: 'Beim Bohren in der Wand keine Leitungen treffen.' },
  ],
};

// ---------- Kampagne 2: Fahrroboter ----------
// Vieles kennst du aus Kampagne 1. "Kein neuer Kauf" heißt: Das Teil liegt schon bei dir.
export const TEILE_ROBOTER: Record<number, Teil[]> = {
  0: [
    { teil: 'Werkzeug aus Kampagne 1', zweck: 'Steckbrett, Steckbrücken, Multimeter', produkt: 'Kein neuer Kauf: aus Kampagne 1, Akt 0' },
    { teil: 'ESP32-DevKit', zweck: 'Das Gehirn des Roboters', produkt: 'Kein neuer Kauf: dein Board aus Kampagne 1, Akt 2', hinweis: 'Falls du es nicht hast: ESP32 NodeMcu Entwicklungsboard ESP-WROOM-32 bei Roboter-Bausatz.de.' },
  ],
  1: [
    { teil: 'Fahrgestell mit zwei Getriebemotoren', zweck: 'Die Motoren für Akt 1, das Chassis für Akt 2', produkt: '2WD Smart Car Chassis Plattform (Artikel RBS11612)', url: `${RB}/p/2wd-smart-car-chassis-plattform-fuer-arduino-roboter`, hinweis: 'Laut Shop mit zwei Getriebemotoren, Rädern, Stützrad und Encoderscheiben. Prüfe die Nennspannung der Motoren auf der Produktseite. Bausätze dieser Art sind für etwa 3 bis 6 V gedacht. Die Motoren haben oft noch keine Kabel: Dann lötest du zwei Litzen an (Kampagne 1, Mission 5.3).' },
    { teil: 'Motortreiber DRV8833', zweck: 'H-Brücke für zwei Motoren', produkt: '2-Kanal DRV8833 DC-Motor-Treiber-Modul 3–10 V, 1,5 A (Artikel RBS12954)', url: `${RB}/p/2-kanal-drv8833-dc-motor-treiber-modul-3v-10v-1.5a-h-bruecke`, hinweis: 'Alternative im Shop: DRV8833-Modul als TB6612-Ersatz (RBS15374). Der DRV8833 arbeitet laut Datenblatt ab 2,7 V und passt damit zu einer einzelnen Li-Ion-Zelle.' },
    { teil: 'Batteriehalter 2 × AA mit Schalter', zweck: 'Getrennte Motorversorgung in Akt 1', produkt: 'Kein neuer Kauf: aus Kampagne 1, Akt 1', hinweis: 'Zwei frische AA-Batterien. In Akt 2 wechselst du auf den 18650-Akku.' },
  ],
  2: [
    { teil: 'Akku, Lademodul, Buck-Boost 3,3 V, Elko 1000 µF', zweck: 'Eine Versorgung für Motoren und ESP32', produkt: 'Kein neuer Kauf: aus Kampagne 1, Akt 5', hinweis: 'Achtung: Den Akku dann nicht in der Klingel und im Roboter gleichzeitig verwenden. Ein zweiter Satz ist bequemer.' },
    { teil: '2 Widerstände 10 kΩ', zweck: 'Spannungsteiler: Der ESP32 misst die Motorspannung (Mission 2.2)', produkt: 'Kein neuer Kauf: aus dem Widerstandssortiment (Kampagne 1, Akt 1)' },
    { teil: 'Ein/Aus-Schalter', zweck: 'Trennt den Akku von Motoren und Elektronik', produkt: 'Kein fester Link: Schiebe- oder Kippschalter für mindestens 2 A', hinweis: 'Der Schalter muss den Anlaufstrom beider Motoren tragen. Kleine Steckbrett-Schiebeschalter sind oft nur für wenige 100 mA gedacht, ein Blick auf die Angabe im Shop lohnt sich.' },
    { teil: 'Klebepads, Kabelbinder, Schrauben', zweck: 'Steckbrett, Akkuhalter und Treiber auf dem Fahrgestell befestigen', produkt: 'Kein fester Link: doppelseitiges Klebeband oder Klettband, kleine Kabelbinder', hinweis: 'Das Steckbrett hat auf der Unterseite oft schon eine Klebefläche.' },
  ],
  3: [
    { teil: '2 Liniensensor-Module TCRT5000', zweck: 'Die Linie unter dem Roboter sehen (Mission 3.1 und 3.2)', produkt: 'Line Follower IR Sensor TCRT5000 für Arduino (Artikel RBS10984)', url: `${RB}/p/line-follower-ir-sensor-tcrt5000-fuer-arduino`, hinweis: 'Laut Shop 3,3–5 V, vier Anschlüsse, mit LM393. Zwei Stück bestellen. Prüf beim Auspacken, dass ein Anschluss „AO“ (analog) dabei ist. Fehlt er, liefert das Modul nur ein digitales Signal, und die Missionen 3.1, 3.2 und 4.4 brauchen das analoge.' },
    { teil: 'Ultraschallsensor für 3,3 V', zweck: 'Abstand zu Hindernissen messen (Mission 3.3)', produkt: 'HC-SR04-P Ultraschall-Modul', url: `${RB}/p/hc-sr04-p-ultraschallsensor-entfernungsmesser`, hinweis: 'Laut Shop 3,3–5 V. Nicht den klassischen HC-SR04 nehmen: Laut Datenblatt im Shop (z. B. RBS10001) braucht er 5 V, und sein Echo-Signal wäre dann zu hoch für den ESP32. Das P im Namen ist wichtig. Gleichwertig ist der RCWL-1601.' },
    { teil: 'Schwarzes Isolierband, weißer Karton', zweck: 'Teststrecke für die Liniensensoren', produkt: 'Kein fester Link: mattes schwarzes Isolierband (etwa 15–19 mm breit), weißer Karton oder Papier', hinweis: 'Manches glänzende Band reflektiert Infrarot fast wie Weiß. Probier in Mission 3.1 aus, ob dein Band genug Unterschied bringt.' },
    { teil: 'Maßband und Stoppuhr', zweck: 'Geschwindigkeit messen (Mission 3.4)', produkt: 'Kein neuer Kauf: Zollstock oder Maßband, Stoppuhr im Handy' },
  ],
  4: [
    { teil: 'Große weiße Fläche', zweck: 'Teststrecke mit Kurven (Mission 4.4)', produkt: 'Kein fester Link: weißer Karton, Tapetenreste oder Packpapier, etwa 1 × 1 m', hinweis: 'Ein heller, matter Fußboden geht auch, wenn du das Band später wieder ablösen darfst. Vorher an einer kleinen Stelle testen.' },
    { teil: 'Schwarzes Isolierband', zweck: 'Die Linie', produkt: 'Kein neuer Kauf: das matte Band aus Akt 3', hinweis: 'Kurven nicht enger als etwa 15 cm Radius kleben. Dafür das Band in kurzen Stücken leicht überlappend legen.' },
  ],
  5: [
    { teil: '2 Gabellichtschranken (Geschwindigkeitssensor)', zweck: 'Radumdrehungen zählen (Mission 5.1)', produkt: 'F249 Infrarot Geschwindigkeits-/Drehzahlsensor (Artikel RBS11159)', url: `${RB}/p/f249-infrarot-geschwindigkeits-drehzahlsensor`, hinweis: 'Laut Shop 3,3–5 V, mit LM393, digitaler Ausgang DO und analoger Ausgang AO. Eine Kundenbewertung im Shop bestätigt, dass das Modul zum 2WD-Fahrgestell aus Akt 1 passt. Zwei Stück bestellen.' },
    { teil: 'Encoderscheiben', zweck: 'Werden durch die Lichtschranke gezählt', produkt: 'Kein neuer Kauf: liegen beim 2WD-Fahrgestell aus Akt 1 bei', hinweis: 'Falls nicht: Die Speedsensor-Module gibt es oft mit Lochscheibe im Set.' },
    { teil: 'Klebeband, Maßband', zweck: 'Markierung am Rad, Strecke nachmessen', produkt: 'Kein neuer Kauf' },
  ],
};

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
