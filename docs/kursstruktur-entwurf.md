# Entwurf: Kursstruktur „Experimente zuerst, dann Mini-Projekt“

Stand: 6. Dezember 2026 · Status: **Entwurf zur Abstimmung**. Es wird noch keine Mission umgeschrieben, bevor dieser Entwurf abgenickt ist.

## Kurzfassung

- Kampagne 1 wird von „ein großes Gerät, Teil für Teil“ auf **14 Akte nach Themen plus ein Abschlussprojekt** umgestellt.
- Jeder Akt hat dieselbe Form: **3 bis 6 Experimente** (je ein Konzept), danach **ein Mini-Projekt** (1 bis 2 h), das nur diese Konzepte kombiniert, danach (wie bisher) ein **Boss** zur Fehlersuche.
- **Plattform (bestätigt):** Der ESP32 ist von Anfang an die einzige Basis. Schon in Akt 1 und 2 liefert das ESP32-DevKit am USB-Kabel die Spannung (3V3-Pin), dann braucht es keinen Batteriehalter. Programmiert wird ab Akt 3. Die ESP32-CAM kommt erst im Abschlussprojekt.
- **Bauteile:** Die Experimente nutzen bevorzugt gängige Einsteiger-Bauteile (Sensoren, Anzeigen, Motoren, wie sie in typischen Starter-Sortimenten stecken). Teile, die nicht direkt mit 3,3 V funktionieren, sind gekennzeichnet (Abschnitt 6).
- Die Türklingel mit Kamera wird zum **Abschlussprojekt** (Empfehlung, Entscheidung offen).
- Bilanz: Alle **58 bestehenden Missionen** von Kampagne 1 bleiben erhalten (27 behalten, 13 umetikettieren, 14 verschieben, 4 teilen). Dazu **42 neue Einträge**, davon 4 aus Teilungen, also **38 neu zu schreiben**. Neu: **100 Missionen** statt 58.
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
**behalten** = Inhalt bleibt, nur neue Nummer · **umetikettieren** = Inhalt bleibt, Einleitung, Klingel-Bezug oder Bauteil werden angepasst · **vorziehen/verschieben** = Mission wandert in einen anderen Akt · **teilen** = Mission wird in Experiment und Projekt- bzw. Abschlussteil zerlegt · **NEU** = neu zu schreiben.

Spalte „Bauteile“: was gebraucht wird, außer Steckbrett, Steckbrücken, Multimeter und ESP32 (immer dabei). ⚠ = nicht direkt 3,3-V-tauglich, siehe Abschnitt 6.

IDs ändern sich nie (der gespeicherte Fortschritt hängt daran). Bei Teilungen behält der **erste Teil** die alte ID. Neue Missionen bekommen sprechende IDs.

### Akt 0: Basislager (Werkzeug und Sicherheit)

| Neu | ID | Titel | Aktion | Bauteile |
| --- | --- | --- | --- | --- |
| 0.1 | `m-0-1` | Der Weg | umetikettieren: Kursweg und Abschlussprojekt statt nur Klingel | – |
| 0.2 | `m-0-2` | Sicherheit | behalten | – |
| 0.3 | `m-0-3` | Das Steckbrett | behalten | – |
| 0.4 | `m-0-4` | Das Multimeter | behalten | 9-V-Blockbatterie |

### Akt 1: Der Stromkreis

Spannungsquelle: das ESP32-DevKit am USB-Kabel, Abgriff am 3V3-Pin (noch ohne Programm).

Aufbau-Hinweis ab Akt 1: Viele DevKits (vor allem die 38-Pin-Varianten) sind so breit, dass auf einem Steckbrett neben einer Pinreihe kein Loch frei bleibt. Lösung: zwei Steckbretter nebeneinander, die mittlere Versorgungsschiene abziehen, das Board über die Fuge stecken. Dann hat jede Pinreihe ihre eigene Steckbretthälfte mit freien Löchern. Alternative: ein Erweiterungsboard (Expansion Board) passend zur Pinzahl des DevKits mit Schraub- oder Stiftklemmen. Gehört in E 1.1 und in die Hardwareliste (zwei Steckbretter statt einem, Erweiterungsboard optional).

| Neu | ID | Titel | Aktion | Bauteile |
| --- | --- | --- | --- | --- |
| E 1.1 | `m-1-1` | Erster Stromkreis | umetikettieren (3V3-Pin des ESP32 statt 2 × AA) | LED, 220 Ω |
| E 1.2 | `m-1-schaltplan` | Schaltzeichen und Schaltpläne lesen | **NEU** | LEDs, Widerstände |
| E 1.3 | `m-1-2` | Masse und Bezugspunkt (Maschenregel) | behalten | Widerstände |
| E 1.4 | `m-1-3` | Ohmsches Gesetz | behalten | LED, Widerstände |
| E 1.5 | `m-1-7` | Taster und Schalter | vorziehen, umetikettieren (zusätzlich Neigungsschalter) | Taster, Neigungsschalter |
| Projekt 1 | `m-1-8` | Der Summer-Knopf (bisher Klingel v0) | umetikettieren | aktiver Summer, Taster |
| Boss 1 | `m-1-boss` | Die LED bleibt dunkel | behalten | – |

### Akt 2: Schaltungen berechnen

| Neu | ID | Titel | Aktion | Bauteile |
| --- | --- | --- | --- | --- |
| E 2.1 | `m-1-4` | Reihe und parallel | verschieben | Widerstände |
| E 2.2 | `m-1-knoten` | Der Strom teilt sich: Knotenregel | **NEU** (Ströme in Zweigen messen) | Widerstände, LEDs |
| E 2.3 | `m-1-5` | Spannungsteiler | verschieben, umetikettieren (zusätzlich veränderlicher Teiler) | Widerstände, Fotowiderstand, Thermistor |
| E 2.4 | `m-1-6` | Leistung und Wärme | verschieben | Widerstände |
| E 2.5 | `m-1-diode` | Die Diode: Durchlassrichtung, Flussspannung, Verpolschutz | **NEU** (Flussspannung von fünf LED-Farben vergleichen) | Gleichrichterdiode (z. B. 1N4007), LEDs in 5 Farben |
| Projekt 2 | `m-p-polaritaet` | Polaritätsprüfer mit zwei LEDs | **NEU** | 2 LEDs, Widerstand, 9-V-Block |
| Boss 2 | `m-b-messfehler` | Das Multimeter lügt (falsche Buchse, Bürdenspannung, belasteter Teiler) | **NEU** | – |

### Akt 3: Der Mikrocontroller

| Neu | ID | Titel | Aktion | Bauteile |
| --- | --- | --- | --- | --- |
| E 3.1 | `m-2-1` | Erstes Leben | behalten | – |
| E 3.2 | `m-2-2` | Hallo, Welt | behalten | – |
| E 3.3 | `m-2-binaer` | Binär, Hex und Logik | **NEU** (vor Programmieren I; 8 LEDs zeigen ein Byte) | 8 LEDs, Widerstände |
| E 3.4 | `m-2-3` | Programmieren I | behalten | LED |
| E 3.5 | `m-2-4` | Programmieren II | umetikettieren (Blinkmuster statt Klingelmuster) | LED |
| E 3.6 | `m-2-arrays` | Programmieren III: Arrays, Bibliotheken, Struktur | **NEU** (Ziffernmuster einer 7-Segment-Anzeige als Array) | 1-stellige 7-Segment-Anzeige, Widerstände |
| Projekt 3 | `m-p-morse` | Morse-Sender: Text über die serielle Schnittstelle, Morsecode als Licht und Ton | **NEU** | LED, passiver Summer |
| Boss 3 | `m-2-boss` | Das Board startet nicht | behalten | – |

Hinweis: Akt 3 hat 6 Experimente. 3.1 und 3.2 sind kurz, deshalb vertretbar.

### Akt 4: Ein- und Ausgänge

| Neu | ID | Titel | Aktion | Bauteile |
| --- | --- | --- | --- | --- |
| E 4.1 | `m-2-5` | Ausgang | behalten, optional RGB-LED mischen | LED, RGB-LED |
| E 4.2 | `m-2-6` | Eingang | umetikettieren | Taster, 1 MΩ (schwebender Eingang) |
| E 4.3 | `m-2-7` | Entprellen | behalten, optional RC-Entprellung zum Vergleich | Taster, 100 nF |
| E 4.4 | `m-2-8` | Interrupts | umetikettieren (zweiter Teil: Drehgeber per Interrupt auswerten) | Taster, Drehgeber-Modul |
| E 4.5 | `m-2-db` | Das Datenblatt | behalten | – |
| E 4.6 | `m-4-multiplex` | Viele Anzeigen, wenige Pins: Multiplexen | **NEU** | 4-stellige 7-Segment-Anzeige, Matrix-Tastatur 4 × 4 |
| Projekt 4 | `m-p-zahlenschloss` | Zahlenschloss: Code eintippen, Anzeige, Ton | **NEU** | Matrix-Tastatur, 4-stellige Anzeige, passiver Summer |
| Boss 4 | `m-b-taster` | Der Taster spinnt (schwebender Eingang, Prellen, falscher Pin) | **NEU** | – |

### Akt 5: Analog messen und Lasten schalten

| Neu | ID | Titel | Aktion | Bauteile |
| --- | --- | --- | --- | --- |
| E 5.1 | `m-5-adc` | Analog messen: der ADC | **NEU** (ADC-Grundlagen aus 6.4 herausgelöst) | Potentiometer 10 kΩ, Joystick-Modul (zwei Achsen), Fotowiderstand, Thermistor |
| E 5.2 | `m-4-5` | Transistor und PWM | vorziehen, umetikettieren (Steckbrett-LED statt Kamera-Blitz; Blitz-Teil wandert nach F.3) | NPN-Transistor, LEDs |
| E 5.3 | `m-7-1` | MOSFET | vorziehen | Logic-Level-MOSFET |
| E 5.4 | `m-5-relais` | Relais und Freilaufdiode: Lüftermotor über Relais schalten | **NEU** | 5-V-Relais, NPN-Transistor, Gleichrichterdiode, Motor mit Lüfterflügel |
| Projekt 5 | `m-p-nachtlicht` | Nachtlicht mit Klatschschalter und Hitzeschutz (Helligkeit → ADC → PWM → MOSFET; Thermistor dimmt bei Überhitzung) | **NEU** | Fotowiderstand, Schallsensor-Modul, Thermistor, MOSFET, LEDs |
| Boss 5 | `m-b-last` | Die Last zuckt (schwebendes Gate, fehlende Freilaufdiode) | **NEU** | – |

### Akt 6: Bewegung (neu)

| Neu | ID | Titel | Aktion | Bauteile |
| --- | --- | --- | --- | --- |
| E 6.1 | `m-5-servo` | Servo: Pulsbreite und Versorgung | **NEU** (Lücke aus Kursprüfung, Vorbereitung Roboterarm) | Servo SG90, 5-V-Versorgung |
| E 6.2 | `m-5-gleichstrom` | Gleichstrommotor und H-Brücke | **NEU** (Grundlage für Kampagne 2) | kleiner Gleichstrommotor mit Lüfterflügel, L293D ⚠ |
| E 6.3 | `m-5-schritt` | Schrittmotor: Schritt für Schritt | **NEU** | Schrittmotor 28BYJ-48, Treiber ULN2003 |
| Projekt 6 | `m-p-jalousie` | Mini-Jalousie: Schrittmotor fährt nach Helligkeit, per Drehgeber oder per Fernbedienung | **NEU** (Zusatzdetail: IR-Empfänger über Bibliothek auslesen) | Schrittmotor, Fotowiderstand, Drehgeber, IR-Empfänger mit Fernbedienung |
| Boss 6 | `m-b-motor` | Der Motor ruckelt (Versorgung, Spulenreihenfolge, Brownout) | **NEU** | – |

### Akt 7: Löten und Sensoren am Bus

| Neu | ID | Titel | Aktion | Bauteile |
| --- | --- | --- | --- | --- |
| E 7.1 | `m-8-1` | Löten: Übungsplatine und Stiftleisten | **vorziehen** aus 8.1 (erste Lötstelle jetzt hier, nicht mehr am Li-Ion-Lademodul) | Lötübungsbausatz, Stiftleisten |
| E 7.2 | `m-6-i2c` | I²C: Adressen, Pull-ups, Scanner, zwei Geräte am selben Bus | **NEU** | Lage- und Beschleunigungssensor MPU-6050 (GY-521), Umweltsensor BME280 |
| E 7.3 | `m-6-spi` | SPI-Ausgabe: Schieberegister und LED-Matrix | **NEU** | 74HC595, 8 LEDs, LED-Matrix mit MAX7219 ⚠ und Pegelwandler |
| E 7.4 | `m-6-rfid` | SPI-Eingabe: RFID-Karten lesen | **NEU** | RFID-Leser RC522 mit Karte |
| E 7.5 | `m-6-uart` | UART: zwei Schnittstellen verbinden (TX/RX kreuzen) | **NEU** | keine (UART1 ↔ UART2 auf demselben ESP32) |
| Projekt 7 | `m-p-pflanze1` | Pflanzenwächter v1: Bodenfeuchte, Luft, Licht, Anzeige (offline) | **NEU** | Bodenfeuchtesensor kapazitiv, BME280 (oder DHT11), Fotowiderstand, LCD 1602 ⚠ |
| Boss 7 | `m-b-bus` | Der Sensor schweigt (Adresse, Pull-ups, vertauschte Leitungen) | **NEU** | – |

Warum Löten hier: Viele Sensor- und Displaymodule werden ohne eingelötete Stiftleisten geliefert. Damit liegt die Übungsplatine vor der ersten „echten“ Lötstelle und weit vor dem Lademodul der Li-Ion-Zelle. [Fachquelle: übliche Lieferform von Breakout-Modulen; im Einzelfall vom Händler abhängig]

Hinweis: Akt 7 hat 5 Experimente, weil SPI mit Ausgabe und Eingabe zwei Bausteine braucht.

### Akt 8: Ins Netz

| Neu | ID | Titel | Aktion | Bauteile |
| --- | --- | --- | --- | --- |
| E 8.1 | `m-3-1` | Ins WLAN | behalten | – |
| E 8.2 | `m-3-2` | Was eine API ist | behalten | – |
| E 8.3 | `m-3-3` | Verschlüsselt (HTTPS) | behalten | – |
| E 8.4 | `m-3-4` | Geheimnisse | behalten | – |
| E 8.5 | `m-7-mqtt` | MQTT: Publish und Subscribe | **NEU** | DHT11 |
| Projekt 8 | `m-3-5` | Tür- und Fenstermelder: Kontakt schickt Nachricht nach Telegram oder Discord | umetikettieren (Reedkontakt oder Neigungsschalter statt Klingelknopf; Webhook/Bot-Teil bleibt) | Reedkontakt mit Magnet oder Neigungsschalter |
| Boss 8 | `m-3-boss` | Die Nachricht kommt nie an | behalten | – |

### Akt 9: Daten und Wartung

| Neu | ID | Titel | Aktion | Bauteile |
| --- | --- | --- | --- | --- |
| E 9.1 | `m-8-daten` | Langzeitdaten: Zeitstempel, Puffern, Speichern (Uhrzeit per NTP gegen Echtzeituhr) | **NEU** | BME280, Echtzeituhr DS3231 |
| E 9.2 | `m-8-dashboard` | Ein Dashboard für Messreihen | **NEU** (Werkzeug noch offen, z. B. Node-RED, Grafana oder Home Assistant) | – |
| E 9.3 | `m-8-ota` | Updates über WLAN (OTA) | **NEU** | – |
| E 9.4 | `m-8-sicherheit` | IoT-Sicherheit: Passwörter, Updates, eigenes Netz, Bedrohungsmodell | **NEU** (Grundlage z. B. ETSI EN 303 645 [Fachquelle]) | – |
| Projekt 9 | `m-p-pflanze2` | Pflanzenwächter v2: MQTT, Dashboard, OTA | **NEU** | wie Projekt 7 |
| Boss 9 | `m-b-daten` | Lücken im Diagramm (Zeit, Verbindungsabbruch, Puffer voll) | **NEU** | – |

### Akt 10: Energie

| Neu | ID | Titel | Aktion | Bauteile |
| --- | --- | --- | --- | --- |
| E 10.1 | `m-5-1` | Energie gegen Leistung | behalten | – |
| E 10.2 | `m-5-2` | Die 18650-Zelle | behalten | 18650-Zelle, Halter |
| E 10.3 | `m-5-loeten` | Lötstellen an Lademodul und Wandler | umetikettieren (jetzt zweite Lötarbeit, Übungsteil kürzen und auf E 7.1 verweisen) | Lademodul, Wandler |
| E 10.4 | `m-5-3` | Laden | umetikettieren (zusätzlich: wohin der Hauptschalter gehört) | Lademodul, Kippschalter |
| E 10.5 | `m-5-4` | Spannung wandeln | umetikettieren (zusätzlich Vergleich: Powerbank-Modul mit 5-V-Ausgang am USB-Anschluss gegen 3,3-V-Buck-Boost direkt; Wirkungsgrad und Selbstabschaltung bei kleiner Last) | Buck-Boost-Wandler, LDO 3,3 V (low dropout, mindestens 500 mA) zum Vergleich, optional Powerbank-Modul (Laden + 5-V-Boost) |
| E 10.6 | `m-5-5` | Puffern | umetikettieren (WLAN-Sendespitzen statt Kamera als Last; Größenvergleich 22 pF, 100 nF, 10 µF, 100 µF, 1000 µF) | Elkos 10 µF, 100 µF, 1000 µF, Keramikkondensatoren |
| Projekt 10 | `m-p-akku` | Pflanzenwächter kabellos | **NEU** | wie Projekt 7 und Akku-Teile |
| Boss 10 | `m-5-boss` | Läuft nur mit vollem Akku | behalten | – |

### Akt 11: Schlaf

| Neu | ID | Titel | Aktion | Bauteile |
| --- | --- | --- | --- | --- |
| E 11.1 | `m-6-1` | Das Budget | umetikettieren (allgemeines Gerät statt Klingel) | – |
| E 11.2 | `m-6-2` | Strom messen | behalten | – |
| E 11.3 | `m-6-3` | Tiefschlaf und Weckquellen | **teilen**: Experiment (Timer-, Taster- und Bewegungsmelder-Wecken, RTC-Pins). Klingel-Teil → F.7 | Taster, Bewegungsmelder HC-SR501 |
| E 11.4 | `m-6-4` | Akkuspannung messen und kalibrieren | **teilen**: Experiment (Teiler, ADC2 und WLAN, Kalibrierung). Klingel-Teil → F.8. ADC-Grundlagen → E 5.1 | 2 × 10 kΩ |
| E 11.5 | `m-6-5` | Die Enttäuschung | behalten | – |
| Projekt 11 | `m-p-briefkasten` | Briefkastenmelder: Klappe weckt, Nachricht mit Akkustand | **NEU** | Reedkontakt oder Neigungsschalter; Variante: Lagesensor MPU-6050 mit Bewegungs-Interrupt als Weckquelle |
| Boss 11 | `m-6-boss` | Akku nach wenigen Tagen leer | behalten | – |

### Akt 12: Ruhestrom null

| Neu | ID | Titel | Aktion | Bauteile |
| --- | --- | --- | --- | --- |
| E 12.1 | `m-7-2` | Selbsthaltung | behalten | Schaltmodul mit Selbsthaltung |
| E 12.2 | `m-7-3` | Ablauf mit Selbstabschaltung | **teilen**: Experiment (messen, senden, ausschalten, Zeitgrenze, Fehlerfälle) am Steckbrett. Klingel v4 → F.9 | – |
| E 12.3 | `m-7-4` | Null-Ampere | behalten (Vergleich mit E 11.5) | – |
| Projekt 12 | `m-p-leck` | Leckmelder: Wasser schließt den Kontakt, Gerät schaltet sich ein, meldet und aus | **NEU** | Wasserstandssensor |
| Boss 12 | `m-b-ruhestrom` | Schaltet sich nicht ab | **NEU** | – |

### Akt 13: Vom Steckbrett zum Gerät

| Neu | ID | Titel | Aktion | Bauteile |
| --- | --- | --- | --- | --- |
| E 13.1 | `m-8-2` | Lochraster | behalten | Lochrasterplatine |
| E 13.2 | `m-8-3` | Gehäuse | umetikettieren (allgemein; Kamerafenster und Klingelknopf → F.10) | Gehäuse IP65 |
| E 13.3 | `m-8-4` | Funkreichweite am Montageort (RSSI) | **teilen**: Experiment. Fertige Klingel-Firmware → F.10 | – |
| Projekt 13 | `m-p-umzug` | Umzug: Briefkasten- oder Leckmelder auf Lochraster ins Gehäuse | **NEU** | – |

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
| Arrays, Bibliotheken, Struktur vor HTTPS | E 3.6 (HTTPS erst in E 8.3) |
| Relais, Servo | E 5.4, E 6.1 |
| Übungsplatine vor erster Lötstelle am Li-Ion-Lademodul | E 7.1 vor E 10.3 |
| Überlange Missionen 6.3, 6.4, 7.3, 8.4 | geteilt in Experiment und Abschlussteil |
| I²C, SPI, UART | Akt 7 |
| MQTT, Langzeitdaten, Dashboard, OTA, IoT-Sicherheit | E 8.5, Akt 9 |
| Klingel als einziges Projekt | 13 Mini-Projekte, Klingel als Abschluss |

## 5. Bilanz

| | Anzahl |
| --- | ---: |
| Bestehende Missionen Kampagne 1 | 58 |
| davon behalten | 27 |
| davon umetikettieren (am selben Platz) | 13 |
| davon vorziehen oder verschieben (3 davon zusätzlich umetikettiert) | 14 |
| davon teilen | 4 |
| Neue Einträge | 42 |
| davon aus Teilungen (Inhalt vorhanden) | 4 |
| davon wirklich neu zu schreiben | 38 (20 Experimente, 11 Mini-Projekte, 7 Bosse) |
| **Missionen Kampagne 1 neu** | **100** |

Die 38 neuen Missionen sind der Hauptaufwand. Vorschlag für die Reihenfolge beim Schreiben:

1. **Pflicht-Experimente** (schließen Lücken): `m-1-schaltplan`, `m-1-knoten`, `m-1-diode`, `m-2-binaer`, `m-2-arrays`, `m-5-adc`, `m-5-relais`, `m-5-servo`.
2. **Teilungen und Umetikettierungen** der bestehenden Missionen, damit der Kurs sofort in der neuen Reihenfolge spielbar ist.
3. **Mini-Projekte** Akt 1 bis 8 und die übrigen Experimente in Akt 4 bis 7.
4. **IoT-Teil**: `m-7-mqtt`, Akt 9.
5. **Neue Bosse** (bis dahin kann ein Akt ohne Boss enden).

## 6. Bauteile und 3,3 V

Der ESP32 arbeitet mit 3,3 V. Seine Eingänge vertragen laut Datenblatt höchstens VDD + 0,3 V, also etwa 3,6 V (siehe Mission `m-2-db`). Viele Einsteiger-Module sind für 5-V-Boards gebaut. Für den Kurs gilt:

| Bauteil | 3,3-V-Tauglichkeit | Lösung im Kurs |
| --- | --- | --- |
| LEDs, Widerstände, Dioden, Taster, Neigungsschalter, Fotowiderstand, Thermistor, Summer | ja | direkt |
| Potentiometer, Drehgeber-Modul, Joystick-Modul, Matrix-Tastatur, 7-Segment-Anzeigen | ja (mit 3,3 V versorgen) | direkt |
| IR-Empfänger (Typ VS1838B o. ä.) | ja, üblich 2,7–5,5 V | mit 3,3 V versorgen |
| DHT11, MPU-6050 (GY-521), Schallsensor-Modul, Wasserstandssensor | ja, laut üblichen Modulangaben 3,3–5 V | mit 3,3 V versorgen |
| RFID-Leser RC522 | ja, 3,3-V-Bauteil | mit 3,3 V versorgen, **nie** an 5 V |
| 74HC595 | ja (HC-Familie 2–6 V) | mit 3,3 V versorgen |
| Servo SG90, Schrittmotor 28BYJ-48 mit ULN2003 | Motor braucht 5 V, Steuersignal mit 3,3 V reicht in der Regel | Motor aus 5 V (VIN/5V-Pin am USB oder Steckbrett-Netzteil), gemeinsame Masse |
| Bewegungsmelder HC-SR501 | Versorgung ab etwa 5 V, Ausgang etwa 3,3 V | Versorgung aus 5 V, Ausgang direkt an GPIO |
| L293D ⚠ | Logikversorgung braucht laut Datenblatt mindestens 4,5 V; 3,3-V-Eingangssignale liegen über der HIGH-Schwelle | Logik und Motor aus 5 V, Eingänge direkt vom ESP32. Alternative mit 3,3-V-Logik: DRV8833 (wie in Kampagne 2) |
| LED-Matrix mit MAX7219 ⚠ | braucht 5 V; HIGH-Schwelle der Eingänge liegt laut Datenblatt bei 3,5 V, 3,3 V ist außerhalb der Spezifikation | Pegelwandler: 74HCT125 (schnell) oder BSS138-Modul (bidirektional, langsamere Flanken; SPI-Takt dann niedrig halten, z. B. 1 MHz) |
| LCD 1602 parallel ⚠ | braucht meist 5 V, Kontrast über Potentiometer 10 kΩ; Schreiben mit 3,3-V-Signalen funktioniert meist | LCD aus 5 V, RW fest auf GND (nur schreiben, damit kommen nie 5 V zurück zum ESP32). Alternative: OLED SSD1306 (I²C, 3,3 V) |
| Echtzeituhr DS1307 ⚠ | braucht laut Datenblatt 4,5–5,5 V; Pull-ups auf dem Modul ziehen I²C auf 5 V | **nicht verwenden**. Ersatz: DS3231 (2,3–5,5 V, in E 9.1) oder Uhrzeit per NTP |
| BME280 | ja | mit 3,3 V versorgen. Achtung beim Kauf: Module als „BME280“ sind manchmal BMP280 ohne Feuchtesensor (Chip-ID im I²C-Scan prüfen: 0x60 = BME280, 0x58 = BMP280) |
| LDO 3,3 V | – | Für Li-Ion nur mit kleinem Dropout und genug Strom für WLAN-Spitzen. Ungeeignet: AMS1117 (Dropout rund 1 V, dann ab etwa 4,3 V Zellspannung schon zu wenig) und Regler unter 500 mA |
| Ultraschallsensor HC-SR04 ⚠ | braucht 5 V, Echo-Signal hat 5 V | Echo über Spannungsteiler 1 kΩ / 2 kΩ (→ etwa 3,3 V, gute Übung zu E 2.3) oder HC-SR04P (wie in Kampagne 2) |
| 5-V-Relais (einzeln) | Spule braucht 5 V und mehr Strom, als ein GPIO liefert | über NPN-Transistor mit Freilaufdiode (genau das ist E 5.4) |

Zusätzlich gebraucht, weil in typischen Starter-Sortimenten oft nicht enthalten: ESP32-DevKit, Logic-Level-MOSFET, Elko 1000 µF (Sortimente haben meist nur bis 100 µF), Pegelwandler (für MAX7219), kapazitiver Bodenfeuchtesensor, Reedkontakt, Lötwerkzeug, Akku-Teile, Schaltmodul, ESP32-CAM.

Die 3,3-V-Angaben stammen aus den üblichen Datenblättern der Chips (HD44780, MAX7219, L293D, DS1307, 74HC595, MFRC522). Sie gelten für die Chips; Module verschiedener Hersteller können abweichen. [Trainingswissen, vor dem Schreiben der Missionen an den Datenblättern prüfen]

### Akku-Hinweise für Akt 10 bis 12

- **Hauptschalter nicht in B+ zwischen Zelle und Lademodul.** Ist er offen, kann das Modul die Zelle nicht laden, und der Schutz des Moduls sieht die Zelle nicht. Der Schalter gehört hinter das Modul (OUT+ bzw. 5-V-Ausgang) zur Last. [Trainingswissen, Schaltungslogik]
- **Ungeschützte Zelle:** Die im Kurs vorgesehene 18650-Zelle hat keine eigene Schutzschaltung. Tiefentlade-, Überlade- und Kurzschlussschutz muss vom Modul kommen (z. B. DW01 auf dem Lademodul).
- **Powerbank-Module** schalten ihren 5-V-Ausgang oft ab, wenn die Last unter einige zehn mA fällt. Ein ESP32 im Tiefschlaf zieht weit weniger und wacht dann nicht mehr auf. Für Akt 11 und 12 deshalb Buck-Boost auf 3,3 V statt Powerbank-Modul. [Trainingswissen, Schwelle je nach Chip, vorher messen]

## 7. Kampagne 2: Der Fahrroboter

Die Roboter-Missionen sind bereits fast alle Experimente mit Messung (z. B. Anlaufstrom, Encoder, Regler im Simulator). Änderungen:

- Kennzeichnung als E, Projekt oder Boss nach demselben Schema. Kurze Projekte gibt es dort faktisch schon: `r-2-4` Lenken, `r-3-4` Rechtzeitig halten, `r-4-4` Einstellen, `r-5-4` Gleich schnell, `r-6-2` Fernbedienung. Diese werden als Projekte gekennzeichnet.
- Die Voraussetzungen in `kampagne.ts` und `r-0-1` nennen alte Nummern (4.5, 6.4). Sie werden auf die neuen Nummern umgestellt (E 5.1, E 5.2, E 6.2, Akt 10, E 11.4).
- `r-3-1` verweist auf den ADC aus 6.4; neu ist das E 5.1. `r-1-3` (H-Brücke) kann auf E 6.2 aufbauen und kürzer werden.
- Der Servo aus E 6.1 ist zusätzlich die Grundlage für die geplante Kampagne „Roboterarm“.

## 8. Technische Folgen (für die Umsetzung, noch nicht gemacht)

- **IDs bleiben stabil.** Neue Missionen bekommen neue IDs, bei Teilungen behält der erste Teil die alte ID.
- **Datenmodell:** `Mission` bekommt ein Feld `art: 'experiment' | 'projekt' | 'boss' | 'abschluss'`; die Anzeige-Nummer (`nr`) folgt dem Schema `E 3.4`, `Projekt 3`, `Boss 3`, `F.1`.
- **Freischaltung:** `vorherige()` schaltet linear frei. Wer schon weit ist, hätte durch eingefügte neue Missionen plötzlich eine gesperrte Lücke. Vorschlag: Neue Missionen gelten als offen, wenn eine spätere Mission schon erledigt ist (oder Freischaltung pro Akt statt pro Mission).
- **Startseite:** Die Klingel, die sich Akt für Akt füllt (`teil`-Schlüssel), passt nicht mehr. Vorschlag: Akt-Abzeichen für die Akte 0 bis 13, die Klingel füllt sich erst im Finale.
- **XP und Level** (`LEVEL`) müssen auf 100 Missionen neu verteilt werden; Levelnamen mit „Klingel“ ersetzen.
- **Hardwareliste** (`teile.ts`): bleibt shopneutral mit einzelnen Bauteilen und Suchbegriffen. Akt 1 braucht keinen Batteriehalter mehr. Neue Teile laut Spalte „Bauteile“ kommen dazu, die ⚠-Hinweise aus Abschnitt 6 wandern in das Feld `hinweis`.
- **Firmware-Ordner** heißen nach den alten Akten (`akt-4-auge` …). Umbenennen erst, wenn die Struktur steht.
- **README** und Lehrplan-Tabelle werden danach angepasst.

## 9. Offene Entscheidungen

1. **Abschlussprojekt:** Türklingel mit Kamera (Empfehlung: Inhalt für 11 Missionen existiert schon, deckt fast alle Akte ab) oder Pflanzenwächter als Abschluss und Klingel als eigene Zusatzkampagne.
2. **Dashboard-Werkzeug** für Akt 9 (Node-RED, Grafana oder Home Assistant).
3. Sollen neue Bosse Pflicht sein, oder darf ein Akt vorerst ohne Boss enden?
4. **LED-Matrix MAX7219 und LCD 1602:** im Kurs behalten (mit Pegelwandler bzw. 5-V-Versorgung und RW auf GND) oder durch 3,3-V-taugliche Anzeigen ersetzen? Empfehlung: LCD behalten (sicher, weil nur geschrieben wird), MAX7219 nur mit Pegelwandler.

## Quellen

- Alfieri, L., Brooks, P. J., Aldrich, N. J. & Tenenbaum, H. R. (2011). Does discovery-based instruction enhance learning? *Journal of Educational Psychology*, 103(1), 1–18. https://doi.org/10.1037/a0021017 (Volltext: https://www.fisme.science.uu.nl/publicaties/literatuur/2011_alfieri_discovery_learning.pdf)
- Kirschner, P. A., Sweller, J. & Clark, R. E. (2006). Why minimal guidance during instruction does not work. *Educational Psychologist*, 41(2), 75–86. https://doi.org/10.1207/s15326985ep4102_1
- ETSI EN 303 645: Cyber Security for Consumer Internet of Things: Baseline Requirements. https://www.etsi.org/deliver/etsi_en/303600_303699/303645/ [Fachquelle, Norm]
