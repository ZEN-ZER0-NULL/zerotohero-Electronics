# Entwurf: Kursstruktur „Experimente zuerst, dann Mini-Projekt“

Stand: 6. Dezember 2026 · Status: **Entwurf zur Abstimmung**. Es wird noch keine Mission umgeschrieben, bevor dieser Entwurf abgenickt ist.

## Kurzfassung

- Kampagne 1 wird von „ein großes Gerät, Teil für Teil“ auf **13 Akte nach Themen plus ein Abschlussprojekt** umgestellt.
- Jeder Akt hat dieselbe Form: **3 bis 6 Experimente** (je ein Konzept), danach **ein Mini-Projekt** (1 bis 2 h), das nur diese Konzepte kombiniert, danach (wie bisher) ein **Boss** zur Fehlersuche.
- Die Türklingel mit Kamera wird zum **Abschlussprojekt** am Ende. Ihre Kamera- und Integrationsmissionen wandern dorthin (Empfehlung, Entscheidung offen, siehe unten).
- Bilanz: Alle **58 bestehenden Missionen** von Kampagne 1 bleiben erhalten. **30 behalten**, **10 umetikettieren**, **14 vorziehen oder verschieben**, **4 teilen**, dazu **36 neue Einträge** (davon 4 aus Teilungen mit vorhandenem Inhalt, also **32 neu zu schreiben**). Neu: **94 Missionen** statt 58.
- **Plattform (bestätigt):** ESP32 als Basis-Mikrocontroller in allen Akten (ESP32-DevKit), ESP32-CAM erst im Abschlussprojekt.
- Kampagne 2 (Fahrroboter) ist schon fast durchgehend experimentell aufgebaut. Sie bekommt nur Kennzeichnung und neue Querverweise.

## 1. Begründung

**Antwort:** Angeleitete Experimente im Wechsel mit kurzen Anwendungsprojekten passen besser zur Studienlage als ein großes Projekt, an dem alles gelernt wird.

- Unangeleitetes Entdecken schneidet schlechter ab als explizite Instruktion (d = −0,38). *Angeleitetes* Entdecken (mit Aufgabenstruktur, Erklärungen, Rückmeldung) schneidet besser ab als andere Unterrichtsformen (d = +0,30). Meta-Analyse über 164 Studien. [Belegt: Alfieri et al. 2011]
- Anfänger werden bei vielen neuen Elementen gleichzeitig überlastet (Arbeitsgedächtnis). Minimal angeleitete Ansätze sind für Novizen deshalb weniger wirksam. [Belegt: Kirschner, Sweller & Clark 2006, Übersichtsartikel, kein systematisches Review]
- Daraus folgt für den Kurs: Ein Experiment isoliert **ein** Konzept. Ein Mini-Projekt kombiniert nur bekannte Konzepte. Das große Gerät kommt erst, wenn alle Teile einzeln geübt sind.
- Schwächen der Studienlage: Die Studien stammen überwiegend aus Schule und Hochschule (Mathe, Naturwissenschaften) und messen meist kurzfristig. Zu Elektronik- oder Maker-Kursen für Erwachsene im Selbststudium gibt es kaum belastbare Daten. [Nicht verifizierbar für diese Zielgruppe]
- Dass kurze Projekte direkt nach den Experimenten die Motivation halten, ist plausibel, aber in dieser Form nicht quantifiziert. [Trainingswissen]

## 2. Bausteine

| Art | Kennung | Form | Dauer (Ziel) |
| --- | --- | --- | --- |
| **Experiment** | `E 3.4` | Vorhersage → Aufbau → Messung → Erklärung. Genau ein neues Konzept. Prüfung wie bisher (Quiz, Rechnen, Messwert, Gerätenachweis). | 20 bis 45 min |
| **Mini-Projekt** | `Projekt 3` | Anforderung → eigene Schaltplanskizze → Aufbau → Abnahmetest. Keine neue Theorie, höchstens ein kleines Zusatzdetail. | 1 bis 2 h |
| **Boss** | `Boss 3` | Fehlersuche wie bisher, nur mit Inhalten des Akts. | 20 bis 40 min |
| **Abschluss** | `F.1` … | Großes Gerät aus allen Akten. | mehrere Abende |

Regel für die Länge: Keine Mission soll mehr als etwa doppelt so lang sein wie die Missionen in Akt 1 (dort 50 bis 130 Zeilen MDX). Deshalb werden 6.3, 6.4, 7.3 und 8.4 (358 bis 436 Zeilen) geteilt.

## 3. Neue Struktur von Kampagne 1

Legende Spalte „Aktion“:
**behalten** = Inhalt bleibt, nur neue Nummer · **umetikettieren** = Inhalt bleibt, Einleitung und Klingel-Bezug werden neutral · **vorziehen/verschieben** = Mission wandert in einen anderen Akt · **teilen** = Mission wird in Experiment und Projekt- bzw. Abschlussteil zerlegt · **NEU** = neu zu schreiben.

IDs ändern sich nie (der gespeicherte Fortschritt hängt daran). Bei Teilungen behält der **erste Teil** die alte ID. Neue Missionen bekommen sprechende IDs.

### Akt 0: Basislager (Werkzeug und Sicherheit)

| Neu | ID | Titel | Aktion |
| --- | --- | --- | --- |
| 0.1 | `m-0-1` | Der Weg | umetikettieren: Kursweg und Abschlussprojekt statt nur Klingel |
| 0.2 | `m-0-2` | Sicherheit | behalten |
| 0.3 | `m-0-3` | Das Steckbrett | behalten |
| 0.4 | `m-0-4` | Das Multimeter | behalten |

### Akt 1: Der Stromkreis

| Neu | ID | Titel | Aktion |
| --- | --- | --- | --- |
| E 1.1 | `m-1-1` | Erster Stromkreis | behalten |
| E 1.2 | `m-1-schaltplan` | Schaltzeichen und Schaltpläne lesen | **NEU** (Lücke aus Kursprüfung) |
| E 1.3 | `m-1-2` | Masse und Bezugspunkt (Maschenregel) | behalten |
| E 1.4 | `m-1-3` | Ohmsches Gesetz | behalten |
| E 1.5 | `m-1-7` | Der Taster | vorziehen, umetikettieren |
| Projekt 1 | `m-1-8` | Der Summer-Knopf (bisher Klingel v0) | umetikettieren |
| Boss 1 | `m-1-boss` | Die LED bleibt dunkel | behalten |

### Akt 2: Schaltungen berechnen

| Neu | ID | Titel | Aktion |
| --- | --- | --- | --- |
| E 2.1 | `m-1-4` | Reihe und parallel | verschieben |
| E 2.2 | `m-1-knoten` | Der Strom teilt sich: Knotenregel | **NEU** (Ströme in Zweigen messen) |
| E 2.3 | `m-1-5` | Spannungsteiler | verschieben, umetikettieren |
| E 2.4 | `m-1-6` | Leistung und Wärme | verschieben |
| E 2.5 | `m-1-diode` | Die Diode: Durchlassrichtung, Flussspannung, Verpolschutz | **NEU** |
| Projekt 2 | `m-p-polaritaet` | Polaritätsprüfer mit zwei LEDs | **NEU** |
| Boss 2 | `m-b-messfehler` | Das Multimeter lügt (falsche Buchse, Bürdenspannung, belasteter Teiler) | **NEU** |

### Akt 3: Der Mikrocontroller

| Neu | ID | Titel | Aktion |
| --- | --- | --- | --- |
| E 3.1 | `m-2-1` | Erstes Leben | behalten |
| E 3.2 | `m-2-2` | Hallo, Welt | behalten |
| E 3.3 | `m-2-binaer` | Binär, Hex und Logik | **NEU** (vor Programmieren I, Lücke aus Kursprüfung) |
| E 3.4 | `m-2-3` | Programmieren I | behalten |
| E 3.5 | `m-2-4` | Programmieren II | umetikettieren (Blinkmuster statt Klingelmuster) |
| E 3.6 | `m-2-arrays` | Programmieren III: Arrays, Bibliotheken, Struktur | **NEU** (Lücke vor HTTPS) |
| Projekt 3 | `m-p-morse` | Morse-Blinker: Text über die serielle Schnittstelle, Morsecode auf der LED | **NEU** |
| Boss 3 | `m-2-boss` | Das Board startet nicht | behalten |

Hinweis: Akt 3 hat 6 Experimente. 3.1 und 3.2 sind kurz, deshalb vertretbar.

### Akt 4: Ein- und Ausgänge

| Neu | ID | Titel | Aktion |
| --- | --- | --- | --- |
| E 4.1 | `m-2-5` | Ausgang | behalten |
| E 4.2 | `m-2-6` | Eingang | umetikettieren |
| E 4.3 | `m-2-7` | Entprellen | behalten |
| E 4.4 | `m-2-8` | Interrupts | behalten |
| E 4.5 | `m-2-db` | Das Datenblatt | behalten |
| Projekt 4 | `m-p-reaktion` | Reaktionstester (LED, Taster, Interrupt, `millis()`) | **NEU** |
| Boss 4 | `m-b-taster` | Der Taster spinnt (schwebender Eingang, Prellen, falscher Pin) | **NEU** |

### Akt 5: Analog, Schalten, Bewegen

| Neu | ID | Titel | Aktion |
| --- | --- | --- | --- |
| E 5.1 | `m-5-adc` | Analog messen: ADC mit Poti und Fotowiderstand | **NEU** (ADC-Grundlagen aus 6.4 herausgelöst) |
| E 5.2 | `m-4-5` | Transistor und PWM | vorziehen, umetikettieren (Steckbrett-LED statt Kamera-Blitz; Blitz-Teil wandert nach F.3) |
| E 5.3 | `m-7-1` | MOSFET | vorziehen |
| E 5.4 | `m-5-relais` | Relais und Freilaufdiode | **NEU** (Lücke aus Kursprüfung) |
| E 5.5 | `m-5-servo` | Servo: Pulsbreite und Versorgung | **NEU** (Lücke aus Kursprüfung, Vorbereitung Roboterarm) |
| Projekt 5 | `m-p-nachtlicht` | Nachtlicht mit Dimmer (Fotowiderstand → ADC → PWM → MOSFET → LED-Streifen) | **NEU** |
| Boss 5 | `m-b-last` | Die Last zuckt (schwebendes Gate, fehlende Freilaufdiode, Servo-Brownout) | **NEU** |

### Akt 6: Löten und Sensoren am Bus

| Neu | ID | Titel | Aktion |
| --- | --- | --- | --- |
| E 6.1 | `m-8-1` | Löten: Übungsplatine und Stiftleisten | **vorziehen** aus 8.1 (erste Lötstelle jetzt hier, nicht mehr am Li-Ion-Lademodul) |
| E 6.2 | `m-6-i2c` | I²C: Adressen, Pull-ups, Scanner, Temperatur-/Feuchtesensor | **NEU** |
| E 6.3 | `m-6-spi` | SPI: Display oder SD-Karte | **NEU** |
| E 6.4 | `m-6-uart` | UART zwischen zwei Geräten (TX/RX kreuzen, Pegel) | **NEU** |
| Projekt 6 | `m-p-pflanze1` | Pflanzenwächter v1: Bodenfeuchte, Licht, Anzeige (offline) | **NEU** |
| Boss 6 | `m-b-bus` | Der Sensor schweigt (Adresse, Pull-ups, vertauschte Leitungen) | **NEU** |

Warum Löten hier: Viele Sensor- und Displaymodule werden ohne eingelötete Stiftleisten geliefert. Damit liegt die Übungsplatine vor der ersten „echten“ Lötstelle und weit vor dem Lademodul der Li-Ion-Zelle. [Fachquelle: übliche Lieferform von Breakout-Modulen; im Einzelfall vom Händler abhängig]

### Akt 7: Ins Netz

| Neu | ID | Titel | Aktion |
| --- | --- | --- | --- |
| E 7.1 | `m-3-1` | Ins WLAN | behalten |
| E 7.2 | `m-3-2` | Was eine API ist | behalten |
| E 7.3 | `m-3-3` | Verschlüsselt (HTTPS) | behalten |
| E 7.4 | `m-3-4` | Geheimnisse | behalten |
| E 7.5 | `m-7-mqtt` | MQTT: Publish und Subscribe | **NEU** |
| Projekt 7 | `m-3-5` | Tür- und Fenstermelder: Reedkontakt schickt Nachricht nach Telegram oder Discord | umetikettieren (Reedkontakt statt Klingelknopf; Webhook/Bot-Teil bleibt) |
| Boss 7 | `m-3-boss` | Die Nachricht kommt nie an | behalten |

### Akt 8: Daten und Wartung

| Neu | ID | Titel | Aktion |
| --- | --- | --- | --- |
| E 8.1 | `m-8-daten` | Langzeitdaten: Zeitstempel, Puffern, Speichern | **NEU** |
| E 8.2 | `m-8-dashboard` | Ein Dashboard für Messreihen | **NEU** (Werkzeug noch offen, z. B. Node-RED, Grafana oder Home Assistant) |
| E 8.3 | `m-8-ota` | Updates über WLAN (OTA) | **NEU** |
| E 8.4 | `m-8-sicherheit` | IoT-Sicherheit: Passwörter, Updates, eigenes Netz, Bedrohungsmodell | **NEU** (Grundlage z. B. ETSI EN 303 645 [Fachquelle]) |
| Projekt 8 | `m-p-pflanze2` | Pflanzenwächter v2: MQTT, Dashboard, OTA | **NEU** |
| Boss 8 | `m-b-daten` | Lücken im Diagramm (Zeit, Verbindungsabbruch, Puffer voll) | **NEU** |

### Akt 9: Energie

| Neu | ID | Titel | Aktion |
| --- | --- | --- | --- |
| E 9.1 | `m-5-1` | Energie gegen Leistung | behalten |
| E 9.2 | `m-5-2` | Die 18650-Zelle | behalten |
| E 9.3 | `m-5-loeten` | Lötstellen an Lademodul und Wandler | umetikettieren (jetzt zweite Lötarbeit, Übungsteil kürzen und auf 6.1 verweisen) |
| E 9.4 | `m-5-3` | Laden | behalten |
| E 9.5 | `m-5-4` | Spannung wandeln | umetikettieren |
| E 9.6 | `m-5-5` | Puffern | umetikettieren (WLAN-Sendespitzen statt Kamera als Last) |
| Projekt 9 | `m-p-akku` | Pflanzenwächter kabellos | **NEU** |
| Boss 9 | `m-5-boss` | Läuft nur mit vollem Akku | behalten |

### Akt 10: Schlaf

| Neu | ID | Titel | Aktion |
| --- | --- | --- | --- |
| E 10.1 | `m-6-1` | Das Budget | umetikettieren (allgemeines Gerät statt Klingel) |
| E 10.2 | `m-6-2` | Strom messen | behalten |
| E 10.3 | `m-6-3` | Tiefschlaf und Weckquellen | **teilen**: Experiment (Timer- und Pin-Wecken, RTC-Pins, Pins festhalten). Klingel-Teil → F.7 |
| E 10.4 | `m-6-4` | Akkuspannung messen und kalibrieren | **teilen**: Experiment (Teiler, ADC2 und WLAN, Kalibrierung). Klingel-Teil → F.8. ADC-Grundlagen → E 5.1 |
| E 10.5 | `m-6-5` | Die Enttäuschung | behalten |
| Projekt 10 | `m-p-briefkasten` | Briefkastenmelder: Klappe weckt, Nachricht mit Akkustand | **NEU** |
| Boss 10 | `m-6-boss` | Akku nach wenigen Tagen leer | behalten |

### Akt 11: Ruhestrom null

| Neu | ID | Titel | Aktion |
| --- | --- | --- | --- |
| E 11.1 | `m-7-2` | Selbsthaltung | behalten |
| E 11.2 | `m-7-3` | Ablauf mit Selbstabschaltung | **teilen**: Experiment (messen, senden, ausschalten, Zeitgrenze, Fehlerfälle) am Steckbrett. Klingel v4 → F.9 |
| E 11.3 | `m-7-4` | Null-Ampere | behalten (Vergleich mit E 10.5) |
| Projekt 11 | `m-p-leck` | Leckmelder: Wasser schließt den Kontakt, Gerät schaltet sich ein, meldet und aus | **NEU** |
| Boss 11 | `m-b-ruhestrom` | Schaltet sich nicht ab | **NEU** |

### Akt 12: Vom Steckbrett zum Gerät

| Neu | ID | Titel | Aktion |
| --- | --- | --- | --- |
| E 12.1 | `m-8-2` | Lochraster | behalten |
| E 12.2 | `m-8-3` | Gehäuse | umetikettieren (allgemein; Kamerafenster und Klingelknopf → F.10) |
| E 12.3 | `m-8-4` | Funkreichweite am Montageort (RSSI) | **teilen**: Experiment. Fertige Klingel-Firmware → F.10 |
| Projekt 12 | `m-p-umzug` | Umzug: Briefkasten- oder Leckmelder auf Lochraster ins Gehäuse | **NEU** |

### Finale: Abschlussprojekt Türklingel mit Kamera

| Neu | ID | Titel | Aktion |
| --- | --- | --- | --- |
| F.1 | `m-4-1` | Wechsel auf ESP32-CAM | verschieben |
| F.2 | `m-4-2` | Pixel und Bytes | verschieben |
| F.3 | `m-4-3` | Erstes Foto und Blitz | verschieben, Blitz-Teil aus `m-4-5` ergänzen |
| F.4 | `m-4-4` | Foto verschicken | verschieben |
| F.5 | `m-4-6` | Klingel v1 am USB-Kabel | verschieben |
| F.6 | `m-4-boss` | Reset beim Einschalten der Kamera | verschieben |
| F.7 | `m-f-schlaf` | Die Klingel schläft (v2) | aus `m-6-3` geteilt |
| F.8 | `m-f-akkustand` | Akkustand mitschicken | aus `m-6-4` geteilt |
| F.9 | `m-f-firmware` | Klingel v4 mit Selbsthaltung | aus `m-7-3` geteilt |
| F.10 | `m-f-montage` | Fertige Firmware, Gehäuse mit Kamerafenster, Montageort | aus `m-8-4` und `m-8-3` geteilt |
| F.11 | `m-8-5` | Inbetriebnahme und Datenschutz | verschieben |

## 4. Abdeckung der Lücken aus der Kursprüfung

| Lücke | Wo jetzt |
| --- | --- |
| Schaltzeichen und Schaltpläne lesen | E 1.2 |
| Knotenregel | E 2.2 |
| Diode | E 2.5 (und Freilaufdiode in E 5.4) |
| Binär, Hex, Logik vor Programmieren I | E 3.3 |
| Arrays, Bibliotheken, Struktur vor HTTPS | E 3.6 (HTTPS erst in E 7.3) |
| Relais, Servo | E 5.4, E 5.5 |
| Übungsplatine vor erster Lötstelle am Li-Ion-Lademodul | E 6.1 vor E 9.3 |
| Überlange Missionen 6.3, 6.4, 7.3, 8.4 | geteilt in Experiment und Abschlussteil |
| I²C, SPI, UART | Akt 6 |
| MQTT, Langzeitdaten, Dashboard, OTA, IoT-Sicherheit | E 7.5, Akt 8 |
| Klingel als einziges Projekt | 12 Mini-Projekte, Klingel als Abschluss |

## 5. Bilanz

| | Anzahl |
| --- | ---: |
| Bestehende Missionen Kampagne 1 | 58 |
| davon behalten | 30 |
| davon umetikettieren (am selben Platz) | 10 |
| davon vorziehen oder verschieben (3 davon zusätzlich umetikettiert) | 14 |
| davon teilen | 4 |
| Neue Einträge | 36 |
| davon aus Teilungen (Inhalt vorhanden) | 4 |
| davon wirklich neu zu schreiben | 32 (16 Experimente, 10 Mini-Projekte, 6 Bosse) |
| **Missionen Kampagne 1 neu** | **94** |

Die 32 neuen Missionen sind der Hauptaufwand. Vorschlag für die Reihenfolge beim Schreiben:

1. **Pflicht-Experimente** (schließen Lücken): `m-1-schaltplan`, `m-1-knoten`, `m-1-diode`, `m-2-binaer`, `m-2-arrays`, `m-5-adc`, `m-5-relais`, `m-5-servo`.
2. **Teilungen und Umetikettierungen** der bestehenden Missionen, damit der Kurs sofort in der neuen Reihenfolge spielbar ist.
3. **Mini-Projekte** Akt 1 bis 7.
4. **IoT-Teil**: `m-6-i2c`, `m-6-spi`, `m-6-uart`, `m-7-mqtt`, Akt 8.
5. **Neue Bosse** (bis dahin kann ein Akt ohne Boss enden).

## 6. Kampagne 2: Der Fahrroboter

Die Roboter-Missionen sind bereits fast alle Experimente mit Messung (z. B. Anlaufstrom, Encoder, Regler im Simulator). Änderungen:

- Kennzeichnung als E, Projekt oder Boss nach demselben Schema. Kurze Projekte gibt es dort faktisch schon: `r-2-4` Lenken, `r-3-4` Rechtzeitig halten, `r-4-4` Einstellen, `r-5-4` Gleich schnell, `r-6-2` Fernbedienung. Diese werden als Projekte gekennzeichnet.
- Die Voraussetzungen in `kampagne.ts` und `r-0-1` nennen alte Nummern (4.5, 6.4). Sie werden auf die neuen Nummern umgestellt (E 5.1, E 5.2, Akt 9, E 10.4).
- `r-3-1` verweist auf den ADC aus 6.4; neu ist das E 5.1.
- Der Servo aus E 5.5 ist zusätzlich die Grundlage für die geplante Kampagne „Roboterarm“.

## 7. Technische Folgen (für die Umsetzung, noch nicht gemacht)

- **IDs bleiben stabil.** Neue Missionen bekommen neue IDs, bei Teilungen behält der erste Teil die alte ID.
- **Datenmodell:** `Mission` bekommt ein Feld `art: 'experiment' | 'projekt' | 'boss' | 'abschluss'`; die Anzeige-Nummer (`nr`) folgt dem Schema `E 3.4`, `Projekt 3`, `Boss 3`, `F.1`.
- **Freischaltung:** `vorherige()` schaltet linear frei. Wer schon weit ist, hätte durch eingefügte neue Missionen plötzlich eine gesperrte Lücke. Vorschlag: Neue Missionen gelten als offen, wenn eine spätere Mission schon erledigt ist (oder Freischaltung pro Akt statt pro Mission).
- **Startseite:** Die Klingel, die sich Akt für Akt füllt (`teil`-Schlüssel), passt nicht mehr. Vorschlag: Akt-Abzeichen für die Akte 0 bis 12, die Klingel füllt sich erst im Finale.
- **XP und Level** (`LEVEL`) müssen auf 94 Missionen neu verteilt werden; Levelnamen mit „Klingel“ ersetzen.
- **Einkaufsliste** (`teile.ts`) bekommt neue Teile: Dioden (z. B. 1N4148, 1N4007), Relaismodul, Servo (z. B. SG90), Fotowiderstand, Poti, I²C-Sensor (z. B. für Temperatur und Feuchte), kleines I²C- oder SPI-Display, kapazitiver Bodenfeuchtesensor, Reedkontakt mit Magnet, USB-Seriell-Adapter.
- **Firmware-Ordner** heißen nach den alten Akten (`akt-4-auge` …). Umbenennen erst, wenn die Struktur steht.
- **README** und Lehrplan-Tabelle werden danach angepasst.

## 8. Offene Entscheidungen

1. **Abschlussprojekt:** Türklingel mit Kamera (Empfehlung: Inhalt für 11 Missionen existiert schon, deckt fast alle Akte ab) oder Pflanzenwächter als Abschluss und Klingel als eigene Zusatzkampagne.
2. **Dashboard-Werkzeug** für Akt 8 (Node-RED, Grafana oder Home Assistant).
3. Sollen neue Bosse Pflicht sein, oder darf ein Akt vorerst ohne Boss enden?

## Quellen

- Alfieri, L., Brooks, P. J., Aldrich, N. J. & Tenenbaum, H. R. (2011). Does discovery-based instruction enhance learning? *Journal of Educational Psychology*, 103(1), 1–18. https://doi.org/10.1037/a0021017 (Volltext: https://www.fisme.science.uu.nl/publicaties/literatuur/2011_alfieri_discovery_learning.pdf)
- Kirschner, P. A., Sweller, J. & Clark, R. E. (2006). Why minimal guidance during instruction does not work. *Educational Psychologist*, 41(2), 75–86. https://doi.org/10.1207/s15326985ep4102_1
- ETSI EN 303 645: Cyber Security for Consumer Internet of Things: Baseline Requirements. https://www.etsi.org/deliver/etsi_en/303600_303699/303645/ [Fachquelle, Norm]
