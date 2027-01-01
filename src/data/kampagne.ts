// Die komplette Kampagne. Reihenfolge = Lernreihenfolge.
// IDs ändern sich nie (gespeicherter Fortschritt hängt daran).
// Die IDs m-* und r-* gehören zu den archivierten Kursen (docs/archiv.md) und werden nicht neu vergeben.
// "bereit: true" heißt: Es gibt eine ausgeschriebene Datei in src/missionen/<id>.mdx.

export type TeilKey =
  | 'b-bauplatz' | 'b-herz' | 'b-nerven' | 'b-gehirn' | 'b-gesicht' | 'b-sinne'
  | 'b-kopf' | 'b-schlaf' | 'b-funk' | 'b-ki' | 'b-gehaeuse';

export interface Mission {
  id: string;
  nr: string;          // Anzeige, z. B. "1.1" oder "Boss 1"
  titel: string;
  kurz: string;        // ein Satz: was man tut
  theorie: string;     // Theorie genau hier
  pruefung: string;    // wie geprüft wird
  xp: number;
  boss?: boolean;
  bereit?: boolean;
  baustein?: boolean;  // Baustein: Buddy bekommt ein neues Teil
}

export interface Akt {
  nr: number;
  titel: string;
  teil: TeilKey;
  teilName: string;
  ziel: string;
  missionen: Mission[];
}

const m = (
  id: string, nr: string, titel: string, kurz: string, theorie: string, pruefung: string,
  extra: Partial<Mission> = {},
): Mission => ({ id, nr, titel, kurz, theorie, pruefung, xp: extra.boss ? 100 : 50, ...extra });

// ---------- Hauptkampagne: Road to Buddy ----------
// Jeder Part baut ein Teil von Buddy. Form: Experimente (je ein Konzept), dann ein Baustein, dann ein Boss.
// Lehrplan: docs/lehrplan-buddy-entwurf.md
const b = (id: string, nr: string, titel: string, kurz: string, theorie: string, pruefung: string, extra: Partial<Mission> = {}) =>
  m(id, nr, titel, kurz, theorie, pruefung, extra);
const bau = (id: string, nr: string, titel: string, kurz: string, theorie: string, pruefung: string, extra: Partial<Mission> = {}) =>
  m(id, nr, titel, kurz, theorie, pruefung, { baustein: true, xp: 80, ...extra });

export const BUDDY: Akt[] = [
  {
    nr: 0, titel: 'Werkbank', teil: 'b-bauplatz', teilName: 'Bauplatz',
    ziel: 'Werkzeug kennen, sicher arbeiten und Buddys Bauplatz einrichten.',
    missionen: [
      b('b-0-start', 'Start', 'Hallo, Buddy', 'Buddy kennenlernen, verstehen, wie eine Mission abläuft, und deine Spur wählen.', 'Kursaufbau, Spuren, Fortschritt sichern', 'Bestätigen', { bereit: true }),
      b('b-0-1', 'E 0.1', 'Sicherheit', 'Die Regeln lernen, die dich, Buddy und dein Material schützen.', 'Kleinspannung, Kurzschluss, Hitze, Umbauen ohne Strom, statische Aufladung', 'Sicherheitsquiz', { bereit: true }),
      b('b-0-2', 'E 0.2', 'Was liegt in der Kiste?', 'Die wichtigsten Bauteile erkennen und die Farbringe eines Widerstands lesen.', 'Widerstand, LED, Taster, Kondensator, Steckbrücken, Farbcode', 'Bauteil-Quiz und Farbring-Übung', { bereit: true }),
      b('b-0-3', 'E 0.3', 'Einheiten und Vorsilben', 'Volt, Ampere und Ohm kennen und Milli, Mikro und Kilo umrechnen.', 'Einheiten, Vorsilben, Kommazahlen', 'Umrechnungsaufgaben', { bereit: true }),
      b('b-0-4', 'E 0.4', 'Das Steckbrett', 'Herausfinden, welche Löcher verbunden sind, und es mit dem Piepser nachprüfen.', 'Kontaktreihen, Mittelrinne, Versorgungsschienen', 'Steckbrett-Trainer und Durchgangsprüfung', { bereit: true }),
      b('b-0-5', 'E 0.5', 'Das Multimeter', 'Das Messgerät richtig einstellen, eine Batterie und einen Widerstand messen.', 'Messarten, Buchsen, Messspitzen, Messbereich', 'Multimeter-Trainer und zwei echte Messwerte', { bereit: true }),
      b('b-0-6', 'E 0.6', 'Schaltpläne lesen', 'Schaltzeichen kennen und einen Schaltplan einem Aufbau zuordnen.', 'Schaltzeichen, Leitungen, Knoten, Masse', 'Schaltplan-Quiz', { bereit: true }),
      bau('b-0-bau', 'B 0', 'Buddys Bauplatz', 'Das ESP32 auf das Steckbrett setzen und die Versorgung für Buddy einrichten.', 'Pinbeschriftung, 3V3 und GND, USB-Datenkabel', 'Zwei Messwerte und Foto-Bestätigung', { bereit: true }),
      b('b-0-boss', 'Boss 0', 'Das Multimeter zeigt nichts', 'Herausfinden, warum eine Messung 0 V zeigt.', 'Systematische Fehlersuche', 'Fehlerszenarien', { boss: true, bereit: true }),
    ],
  },
  {
    nr: 1, titel: 'Strom', teil: 'b-herz', teilName: 'Herz',
    ziel: 'Stromkreise verstehen. Buddys Herz leuchtet auf, wenn du auf seine Brust drückst.',
    missionen: [
      b('b-1-1', 'E 1.1', 'Erster Stromkreis', 'Eine LED am ESP32 zum Leuchten bringen.', 'Geschlossener Kreis, Spannung, Strom, LED-Richtung', 'Simulator, Quiz, Messwert', { bereit: true }),
      b('b-1-2', 'E 1.2', 'Ohmsches Gesetz', 'Strom messen lernen und vorhersagen, wie viel Strom fließt.', 'Widerstand, U = R × I, Strom in Reihe messen, Toleranz', 'Rechenaufgaben und Messprotokoll', { bereit: true }),
      b('b-1-3', 'E 1.3', 'Reihe und Maschenregel', 'Zwei Widerstände hintereinander: Wie teilt sich die Spannung auf?', 'Reihenschaltung, Maschenregel', 'Rechenaufgaben und Messprotokoll', { bereit: true }),
      b('b-1-4', 'E 1.4', 'Parallel und Knotenregel', 'Zwei Wege nebeneinander: Wie teilt sich der Strom auf?', 'Parallelschaltung, Knotenregel', 'Rechenaufgaben und Messprotokoll', { bereit: true }),
      b('b-1-5', 'E 1.5', 'Spannungsteiler und Leistung', 'Mit zwei Widerständen eine kleinere Spannung erzeugen und prüfen, ob etwas zu heiß wird.', 'Teilerformel, P = U × I, Nennleistung', 'Rechenaufgaben und Messprotokoll', { bereit: true }),
      b('b-1-6', 'E 1.6', 'Taster und Kondensator', 'Einen Taster verstehen und mit einem Kondensator Energie kurz speichern.', 'Taster, Elko, Laden und Entladen, Polung', 'Quiz und Zeitmessung', { bereit: true }),
      bau('b-1-bau', 'B 1', 'Herzschlag', 'Buddys Herz bauen: Es leuchtet beim Drücken auf und glimmt langsam aus.', 'Alles aus Part 1', 'Strommessung und Abnahmetest', { bereit: true }),
      b('b-1-boss', 'Boss 1', 'Das Herz bleibt dunkel', 'Drei defekte Herzschaltungen durchmessen und den Fehler finden.', 'Systematische Fehlersuche', 'Fehlerszenarien', { boss: true, bereit: true }),
    ],
  },
  {
    nr: 2, titel: 'Bauteile', teil: 'b-nerven', teilName: 'Nervensystem',
    ziel: 'Reflexe ohne Gehirn: Buddys Augen gehen im Dunkeln von selbst an.',
    missionen: [
      b('b-2-1', 'E 2.1', 'Diode: Einbahnstraße', 'Durchlassspannung von Diode und LEDs messen.', 'Diode, Durchlassspannung, Diodentest', 'Messprotokoll', { bereit: true }),
      b('b-2-2', 'E 2.2', 'Sensoren als Widerstand', 'Licht und Wärme in eine Spannung verwandeln.', 'Fotowiderstand, Thermistor, Spannungsteiler', 'Messwerte', { bereit: true }),
      b('b-2-3', 'E 2.3', 'Transistor als Schalter', 'Mit einem kleinen Strom einen großen schalten.', 'Datenblatt, Pinbelegung, NPN-Transistor', 'Messwert und Rechenaufgabe', { bereit: true }),
      b('b-2-4', 'E 2.4', 'MOSFET als Schalter', 'Schalten mit Spannung statt Strom.', 'Logic-Level-MOSFET, Gate-Schwelle, Poti', 'Messwerte', { bereit: true }),
      b('b-2-5', 'E 2.5', 'Relais und Freilaufdiode', 'Ein Relais klicken lassen, ohne den Transistor zu zerstören.', '5-V-Pin, Spule, Induktion, Freilaufdiode', 'Quiz und Aufbau', { bereit: true }),
      b('b-2-6', 'E 2.6', 'Binär, Hex und Logik', 'Mit Tastern UND und ODER bauen und binär zählen.', 'Wahrheitstabelle, Binär, Hexadezimal', 'Quiz und Umrechnung', { bereit: true }),
      bau('b-2-bau', 'B 2', 'Reflex', 'Buddys Augen gehen im Dunkeln an, das Relais klickt beim Umkippen.', 'Alles aus Part 2', 'Abnahmetest', { bereit: true }),
      b('b-2-boss', 'Boss 2', 'Die Augen leuchten immer', 'Fehler in der Reflexschaltung finden.', 'Fehlersuche', 'Fehlerszenarien', { boss: true, bereit: true }),
    ],
  },
  {
    nr: 3, titel: 'Code', teil: 'b-gehirn', teilName: 'Gehirn',
    ziel: 'Das ESP32 programmieren. Buddys Herz schlägt per Programm.',
    missionen: [
      b('b-3-1', 'E 3.1', 'Software einrichten', 'Arduino IDE, Boardpaket und Treiber installieren.', 'IDE, Boardpaket, USB-Treiber, Port, Datenkabel', 'Gerätenachweis'),
      b('b-3-2', 'E 3.2', 'Erstes Programm', 'Hochladen, blinken und „Hallo, ich bin Buddy“ ausgeben.', 'Code, Kompilieren, Upload, serieller Monitor, Fehlermeldungen', 'Gerätenachweis'),
      b('b-3-3', 'E 3.3', 'Programmieren I', 'Mit Variablen und Bedingungen das Herztempo steuern.', 'Variablen, Datentypen, if/else', 'Code-Puzzle und Gerätenachweis'),
      b('b-3-4', 'E 3.4', 'Programmieren II', 'Ein Herzschlag-Muster mit Schleife und Funktion.', 'Schleifen, Funktionen, setup() und loop()', 'Code-Puzzle und Gerätenachweis'),
      b('b-3-5', 'E 3.5', 'Ausgänge und Grenzen', 'Eine LED am GPIO schalten und die Grenzwerte im Datenblatt finden.', '3,3-V-Logik, Strom pro Pin, Datenblatt', 'Messwert und Nachschlagen'),
      b('b-3-6', 'E 3.6', 'Eingänge und Entprellen', 'Buddy zählt, wie oft du drückst.', 'Pull-up, Prellen, millis()', 'Gerätenachweis'),
      bau('b-3-bau', 'B 3', 'Gehirn', 'Programmierter Herzschlag und Zähler für Streicheleinheiten.', 'Alles aus Part 3', 'Abnahmetest'),
      b('b-3-boss', 'Boss 3', 'Das Board will nicht', 'Upload-Probleme eingrenzen.', 'Port, Kabel, Treiber, Boot-Taste', 'Fehlerszenarien', { boss: true }),
    ],
  },
  {
    nr: 4, titel: 'Gesicht', teil: 'b-gesicht', teilName: 'Gesicht',
    ziel: 'Buddy bekommt Augen, blinzelt und zeigt seine Stimmung.',
    missionen: [
      b('b-4-1', 'E 4.1', 'PWM: Helligkeit', 'Die Herz-LED atmen lassen.', 'PWM, Tastgrad', 'Messwert und Gerätenachweis'),
      b('b-4-2', 'E 4.2', 'Farben mischen', 'Mit der RGB-LED Stimmungsfarben mischen.', 'RGB-LED, gemeinsame Kathode oder Anode', 'Gerätenachweis'),
      b('b-4-3', 'E 4.3', 'Arrays und Bitmuster', 'Ein Auge als Bitmuster zeichnen.', 'Arrays, Bitmasken', 'Code-Puzzle'),
      b('b-4-4', 'E 4.4', 'Schieberegister', 'Acht LEDs mit drei Pins steuern.', '74HC595, serielle Bits', 'Gerätenachweis'),
      b('b-4-5', 'E 4.5', 'Bibliotheken', 'Eine Bibliothek installieren und ihr Beispiel nutzen.', 'Bibliotheken, Dokumentation', 'Gerätenachweis'),
      b('b-4-6', 'E 4.6', 'Pegel und Pegelwandler', 'Die LED-Matrix sicher ansteuern.', 'Logikpegel, 3,3 V gegen 5 V, Pegelwandler', 'Quiz und Gerätenachweis'),
      bau('b-4-bau', 'B 4', 'Gesicht', 'Augen auf der Matrix, Blinzeln, Stimmungslicht.', 'Alles aus Part 4', 'Abnahmetest'),
      b('b-4-boss', 'Boss 4', 'Die Matrix zeigt Müll', 'Fehler bei Pegel, Verkabelung und Bitreihenfolge finden.', 'Fehlersuche', 'Fehlerszenarien', { boss: true }),
    ],
  },
  {
    nr: 5, titel: 'Sensoren', teil: 'b-sinne', teilName: 'Sinne',
    ziel: 'Buddy merkt Nähe, Bewegung, Licht, Berührung, Lage und wer vor ihm steht.',
    missionen: [
      b('b-5-1', 'E 5.1', 'Analog messen', 'Licht und Poti mit dem ADC messen und kalibrieren.', 'ADC, Kalibrierung', 'Messprotokoll'),
      b('b-5-2', 'E 5.2', 'Berührung ohne Taster', 'Den Touch-Pin des ESP32 nutzen.', 'Kapazitive Berührung, Schwelle', 'Gerätenachweis'),
      b('b-5-3', 'E 5.3', 'UART', 'Verstehen, wie Buddy mit dem Computer spricht.', 'Serielle Übertragung, Baudrate', 'Quiz'),
      b('b-5-4', 'E 5.4', 'I²C: Der Lagesensor', 'Den GY-521 anschließen und auslesen.', 'I²C, Adressen, Scan', 'Gerätenachweis'),
      b('b-5-5', 'E 5.5', 'SPI: Wer ist da?', 'RFID-Karten lesen.', 'SPI, RC522', 'Gerätenachweis'),
      b('b-5-6', 'E 5.6', 'Nähe und Bewegung', 'Abstand und Bewegung messen, Bewegung per Interrupt.', 'Ultraschall, PIR, Spannungsteiler, Interrupt', 'Messwert'),
      bau('b-5-bau', 'B 5', 'Sinne', 'Buddy reagiert auf alle Sinne gleichzeitig.', 'Alles aus Part 5', 'Abnahmetest'),
      b('b-5-boss', 'Boss 5', 'Der Scan findet nichts', 'I²C- und Sensorfehler finden.', 'Fehlersuche', 'Fehlerszenarien', { boss: true }),
    ],
  },
  {
    nr: 6, titel: 'Bewegung', teil: 'b-kopf', teilName: 'Kopf',
    ziel: 'Buddys Kopf dreht sich zu dir, Töne geben ihm eine Stimme.',
    missionen: [
      b('b-6-1', 'E 6.1', 'Servo und Pulsbreite', 'Einen Servo auf einen Winkel stellen.', 'Pulsbreite, Servo', 'Messwert'),
      b('b-6-2', 'E 6.2', 'Stromspitzen', 'Neustarts durch den Servo verstehen und verhindern.', 'Brownout, Netzteilmodul, Puffer-Elko', 'Belastungstest'),
      b('b-6-3', 'E 6.3', 'Schrittmotor', 'Schritte zählen und vergleichen.', 'Schrittmotor, ULN2003', 'Gerätenachweis'),
      b('b-6-4', 'E 6.4', 'DC-Motor mit MOSFET', 'Einen Motor per PWM regeln.', 'MOSFET, Freilaufdiode, PWM', 'Messwert'),
      b('b-6-5', 'E 6.5', 'Töne', 'Melodien für Gefühle spielen.', 'Frequenz, passiver Summer', 'Gerätenachweis'),
      b('b-6-6', 'E 6.6', 'Nie wieder warten', 'Buddy macht mehrere Dinge gleichzeitig.', 'millis(), Zustandsautomat', 'Code-Puzzle'),
      bau('b-6-bau', 'B 6', 'Kopf', 'Buddy schaut dich an und nickt.', 'Alles aus Part 6', 'Abnahmetest'),
      b('b-6-boss', 'Boss 6', 'Neustart bei jeder Bewegung', 'Versorgungsfehler finden.', 'Fehlersuche', 'Fehlerszenarien', { boss: true }),
    ],
  },
  {
    nr: 7, titel: 'Energie', teil: 'b-schlaf', teilName: 'Akku und Schlaf',
    ziel: 'Buddy läuft am Akku, schläft ein und wacht bei Berührung auf.',
    missionen: [
      b('b-7-1', 'E 7.1', 'Löten lernen', 'Lötkolben einrichten und eine Übungsplatine löten.', 'Löten, Sicherheit, gute Lötstelle', 'Durchgangsprüfung'),
      b('b-7-2', 'E 7.2', 'Die Li-Ion-Zelle', 'Eine Zelle sicher prüfen und messen.', 'Spannungsfenster, Gefahren, mAh und Wh', 'Sicherheitsquiz und Messwert'),
      b('b-7-3', 'E 7.3', 'Laden mit Schutz', 'Das Lademodul anlöten und beobachten.', 'Schutzschaltung, Laden', 'Messwert'),
      b('b-7-4', 'E 7.4', 'Spannungsregler', 'Den Dropout eines Reglers messen.', 'LDO, Dropout', 'Messprotokoll'),
      b('b-7-5', 'E 7.5', 'Energiebudget', 'Strom wach und schlafend messen, Laufzeit vorhersagen.', 'Energiebudget, Strommessung', 'Rechenaufgaben'),
      b('b-7-6', 'E 7.6', 'Tiefschlaf und Aufwachen', 'Buddy schlafen legen und per Berührung wecken.', 'Deep Sleep, Wakeup, Akkustand', 'Gerätenachweis'),
      bau('b-7-bau', 'B 7', 'Schlaf', 'Buddy läuft am Akku und schläft, wenn niemand da ist.', 'Alles aus Part 7', 'Abnahmetest'),
      b('b-7-boss', 'Boss 7', 'Buddy wacht nicht mehr auf', 'Fehler in Versorgung und Schlaf finden.', 'Fehlersuche', 'Fehlerszenarien', { boss: true }),
    ],
  },
  {
    nr: 8, titel: 'Vernetzen', teil: 'b-funk', teilName: 'Funk',
    ziel: 'Buddy redet mit dem Handy und führt ein Tagebuch.',
    missionen: [
      b('b-8-1', 'E 8.1', 'WLAN', 'Buddy ins WLAN bringen, Passwort sicher ablegen.', 'Router, IP, 2,4 GHz, Zugangsdaten', 'Gerätenachweis'),
      b('b-8-2', 'E 8.2', 'Buddys Webseite', 'Buddy vom Handy aus steuern.', 'Client und Server, HTTP, JSON, HTML', 'Gerätenachweis'),
      b('b-8-3', 'E 8.3', 'MQTT', 'Ereignisse an einen Broker im Heimnetz senden.', 'MQTT, Broker, Terminal', 'Gerätenachweis'),
      b('b-8-4', 'E 8.4', 'Uhrzeit', 'Zeit per NTP und Echtzeituhr.', 'NTP, DS3231, Drift', 'Messwert'),
      b('b-8-5', 'E 8.5', 'Langzeitdaten', 'Ein Tagebuch im Flash speichern.', 'Dateisystem, Speicherplatz', 'Rechenaufgabe und Gerätenachweis'),
      b('b-8-6', 'E 8.6', 'Update und Sicherheit', 'Updates per WLAN und ein sicheres Heimnetz.', 'OTA, TLS, Gast-WLAN', 'Quiz und Gerätenachweis'),
      bau('b-8-bau', 'B 8', 'Tagebuch', 'Buddys Tagebuch auf dem Handy.', 'Alles aus Part 8', 'Abnahmetest'),
      b('b-8-boss', 'Boss 8', 'Das Dashboard bleibt leer', 'Netzwerk- und Datenfehler finden.', 'Fehlersuche', 'Fehlerszenarien', { boss: true }),
    ],
  },
  {
    nr: 9, titel: 'KI', teil: 'b-ki', teilName: 'KI',
    ziel: 'Buddy erkennt Streicheln, Schütteln und Hochheben, offline auf dem Gerät.',
    missionen: [
      b('b-9-1', 'E 9.1', 'Regel gegen Lernen', 'Wo eine feste Regel versagt.', 'Regel, Modell', 'Quiz und Gerätenachweis'),
      b('b-9-2', 'E 9.2', 'Daten sammeln', 'Gesten aufnehmen und beschriften.', 'Datensatz, Labels, CSV', 'Gerätenachweis'),
      b('b-9-3', 'E 9.3', 'Lernen auf dem Gerät', 'Gesten mit dem nächsten Nachbarn erkennen.', 'k-NN, Trefferquote', 'Messwert'),
      b('b-9-4', 'E 9.4', 'Ein kleines neuronales Netz', 'Ein Netz trainieren und auf den ESP32 laden.', 'Training, TinyML', 'Messwert'),
      b('b-9-5', 'E 9.5', 'Ist das fair?', 'Erkennt Buddy alle Generationen gleich gut?', 'Bias, Überanpassung, Konfusionsmatrix', 'Messprotokoll'),
      b('b-9-6', 'E 9.6', 'Was verlässt das Gerät?', 'Datenschutz prüfen.', 'Datenschutz, Cloud gegen offline', 'Quiz'),
      bau('b-9-bau', 'B 9', 'Gefühle', 'Erkannte Geste wird zu Buddys Stimmung.', 'Alles aus Part 9', 'Abnahmetest'),
      b('b-9-boss', 'Boss 9', 'Hochheben ist Schütteln', 'Fehler im Modell finden.', 'Fehlersuche', 'Fehlerszenarien', { boss: true }),
    ],
  },
  {
    nr: 10, titel: 'Finale', teil: 'b-gehaeuse', teilName: 'Gehäuse',
    ziel: 'Buddy zieht ins Gehäuse und bekommt deine eigene Erweiterung.',
    missionen: [
      b('b-10-1', 'E 10.1', 'Gesamtschaltplan', 'Alle Teile in einem Plan.', 'Schaltplan, Strombudget', 'Plan und Rechnung'),
      b('b-10-2', 'E 10.2', 'Lochraster planen', 'Das Layout auf Papier entwerfen.', 'Lochraster, Steckverbinder', 'Layout'),
      b('b-10-3', 'E 10.3', 'Löten und prüfen', 'Die Platine bestücken und vor dem Einschalten prüfen.', 'Durchgang, Kurzschluss', 'Durchgangsprüfung'),
      b('b-10-4', 'E 10.4', 'Gehäuse', 'Ein Gehäuse für Buddy bauen.', 'Sensoröffnungen, Wärme', 'Bestätigen'),
      b('b-10-5', 'E 10.5', 'Integrationstest', 'Alle Fähigkeiten prüfen.', 'Testplan, Fehlerprotokoll', 'Checkliste'),
      bau('b-10-bau', 'B 10', 'Buddy v1.0', 'Buddy im Gehäuse, dazu deine eigene Erweiterung.', 'Alles aus dem Kurs', 'Abschlussprüfung'),
      b('b-10-boss', 'Boss 10', 'Im Gehäuse geht nichts mehr', 'Probleme nach dem Einbau finden.', 'Fehlersuche', 'Fehlerszenarien', { boss: true }),
    ],
  },
];

export interface Kampagne {
  id: string;
  nr: number;
  titel: string;
  kurz: string;
  voraussetzung?: string;
  ueberschrift: string;   // große Überschrift auf der Kampagnenseite
  einstieg: string;       // ein Absatz darunter
  akte: Akt[];
}

export const KAMPAGNEN: Kampagne[] = [
  { id: 'buddy', nr: 0, titel: 'Road to Buddy', kurz: 'Von null Wissen zum eigenen KI-Roboter: Buddy bekommt Part für Part Herz, Gehirn, Gesicht, Sinne und eine KI.',
    ueberschrift: 'Bau Buddy, deinen eigenen KI-Roboter für den Schreibtisch.',
    einstieg: 'Du fängst bei null an: Was ist Spannung, wie leuchtet eine LED? Jeder Part baut ein Teil von Buddy. Erst kommen kurze Experimente, die je eine Sache zeigen, dann baust du das neue Teil an Buddy. Am Ende schaut er dich an, reagiert auf Berührung, läuft am Akku, redet mit deinem Handy und erkennt Gesten mit einer KI, die ohne Internet auf ihm selbst läuft.',
    akte: BUDDY },
];

// Erweiterungs-Parts nach dem Finale von Road to Buddy. Erscheinen auf der Startseite als Vorschau.
export const ERWEITERUNGEN = [
  { nr: 'X1', titel: 'Buddy fährt', kurz: 'Fahrgestell, Motoren und Regelung: Buddy folgt dir und hält an der Tischkante.' },
  { nr: 'X2', titel: 'Mehr Sinne', kurz: 'Neue Sensoren für Luft, Farben und Gesten in der Luft.' },
  { nr: 'X3', titel: 'Buddy spricht', kurz: 'Mikrofon und Lautsprecher: Buddy hört ein Weckwort.' },
  { nr: 'X4', titel: 'Buddy sieht', kurz: 'Eine Kamera und Bilderkennung auf dem Gerät.' },
  { nr: 'X5', titel: 'Buddy und das Zuhause', kurz: 'Raumklima melden und andere Geräte schalten.' },
];

/** Anzeigename einer Kampagne, z. B. für Brotkrumen. */
export const kampagnenName = (k: Kampagne): string => k.titel;

export const ALLE_MISSIONEN: Mission[] = KAMPAGNEN.flatMap((k) => k.akte.flatMap((a) => a.missionen));
export const missionenVon = (k: Kampagne): Mission[] => k.akte.flatMap((a) => a.missionen);

export function kampagneVon(missionId: string): Kampagne {
  return KAMPAGNEN.find((k) => k.akte.some((a) => a.missionen.some((x) => x.id === missionId))) ?? KAMPAGNEN[0];
}

export function aktVon(missionId: string): Akt | undefined {
  return kampagneVon(missionId).akte.find((a) => a.missionen.some((x) => x.id === missionId));
}

// Freischaltung innerhalb einer Kampagne: Die erste Mission jeder Kampagne ist immer offen.
export function vorherige(missionId: string): Mission | undefined {
  const liste = missionenVon(kampagneVon(missionId));
  const i = liste.findIndex((x) => x.id === missionId);
  return i > 0 ? liste[i - 1] : undefined;
}

export function naechste(missionId: string): Mission | undefined {
  const liste = missionenVon(kampagneVon(missionId));
  const i = liste.findIndex((x) => x.id === missionId);
  return i >= 0 && i < liste.length - 1 ? liste[i + 1] : undefined;
}

export const LEVEL = [
  // Schon gesammelte XP aus den archivierten Kursen zählen weiter. Die Stufen folgen grob den Parts von Road to Buddy (Grundwert etwa 5100 XP ohne Erstversuchs-Bonus).
  { ab: 0, name: 'Lehrling' },
  { ab: 400, name: 'Steckbrett-Pilot' },
  { ab: 850, name: 'Stromkreis-Kenner' },
  { ab: 1300, name: 'Bauteil-Profi' },
  { ab: 1750, name: 'Firmware-Schmied' },
  { ab: 2200, name: 'Pixel-Künstler' },
  { ab: 2650, name: 'Sensor-Tüftler' },
  { ab: 3100, name: 'Mechaniker' },
  { ab: 3550, name: 'Energiemeister' },
  { ab: 4000, name: 'Funker' },
  { ab: 4450, name: 'KI-Trainer' },
  { ab: 5000, name: 'Buddy-Hero' },        // Road to Buddy komplett
];
