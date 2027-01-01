# Entwurf: Road to Buddy, von null Wissen zum eigenen IoT-Projekt

Stand: 6. Dezember 2026 · Status: **freigegeben**, Vorwissen-Prüfung eingearbeitet. Part 0 bis 2 sind ausgeschrieben (Part 2 am 28. Dezember 2026, noch nicht mit echter Hardware getestet), die übrigen Parts folgen.

Dieser Entwurf ersetzt den Strukturentwurf „Experimente zuerst, dann Mini-Projekt“ für die Türklingel. **Road to Buddy ist ab jetzt die eine Hauptkampagne.** Türklingel und Fahrroboter sind nicht mehr Teil der Seite. Sie liegen archiviert in der Git-Historie, siehe [Archiv](archiv.md) (entschieden von Zen, 28. Dezember 2026). Nach dem Finale wächst Buddy über Erweiterungs-Parts weiter (Abschnitt 10).

## Kurzfassung

- **Eine Hauptkampagne, Road to Buddy:** Türklingel und Fahrroboter sind archiviert (siehe [Archiv](archiv.md)). Nach dem Finale wächst Buddy über Erweiterungs-Parts weiter (fahren, mehr Sinne, Sprache, Kamera, Smart Home).
- **Ein bleibendes Endprojekt:** Buddy, ein KI-Begleiter-Roboter für den Schreibtisch. Er hat Augen aus einer LED-Matrix, einen Kopf auf einem Servo, Sinne, einen Akku, eine Verbindung zum Handy und eine kleine KI, die offline auf dem Gerät läuft.
- **Elf Parts (0 bis 10).** Jeder Part baut ein Körperteil oder ein Modul von Buddy. Nach Part 4 kann Buddy blinzeln, nach Part 6 schaut er dich an, nach Part 9 erkennt er Gesten.
- **Wirklich bei null:** Der Plan wurde Schritt für Schritt aus Sicht einer Person ohne jedes Vorwissen geprüft. Gefundene Lücken und wo sie geschlossen werden, stehen in Abschnitt 6.
- **Gleiche Form in jedem Part:** 4 bis 6 angeleitete **Experimente** (je ein Konzept, Schema Vorhersage → Aufbau → Messung → Erklärung), danach ein **Baustein**, der genau diese Konzepte zu einem Teil von Buddy verbindet, danach ein **Boss** (Fehlersuche).
- **Plattform:** ausschließlich ESP32-DevKit, 38 Pin, WROOM-32. Kein Uno.
- **Zwei Spuren für alle Generationen:** *Entdecker* (Kinder mit Begleitperson, fertiger Code mit Stellschrauben) und *Konstrukteur* (Jugendliche und Erwachsene, Code und Rechnungen selbst).
- **KI:** Pflicht ist nur die KI auf dem Gerät (Gestenerkennung über den Lagesensor, offline). Ein Sprachmodell aus der Cloud ist optional und nur mit Elternschlüssel nutzbar.
- **Umfang:** eine Startmission, 65 Experimente, 11 Bausteine, 11 Bosse. Fast alles läuft mit dem vorhandenen Bestand. Zu kaufen sind sieben Pflichtteile, das erste (zweites Steckbrett oder Erweiterungsboard) schon für Part 0, der MOSFET für Part 2 (Liste in Abschnitt 8).

## 1. Didaktische Begründung

**Antwort:** Angeleitete Experimente im Wechsel mit kurzen Bausteinen passen besser zur Studienlage als ein großes Projekt, an dem alles auf einmal gelernt wird. Das große Projekt entsteht trotzdem, aber Stück für Stück.

- Unangeleitetes Entdecken schneidet schlechter ab als explizite Instruktion (d = −0,38). *Angeleitetes* Entdecken schneidet besser ab als andere Unterrichtsformen (d = +0,30). Meta-Analyse über 164 Studien. [Belegt: Alfieri et al. 2011]
- Bei vielen neuen Elementen gleichzeitig ist das Arbeitsgedächtnis von Anfängern überlastet, minimal angeleitete Ansätze sind für sie weniger wirksam. [Belegt: Kirschner, Sweller & Clark 2006, Übersichtsartikel, kein systematisches Review]
- Daraus folgt: Ein Experiment isoliert **ein** Konzept. Ein Baustein kombiniert nur Konzepte, die schon geübt sind. Buddy wächst mit jedem Part, es gibt also keine lange Phase ohne Anwendung.
- **Schwächen der Studienlage:** Die Studien stammen überwiegend aus Schule und Hochschule (Mathematik, Naturwissenschaften) und messen meist kurzfristig. Für Elektronikkurse im Selbststudium und für generationenübergreifendes Lernen gibt es kaum belastbare Daten. [Nicht verifizierbar für diese Zielgruppe]
- Dass ein emotionales Ziel wie ein „Haustier-Roboter“ die Motivation über viele Wochen hält, ist plausibel, aber in dieser Form nicht quantifiziert. [Trainingswissen, nicht geprüft]

## 2. Buddy: Was er am Ende kann

| Fähigkeit | Technik | Part |
| --- | --- | :---: |
| Herzschlag-LED, die beim Drücken aufleuchtet und ausglimmt | LED, Vorwiderstand, Kondensator | 1 |
| Reflexe ohne Programm (Augen gehen im Dunkeln an) | Spannungsteiler, Transistor | 2 |
| Programmierter Herzschlag, zählt Streicheleinheiten | ESP32, Ausgänge, Eingänge | 3 |
| Augen und Gesicht, Blinzeln, Stimmungslicht | LED-Matrix (MAX7219), RGB-LED, PWM | 4 |
| Sinne: Nähe, Bewegung, Licht, Berührung, Lage, wer ist da | Ultraschall, PIR, Fotowiderstand, Touch-Pin, GY-521, RFID | 5 |
| Kopf dreht sich zu dir, Töne für Gefühle | Servo, Summer, Zustandsautomat | 6 |
| Läuft am Akku, schläft ein, wacht bei Berührung auf | 18650, Lademodul mit Schutz, Tiefschlaf | 7 |
| Redet mit dem Handy, führt Tagebuch | WLAN, Webseite auf dem ESP32, MQTT, Langzeitdaten, OTA | 8 |
| Erkennt Streicheln, Schütteln, Hochheben | TinyML auf dem Gerät, offline | 9 |
| Optional: beantwortet Fragen | Sprachmodell aus der Cloud, nur mit Elternschlüssel | 9 |
| Gehäuse, Persönlichkeit, eigene Erweiterung | Lochraster, Gehäuse, Zustände für Gefühle | 10 |

## 3. Bausteine des Kurses

| Art | Kennung | Form | Dauer (Ziel) |
| --- | --- | --- | --- |
| **Experiment** | `E 5.3` | Vorhersage → Aufbau → Messung → Erklärung. Genau ein neues Konzept. Prüfung per Quiz, Rechnung, Messwert oder Gerätenachweis. | 20 bis 45 min |
| **Baustein** | `B 5` | Buddy bekommt ein neues Körperteil. Anforderung → eigene Schaltplanskizze → Aufbau → Abnahmetest. Keine neue Theorie. | 1 bis 2 h |
| **Boss** | `Boss 5` | Fehlersuche: Buddy tut etwas nicht, du findest heraus, warum. Nur Inhalte des Parts. | 20 bis 40 min |
| **Finale** | `B 10` | Buddy v1.0 plus eigene Erweiterung. | mehrere Abende |

Regel für die Länge: Keine Mission soll mehr als etwa doppelt so lang sein wie die kürzesten (Ziel 50 bis 150 Zeilen MDX).

## 4. Zwei Spuren: Entdecker und Konstrukteur

Beide Spuren bauen dieselbe Schaltung und denselben Buddy. Der Unterschied liegt in Tiefe und Selbstständigkeit.

| | Entdecker | Konstrukteur |
| --- | --- | --- |
| Zielgruppe | Kinder mit erwachsener Begleitperson, Einsteiger ohne Mathe-Vorliebe | Jugendliche, Erwachsene |
| Code | fertiger Code mit markierten „Stellschrauben“ (Farbe, Tempo, Schwelle) | Code wird selbst geschrieben, Lückencode als Hilfe |
| Rechnen | Vorhersage durch Schätzen und Vergleichen | Vorhersage durch Rechnung (Ohm, Teiler, Energiebudget) |
| Prüfung | Messwert oder Gerätenachweis | zusätzlich Rechenaufgabe |
| Löten und Akku | nur zusammen mit der Begleitperson | selbst, nach Sicherheitsmission |
| Cloud-KI | nur über den Elternschlüssel der Begleitperson | selbst einrichtbar |

Generationenübergreifend heißt hier auch: Viele Experimente sind als **Paar-Aufgabe** angelegt. Eine Person sagt vorher, die andere misst. In Part 9 trainieren beide Generationen Buddy mit ihren eigenen Gesten (siehe E 9.5).

Altersangaben für Löten und Li-Ion-Zellen nennt der Entwurf bewusst nicht. Dafür fehlt eine belastbare Quelle. [Nicht verifizierbar] Der Kurs schreibt stattdessen „mit Begleitperson“ vor.

## 5. Die Parts

Legende Hardware: Steckbrett, Steckbrücken, USB-Kabel, Multimeter und ESP32 sind immer dabei und werden nicht wiederholt. **(B)** = im Bestand, **(K)** = muss gekauft werden. ⚠ = nicht direkt 3,3-V-tauglich, siehe Abschnitt 7.

---

### Part 0: Werkbank (Buddys Bauplatz)

**Buddy:** Noch nichts. Du lernst dein Werkzeug kennen und richtest den Platz ein, auf dem Buddy entsteht.
**Lernziele:** Wie der Kurs funktioniert, Sicherheit, Bauteile erkennen, Einheiten und Vorsilben, Steckbrett, Multimeter, Schaltzeichen.
**Eingangsvoraussetzung:** keine Elektronik- und keine Mathekenntnisse. Lesen können (Entdecker mit Begleitperson) und einen Computer mit Browser bedienen.

| Nr. | Experiment | Vorhersage → Messung |
| --- | --- | --- |
| Start | Hallo, Buddy | Was Buddy am Ende kann, wie eine Mission abläuft, Spur wählen (Entdecker oder Konstrukteur), Fortschritt sichern |
| E 0.1 | Sicherheit an der Werkbank | Kleinspannung, Kurzschluss, Hitze, Umbauen ohne Strom, Strom nur in Reihe messen, statische Aufladung, später Akku und Löten. Quiz |
| E 0.2 | Was liegt in der Kiste? | Widerstand, LED, Taster, Kondensator, Steckbrücken (Stecker und Buchse) erkennen. Farbringe eines Widerstands lesen |
| E 0.3 | Einheiten und Vorsilben | Volt, Ampere, Ohm, Farad. Milli, Mikro, Kilo, Mega umrechnen. Komma und Punkt bei Kommazahlen |
| E 0.4 | Das Steckbrett von innen | Welche Löcher sind verbunden? Vorhersage im Trainer, dann mit LED und Brücken nachprüfen (Durchgangspiepser folgt in E 0.5) |
| E 0.5 | Das Multimeter | Drehschalter, Buchsen, Messspitzen halten. Batterie auf Spannung messen, Widerstand messen und mit den Farbringen vergleichen, Durchgangspiepser am Steckbrett |
| E 0.6 | Schaltzeichen und Schaltpläne lesen | Zeichen für Quelle, Widerstand, LED, Taster, Kondensator, Masse. Schaltplan einem Aufbau zuordnen |

**Baustein B 0: Buddys Bauplatz.** Das ESP32 sitzt auf dem Steckbrett, das USB-Kabel ist angeschlossen, die Versorgungsschienen für 3,3 V und GND sind beschriftet und gemessen. Pinbeschriftung des Boards lesen (3V3, GND, 5V bzw. VIN). Hinweis: Das 38-Pin-DevKit ist so breit, dass auf einem einzelnen Steckbrett neben einer Pinreihe kein Loch frei bleibt. Lösung: zwei Steckbretter nebeneinander mit dem Board über der Fuge, oder ein Erweiterungsboard. [Trainingswissen, beim Aufbau prüfen]
**Boss 0:** Das Multimeter zeigt 0 V. Liegt es an der Messleitung in der falschen Buchse, an der unterbrochenen Versorgungsschiene, am falschen Pin oder am USB-Kabel?
**Hardware:** 9-V-Batterie mit Clip (B), Widerstände (B), 2 Steckbretter (B 1, K 1) oder Erweiterungsboard (K), USB-C-Kabel, das Daten überträgt.

---

### Part 1: Strom (Buddys Herz)

**Buddy:** Eine rote Herz-LED, die beim Druck auf die „Brust“ aufleuchtet und langsam ausglimmt.
**Lernziele:** Stromkreis, Spannung, Strom, Widerstand, Ohmsches Gesetz, Strom messen, Reihen- und Parallelschaltung, Maschen- und Knotenregel, Spannungsteiler, Leistung, Kondensator, Taster.
**Spannungsquelle:** 3V3-Pin des ESP32 am USB. Das Board dient hier nur als Netzteil, programmiert wird erst ab Part 3.

| Nr. | Experiment | Vorhersage → Messung |
| --- | --- | --- |
| E 1.1 | Erster Stromkreis | Geschlossener Kreis, LED-Richtung, LED mit 220 Ω leuchtet. Was passiert ohne Widerstand? (nur erklären, nicht ausprobieren). Spannung an der LED messen |
| E 1.2 | Ohmsches Gesetz und Strom messen | Strom messen lernen (Multimeter in Reihe, Buchse umstecken). Strom bei 220 Ω, 1 kΩ, 10 kΩ vorhersagen und messen. Warum weicht die Messung ein paar Prozent ab? (Toleranz) |
| E 1.3 | Reihe und Maschenregel | Teilspannungen an zwei Widerständen addieren sich zur Gesamtspannung |
| E 1.4 | Parallel und Knotenregel | Ströme in zwei Zweigen addieren sich zum Gesamtstrom |
| E 1.5 | Spannungsteiler und Leistung | Teiler 10 k/10 k und 1 k/2 k berechnen und messen. Wie warm wird ein Widerstand? |
| E 1.6 | Taster und Kondensator | Welche Beine des Tasters sind verbunden? Elko richtig herum einbauen. Taster lädt 100 µF, LED glimmt nach. Wie ändert sich die Zeit mit 10 µF? |

**Baustein B 1: Herzschlag.** Taster als Brust, Elko als „Erinnerung“, Herz-LED mit berechnetem Vorwiderstand. Abnahmetest: LED-Strom unter 10 mA gemessen, Nachglühen mindestens 1 s.
**Boss 1:** Herz bleibt dunkel. LED verpolt, Widerstand in der falschen Reihe oder Taster um 90° gedreht?
**Hardware:** LEDs (B), Widerstände (B), Taster (B), Elkos 10 µF und 100 µF (B).
**Mathe für Konstrukteure:** Formel nach einer Größe umstellen (U = R × I) wird in E 1.2 eigens geübt. Entdecker vergleichen „mehr“ und „weniger“ statt zu rechnen.

---

### Part 2: Bauteile (Buddys Nervensystem)

**Buddy:** Reflexe ohne Gehirn. Seine Augen-LEDs gehen im Dunkeln von selbst an, und ein Relais klickt, wenn man ihn umkippt.
**Lernziele:** Diode, Sensorwiderstände, Pinbelegung im Datenblatt finden, Transistor als Schalter, MOSFET, Relais mit Freilaufdiode, Binär, Hexadezimal und Logik.

| Nr. | Experiment | Vorhersage → Messung |
| --- | --- | --- |
| E 2.1 | Diode: Einbahnstraße | Durchlassspannung der 1N4007 und der LEDs (rot bis weiß) messen und vergleichen. Diodentest am Multimeter |
| E 2.2 | Sensoren als Widerstand | Fotowiderstand und Thermistor im Spannungsteiler: Spannung bei Hand drüber, bei Finger drauf |
| E 2.3 | Transistor als Schalter | Erstes Datenblatt: Welches Bein ist E, B, C? S8050: kleiner Basisstrom schaltet großen Kollektorstrom. Verstärkung messen |
| E 2.4 | MOSFET als Schalter | Logic-Level-MOSFET: Gate-Spannung mit einem Poti einstellen, gegen Schaltzustand messen, Gate braucht fast keinen Strom |
| E 2.5 | Relais und Freilaufdiode | Der 5-V-Pin des ESP32 als zweite Quelle. Relais über Transistor. Warum die Diode? Erklärung über Induktion, Aufbau nur mit Diode |
| E 2.6 | Binär, Hex und Logik | UND und ODER mit zwei Tastern und einer LED. Wahrheitstabelle, Zählen in Binär mit 4 LEDs, Hexadezimal als Kurzschrift (wird für I²C-Adressen gebraucht) |

**Baustein B 2: Reflex.** Fotowiderstand im Teiler steuert über einen Transistor beide Augen-LEDs. Neigungsschalter plus Transistor schaltet das Relais. Abnahmetest: Augen an unter einer Hand, aus im Licht. Klick beim Kippen.
**Boss 2:** Die Augen leuchten immer. Teiler falsch herum, Basiswiderstand fehlt, oder Transistor verkehrt eingesetzt (E, B, C vertauscht)?
**Hardware:** 1N4007 (B), Fotowiderstand (B), Thermistor (B), S8050 oder PN2222 (B), 5-V-Relais (B, Spule an 5 V), Neigungsschalter (B), Potentiometer 10 kΩ (B), IRLZ44N als Einzelteil (K, ein D4184-Modul reicht nur für Part 6).
**Hinweis:** Fehlt der MOSFET noch, kann E 2.4 nach Part 6 nachgeholt werden. B 2 braucht ihn nicht.

---

### Part 3: Code (Buddys Gehirn)

**Buddy:** Er bekommt ein Gehirn. Das Herz schlägt jetzt per Programm, und Buddy zählt, wie oft du auf seine Brust drückst.
**Lernziele:** Was ein Mikrocontroller ist, Software einrichten, Hochladen (Upload), serieller Monitor, Programmieren (Variablen, Datentypen, Bedingungen, Schleifen, Funktionen), Compiler-Fehlermeldungen lesen, Ausgänge, Eingänge, Pull-up, Entprellen, Grenzwerte im Datenblatt.

| Nr. | Experiment | Vorhersage → Messung |
| --- | --- | --- |
| E 3.1 | Software einrichten | Arduino IDE installieren, ESP32-Boardpaket hinzufügen, USB-Treiber für den CP2102 (falls nötig), richtigen Port finden. Ladekabel ohne Datenleitungen erkennen |
| E 3.2 | Erstes Programm | Was Code, Kompilieren und Hochladen bedeuten. Onboard-LED blinkt, serielle Ausgabe „Hallo, ich bin Buddy“, Baudrate. Eine absichtlich falsche Zeile: Fehlermeldung lesen |
| E 3.3 | Programmieren I | Variablen, Datentypen, Rechnen, `if`/`else`: Blinktempo per Variable, „Herzfrequenz“ steigt bei Aufregung |
| E 3.4 | Programmieren II | Schleifen, eigene Funktionen, `setup()` und `loop()`: Herzschlag-Muster als Funktion |
| E 3.5 | Ausgänge und Grenzen | Externe LED am GPIO, HIGH und LOW mit dem Multimeter messen. Wie viel Strom darf ein Pin liefern? Antwort im Datenblatt finden |
| E 3.6 | Eingänge und Entprellen | Taster zählt. Schwebender Eingang, Pull-up. Warum zählt er manchmal doppelt? Entprellen mit `millis()` |

**Baustein B 3: Gehirn.** Programmierter Herzschlag, Brust-Taster zählt Streicheleinheiten, Ausgabe im seriellen Monitor. Abnahmetest: Zähler stimmt bei 20 Drücken genau.
**Boss 3:** Das Board lässt sich nicht beschreiben. Falscher Port, Ladekabel ohne Daten, Treiber fehlt, Boot-Taste, falsche Baudrate?
**Hardware:** LED, Widerstände, Taster (B).
**Für Entdecker:** Die Installation in E 3.1 macht die Begleitperson. Code kommt fertig, verändert werden nur markierte Stellschrauben.

---

### Part 4: Gesicht (Buddys Augen und Mimik)

**Buddy:** Seine Augen erscheinen auf der LED-Matrix, er blinzelt, die Herz-LED „atmet“, und die RGB-LED zeigt die Stimmung.
**Lernziele:** PWM, Farbmischung, Arrays, Bitmuster, Schieberegister, Bibliotheken installieren und nutzen, Logikpegel 3,3 V gegen 5 V, Pegelwandler.

| Nr. | Experiment | Vorhersage → Messung |
| --- | --- | --- |
| E 4.1 | PWM: Helligkeit | Tastgrad gegen gemessene Mittelspannung. Die Herz-LED „atmet“ |
| E 4.2 | Farben mischen | RGB-LED: drei LEDs in einem Gehäuse, gemeinsame Kathode oder Anode erkennen, Stimmungsfarben |
| E 4.3 | Arrays und Bitmuster | Ein Auge als 8 × 8 Bitmuster, Zeilen als Binärzahlen (aus E 2.6). Arrays und Bitmasken im Code |
| E 4.4 | Schieberegister | 74HC595: 8 LEDs mit 3 Pins. Bits seriell hineinschieben, Ergebnis vorhersagen |
| E 4.5 | Bibliotheken | Was eine Bibliothek ist, Installation in der IDE, Beispiel öffnen, Dokumentation lesen |
| E 4.6 | Pegel und Pegelwandler | Warum 3,3-V-Signale für manche 5-V-Bauteile zu schwach sind. Pegelwandler einbauen, Matrix ansteuern |

**Baustein B 4: Gesicht.** Zwei Augen auf der Matrix, zufälliges Blinzeln, atmende Herz-LED, RGB-LED als Stimmungslicht, Taster wechselt zwischen „wach“, „müde“ und „fröhlich“. Abnahmetest: Blinzeln im Abstand von 2 bis 6 s, Taster reagiert ohne Doppelauslösung.
**Boss 4:** Die Matrix zeigt Müll. Pegel zu niedrig (siehe ⚠), Verkabelung DIN/CLK/CS vertauscht, oder Bitreihenfolge im Code falsch?
**Hardware:** LEDs, RGB-LED, Taster (B), 74HC595 (B), MAX7219-Matrix ⚠ (B), Pegelwandler (K), 1-stellige 7-Segment-Anzeige optional (B).
**Hinweis:** Bis der Pegelwandler da ist, startet B 4 mit Augen aus Einzel-LEDs am 74HC595 (B, 3,3-V-tauglich).

---

### Part 5: Sensoren (Buddys Sinne)

**Buddy:** Er merkt, wenn du näher kommst, wenn sich etwas bewegt, wenn es dunkel wird, wenn du ihn streichelst, wie er liegt und wer vor ihm steht.
**Lernziele:** Analog-Digital-Wandler, Kalibrieren, UART, I²C, SPI, Pegel anpassen, Ereignisse und Interrupts.

| Nr. | Experiment | Vorhersage → Messung |
| --- | --- | --- |
| E 5.1 | Analog messen | Fotowiderstand und Poti am ADC: Rohwert gegen Multimeter. Wo ist der ADC ungenau? Kalibrieren |
| E 5.2 | Berührung ohne Taster | Touch-Pin des ESP32: Rohwert mit und ohne Finger. Schwelle selbst festlegen |
| E 5.3 | UART: Wie Buddy spricht | Serielle Übertragung, Baudrate, was passiert bei falscher Baudrate? |
| E 5.4 | I²C: Der Lagesensor | GY-521 anschließen, I²C-Scan, Adresse finden, Beschleunigung in drei Achsen lesen |
| E 5.5 | SPI: Wer ist da? | RFID-Leser RC522 liest Karten. Jede Person bekommt ihre Karte |
| E 5.6 | Nähe und Bewegung | Ultraschall mit Spannungsteiler am Echo ⚠, PIR mit 5-V-Versorgung ⚠. Abstand messen und mit Lineal vergleichen. Bewegung per Interrupt melden statt ständig abfragen |

**Baustein B 5: Sinne.** Buddy reagiert: Augen öffnen sich bei Annäherung unter 40 cm, er „kichert“ beim Streicheln (Touch), schließt die Augen im Dunkeln, begrüßt jede RFID-Karte mit eigener Farbe. Abnahmetest: Reaktion auf jeden Sinn, kein Sensor blockiert die anderen.
**Boss 5:** Der I²C-Scan findet nichts. Adresspin, vertauschte SDA/SCL, fehlende Pull-ups oder fehlende Masse?
**Hardware:** Fotowiderstand, Poti (B), GY-521 (B), RC522 (B, nur 3,3 V), HC-SR04 ⚠ (B) mit 1 kΩ / 2 kΩ, HC-SR501 ⚠ (B). Zusatz-Experimente möglich: DHT11, Schallsensor, IR-Fernbedienung, Joystick (alle B).

---

### Part 6: Bewegung (Buddys Kopf)

**Buddy:** Sein Kopf dreht sich zu dir, nickt und schüttelt sich. Töne aus dem Summer geben ihm eine Stimme ohne Worte.
**Lernziele:** Servo und Pulsbreite, Versorgung von Motoren, Stromspitzen und Puffer-Elko, Schrittmotor, DC-Motor mit MOSFET, Töne und Frequenz, Programme ohne Warten (Zustandsautomat).

| Nr. | Experiment | Vorhersage → Messung |
| --- | --- | --- |
| E 6.1 | Servo und Pulsbreite | Welcher Puls ergibt 0°, 90°, 180°? Mit Poti steuern, Winkel nachmessen |
| E 6.2 | Stromspitzen | Servo an derselben Versorgung wie der ESP32: Neustart (Brownout). Steckbrett-Netzteilmodul einrichten (Eingang, Jumper für 3,3 V oder 5 V), mit 1000 µF und eigener 5-V-Schiene lösen |
| E 6.3 | Schrittmotor | Schritte zählen: Wie viele für eine Umdrehung? Vergleich Servo und Schrittmotor |
| E 6.4 | DC-Motor mit MOSFET | Motor mit Lüfterflügel über MOSFET und Freilaufdiode, Drehzahl per PWM |
| E 6.5 | Töne | Passiver Summer: Frequenz und Tonhöhe, kleine Melodien für Gefühle |
| E 6.6 | Nie wieder warten | `delay` blockiert Buddy. Zeitsteuerung mit `millis` und ein Zustandsautomat mit drei Zuständen |

**Baustein B 6: Kopf.** Ultraschallsensor auf dem Servo. Buddy sucht im Bereich ±60° den nächsten Gegenstand und schaut ihn an. Nicken bei Begrüßung, Kopfschütteln bei Dunkelheit, passende Töne. Abnahmetest: Kopf folgt einer Hand, Augen blinzeln dabei weiter (kein Blockieren), kein Neustart bei schneller Bewegung.
**Boss 6:** Buddy startet bei jeder Kopfbewegung neu. Gemeinsame Versorgung, fehlender Elko oder fehlende gemeinsame Masse?
**Hardware:** Servo SG90 (B), Schrittmotor mit ULN2003 (B), DC-Motor mit Flügel (B), passiver Summer (B), 1N4007 (B), Netzteilmodul fürs Steckbrett als 5-V-Schiene (B), Elko 1000 µF (K), IRLZ44N oder D4184 (K). Joystick (B) optional für Fernsteuerung des Kopfes. Befestigung von Servo und Sensor mit Kabelbinder, Heißkleber oder Servohorn wird im Baustein gezeigt.

---

### Part 7: Energie (Buddy schläft)

**Buddy:** Er läuft ohne Kabel am Akku, schläft ein, wenn niemand da ist, und wacht auf, wenn man ihn berührt oder sich bewegt.
**Lernziele:** Löten, Li-Ion-Zellen und ihre Gefahren, Laden mit Schutzschaltung, Kapazität und Energie, Spannungsregler und Dropout, Strom messen, Tiefschlaf, Akkustand.

| Nr. | Experiment | Vorhersage → Messung |
| --- | --- | --- |
| E 7.1 | Löten lernen | Lötkolben einrichten (der Pinecil braucht ein USB-C-Netzteil mit Power Delivery, sonst heizt er zu schwach), Temperatur, Lüften, Hände waschen. **Zuerst an einer Übungsplatine:** Stiftleisten und Drähte auf Lochraster, Lötstellen bewerten, Durchgang messen |
| E 7.2 | Die Li-Ion-Zelle | Spannung voll und leer, Gefahren einer ungeschützten Zelle, mAh in Wh umrechnen |
| E 7.3 | Laden mit Schutz | TP4056 mit Schutzschaltung anlöten, Ladestrom und Endspannung messen |
| E 7.4 | Spannungsregler | 3,3-V-Regler: Ausgangsspannung bei sinkender Akkuspannung, Dropout messen |
| E 7.5 | Energiebudget | Strom wach, mit WLAN, im Tiefschlaf messen. Laufzeit vorhersagen |
| E 7.6 | Tiefschlaf und Aufwachen | Aufwachen per Touch-Pin und PIR, Akkustand über Spannungsteiler am ADC |

**Baustein B 7: Schlaf.** Buddy läuft am 18650-Akku. Nach 2 Minuten ohne Reaktion schließt er die Augen, sagt „gute Nacht“ und geht in den Tiefschlaf. Streicheln oder Bewegung weckt ihn. Bei niedrigem Akku zeigt er müde Augen. Abnahmetest: Ruhestrom gemessen, Laufzeit berechnet, Aufwachen in unter 2 s.
**Boss 7:** Buddy wacht nicht mehr auf. Powerbank-Modul hat abgeschaltet, Schalter sitzt zwischen Zelle und Lademodul, oder Aufwachquelle im Code falsch?
**Hardware:** Lötkolben, Lötzubehör, Lochraster (B), 18650 mit Halter und Kippschalter (B), TP4056 USB-C mit Schutzschaltung (K), 3,3-V-Regler (K), Widerstände für den Akku-Teiler (B).
**Sicherheit (Akku):**
- Die vorhandene 18650-Zelle hat **keine eigene Schutzschaltung**. Tiefentlade-, Überlade- und Kurzschlussschutz muss vom Lademodul kommen. Deshalb TP4056 **mit** Schutzschaltung (DW01 o. ä.). [Trainingswissen, am Modul prüfen]
- **Hauptschalter nicht zwischen Zelle und Lademodul**, sondern hinter das Modul zur Last. Sonst kann das Modul die Zelle weder laden noch schützen. [Trainingswissen, Schaltungslogik]
- **Powerbank-Module** (z. B. das vorhandene V1282) schalten ihren Ausgang oft ab, wenn die Last unter einige zehn mA fällt. Im Tiefschlaf zieht der ESP32 weit weniger. Für B 7 deshalb Regler auf 3,3 V statt Powerbank-Modul. [Trainingswissen, Schwelle je nach Chip, vorher messen]
- Ungeeignete Regler: AMS1117 (Dropout rund 1 V) und Regler unter 500 mA (WLAN-Spitzen). [Trainingswissen, Datenblatt vor dem Schreiben prüfen]

---

### Part 8: Vernetzen (Buddy redet mit dem Handy)

**Buddy:** Er hat eine eigene Webseite auf dem Handy, führt ein Tagebuch über seinen Tag (wer war da, wie hell, wie viele Streicheleinheiten) und bekommt Updates über WLAN.
**Lernziele:** WLAN, HTTP und JSON, Webserver auf dem ESP32, MQTT, Uhrzeit (NTP und Echtzeituhr), Langzeitdaten, OTA, IoT-Sicherheit.

| Nr. | Experiment | Vorhersage → Messung |
| --- | --- | --- |
| E 8.1 | WLAN | Grundbegriffe: Router, IP-Adresse, 2,4 GHz. Verbinden, WLAN-Passwort von Anfang an in eine eigene Datei statt in den Code. Signalstärke (RSSI) an verschiedenen Orten messen |
| E 8.2 | Buddys Webseite | Client und Server, HTTP-Anfrage und Antwort, JSON lesen. Webserver auf dem ESP32 mit fertiger HTML-Vorlage (die wichtigsten HTML-Zeilen werden erklärt), Knöpfe auf dem Handy steuern Buddys Stimmung |
| E 8.3 | MQTT | Broker im eigenen Netz installieren (Schritt für Schritt, erste Befehle im Terminal), Buddy veröffentlicht Ereignisse, ein zweites Gerät abonniert sie |
| E 8.4 | Uhrzeit | Zeit per NTP, Echtzeituhr DS3231 als Gedächtnis ohne WLAN. Wie weit driftet die interne Uhr? |
| E 8.5 | Langzeitdaten | Tagebuch im Flash speichern (Dateisystem), Speicherplatz für ein Jahr berechnen, Diagramm im Dashboard |
| E 8.6 | Update und Sicherheit | OTA-Update, Gast-WLAN für Geräte, TLS, Standardpasswörter ändern. Was sieht ein Angreifer im Netz? |

**Baustein B 8: Tagebuch.** Buddys Webseite zeigt live seine Stimmung und ein Tagebuch der letzten 7 Tage. Optional Temperatur, Luftfeuchte und Luftdruck („Mir ist zu warm“). Abnahmetest: Daten überleben einen Neustart, Update per OTA klappt, Zugangsdaten stehen nicht im Code-Repository.
**Boss 8:** Das Dashboard zeigt seit gestern nichts. Uhrzeit falsch nach Tiefschlaf, Flash voll, oder Broker-Verbindung nach WLAN-Ausfall nicht neu aufgebaut?
**Hardware:** DS3231 (K), BME280 (K, optional). LCD 1602 ⚠ (B) als Statuszeile optional. Nicht verwenden: DS1307 ⚠.
**Werkzeug:** MQTT-Broker im Heimnetz (z. B. Mosquitto auf PC oder Raspberry Pi). Kein Konto bei einem Cloud-Dienst nötig.

---

### Part 9: KI (Buddy lernt und denkt)

**Buddy:** Er erkennt, ob er gestreichelt, geschüttelt oder hochgehoben wird, und reagiert mit passendem Gefühl. Das Modell läuft auf dem ESP32, ohne Internet. Optional beantwortet er Fragen über ein Sprachmodell.
**Lernziele:** Unterschied zwischen Regel und gelerntem Modell, Daten sammeln und beschriften, Merkmale, Training, Testen, Überanpassung, Verzerrung (Bias), TinyML, Datenschutz.

| Nr. | Experiment | Vorhersage → Messung |
| --- | --- | --- |
| E 9.1 | Regel gegen Lernen | Schütteln per Schwellwert erkennen. Wo versagt die Regel? (Streicheln gegen Klopfen) |
| E 9.2 | Daten sammeln | Gesten mit dem GY-521 aufnehmen, beschriften, als CSV auf den PC übertragen |
| E 9.3 | Lernen auf dem Gerät | Nächster-Nachbar-Klassifikator direkt auf dem ESP32: drei Beispiele je Geste reichen für einen ersten Versuch. Trefferquote messen |
| E 9.4 | Ein kleines neuronales Netz | Nur Konstrukteure: Python einrichten (Schritt für Schritt), am PC trainieren, in TensorFlow Lite Micro umwandeln, auf den ESP32 laden. Modellgröße und Rechenzeit messen |
| E 9.5 | Ist das fair? | Daten nur von einer Person: Erkennt Buddy die Gesten von Oma und Enkel gleich gut? Konfusionsmatrix, Überanpassung, mehr Vielfalt in den Daten |
| E 9.6 | Was verlässt das Gerät? | Datenschutz: Welche Daten bleiben auf Buddy, welche würden in die Cloud gehen? Anfrage mitlesen und prüfen |

**Baustein B 9: Gefühle.** Erkannte Geste → Stimmung (Zustandsautomat aus E 6.6) → Augen, Töne, Kopf. Buddy merkt sich im Tagebuch, wie oft er gestreichelt wurde. Abnahmetest: mindestens drei Gesten, Trefferquote im eigenen Test über 80 % (Vorschlag, Wert vor dem Schreiben kalibrieren), Erkennung ohne WLAN.
**Boss 9:** Buddy hält Hochheben immer für Schütteln. Zu wenige Daten, Achsen vertauscht, Abtastrate beim Aufnehmen anders als beim Erkennen?
**Hardware:** GY-521 (B). Optional schneller: ESP32-S3 (K, optional).

**Zusatz (optional): Buddy beantwortet Fragen.**
- Die Frage wird auf Buddys Webseite eingetippt (kein Mikrofon nötig). Die Antwort erscheint auf dem LCD oder als Laufschrift auf der Matrix.
- **Elternschlüssel:** Der API-Schlüssel gehört einer erwachsenen Person, liegt nicht im Code und wird auf dem Gerät nur nach Eingabe einer PIN über die Folientastatur freigeschaltet. Besser: Der Schlüssel liegt auf einem kleinen Vermittlungsdienst im Heimnetz, nicht auf Buddy.
- Der Kurs behandelt: Antworten können falsch sein (Halluzination), was an den Anbieter übertragen wird, Mindestalter in den Nutzungsbedingungen der Anbieter, Grenzen per Systemanweisung.
- **Rechtlicher Rahmen:** Bei Diensten der Informationsgesellschaft, die sich an Kinder richten, ist die Verarbeitung auf Grundlage einer Einwilligung erst ab 16 Jahren ohne Zustimmung der Eltern zulässig. Mitgliedstaaten dürfen bis auf 13 senken, Deutschland hat das nicht getan. [Belegt: Art. 8 DSGVO; Primärquelle Gesetzestext, Auslegung im Einzelfall nicht geprüft]
- Mindestalter und Bedingungen der einzelnen KI-Anbieter ändern sich häufig und werden erst beim Schreiben der Mission geprüft. [Nicht verifizierbar zum jetzigen Stand]
- Sprache (Mikrofon INMP441, Verstärker MAX98357A) ist eine mögliche eigene Erweiterung in Part 10, nicht Pflicht.

**Machbarkeit TinyML auf dem ESP32:**
- Espressif stellt TensorFlow Lite Micro für ESP32-Chips bereit und zeigt Gestenerkennung mit einem Bewegungssensor. In deren Beispiel nutzt das Modell rund 50 KB Arbeitsspeicher und erreicht etwa 97 % auf dem Testdatensatz. Das Beispiel läuft allerdings auf einem anderen Board und Chip, nicht auf dem WROOM-32. [Primärquelle Hersteller, kein Peer-Review]
- Der WROOM-32 hat 520 KB SRAM, ein Modell dieser Größe sollte passen. [Trainingswissen, mit E 9.4 am echten Gerät prüfen]

---

### Part 10: Finale (Buddy zieht ein)

**Buddy:** Er zieht vom Steckbrett in ein Gehäuse, bekommt eine Persönlichkeit und eine Erweiterung, die du dir selbst ausdenkst.
**Lernziele:** Vom Steckbrett zum Gerät, Lochraster planen, Gehäuse, Gesamtschaltplan, Integrationstest, Dokumentation, eigenes Projekt planen.

| Nr. | Experiment | Vorhersage → Messung |
| --- | --- | --- |
| E 10.1 | Gesamtschaltplan | Alle Teile in einem Plan, Versorgung 3,3 V und 5 V, Strombudget je Schiene |
| E 10.2 | Lochraster planen | Layout auf Papier, Leiterbahnen, Steckverbinder für Sensoren statt fest angelötet |
| E 10.3 | Löten und prüfen | Platine bestücken, vor dem ersten Einschalten Durchgang und Kurzschluss prüfen |
| E 10.4 | Gehäuse | Karton, Holz oder 3D-Druck. Wo müssen Sensoren hinausschauen, wo muss Wärme raus? |
| E 10.5 | Integrationstest | Checkliste aller Fähigkeiten aus Part 1 bis 9, Fehlerprotokoll |

**Baustein B 10: Buddy v1.0 und deine Erweiterung.** Buddy läuft im Gehäuse am Akku, mit allen Sinnen, Gefühlen und Tagebuch. Dazu eine eigene Erweiterung, z. B. Sprache (INMP441 und MAX98357A), Pflanzenwächter-Modus mit dem Wasserstandsensor, Wecker mit der 4-stelligen Anzeige, Fernbedienung per IR oder Drehencoder-Menü. Abnahme: Integrationstest bestanden, Projektbeschreibung mit Schaltplan.
**Boss 10:** Im Gehäuse funktioniert der Touch-Sensor nicht mehr und WLAN bricht ab. Abstand und Material, Antenne am Metall oder neben dem Akku?
**Hardware:** Lochraster, Stiftleisten, Lötzubehör (B), Gehäusematerial (offen). Optional: INMP441, MAX98357A mit Lautsprecher (K).

## 6. Lücken: Kursprüfung und Vorwissen

### 6.1 Lücken aus der früheren Kursprüfung

| Lücke | Wo |
| --- | --- |
| Schaltzeichen und Schaltpläne lesen | E 0.6, E 10.1 |
| Binärsystem und Logik | E 2.6, E 4.3 |
| Diode | E 2.1, Freilaufdiode in E 2.5 und E 6.4 |
| Knotenregel | E 1.4 |
| Relais | E 2.5, B 2 |
| I²C, SPI, UART | E 5.4, E 5.5 (und E 4.4, E 4.6), E 5.3 |
| MQTT | E 8.3 |
| Langzeitdaten | E 8.5, B 8 |
| OTA | E 8.6 |
| IoT-Sicherheit | E 8.1, E 8.6, E 9.6 |
| Löten zuerst an Übungsplatine, dann am Akku | E 7.1 vor E 7.3 |

### 6.2 Vorwissen-Prüfung: Kann jemand ohne jede Ahnung einsteigen?

Methode: Jedes Experiment wurde der Reihe nach daraufhin geprüft, ob jeder Begriff, jede Fähigkeit und jedes Werkzeug, das es voraussetzt, vorher eingeführt wurde. Gefundene Lücken sind oben in den Parts schon eingebaut.

| Nr. | Lücke (vorher vorausgesetzt, aber nirgends erklärt) | Jetzt geschlossen in |
| --- | --- | --- |
| 1 | Wie der Kurs funktioniert, welche Spur passt, wie man Fortschritt sichert | neue Mission „Start: Hallo, Buddy“ |
| 2 | Bauteile erkennen: Was ist ein Widerstand, ein Kondensator, ein Taster, welche Steckbrücken gibt es | neues E 0.2 |
| 3 | Farbringe von Widerständen lesen | E 0.2, gemessen in E 0.5 |
| 4 | Einheiten und Vorsilben (mA, kΩ, µF), Kommazahlen | neues E 0.3 |
| 5 | Statische Aufladung beim Anfassen von Modulen, Kurzschluss am 3V3-Pin | E 0.1 |
| 6 | Multimeter: Messspitzen halten, Widerstand messen, Durchgangspiepser | E 0.5 (vorher nur Spannung) |
| 7 | Pinbeschriftung des ESP32 lesen (3V3, GND, 5V), welches USB-Kabel | B 0 |
| 8 | Strom messen: Multimeter in Reihe, Buchse umstecken. Vorher hieß es nur „messen“ | E 1.2 |
| 9 | Messabweichung und Toleranz: Warum stimmt die Messung nie genau mit der Rechnung überein? | E 1.2 |
| 10 | Formeln umstellen (U = R × I nach R oder I) | E 1.2, Konstrukteur-Spur |
| 11 | Taster: Welche der vier Beine sind verbunden? | E 1.6 |
| 12 | Elko hat Plus und Minus, verpolt kann er kaputtgehen | E 1.6 |
| 13 | Pinbelegung (E, B, C) im Datenblatt finden, bevor der Transistor gesteckt wird. Datenblätter kamen vorher erst in Part 3 | E 2.3 |
| 14 | Woher kommen 5 V für das Relais? | E 2.5 |
| 15 | Hexadezimalzahlen (I²C-Adressen wie 0x68) | E 2.6 |
| 16 | **Software einrichten:** Arduino IDE, Boardpaket für den ESP32, USB-Treiber (CP2102), Port wählen, Ladekabel ohne Daten | neues E 3.1 |
| 17 | Was Code, Kompilieren, Hochladen und der serielle Monitor sind, wie man eine Fehlermeldung liest | neues E 3.2 |
| 18 | **Programmieren selbst:** Variablen, Datentypen, Bedingungen, Schleifen, Funktionen standen nur als Lernziel da, ohne eigenes Experiment | neue E 3.3 und E 3.4 |
| 19 | Bibliotheken installieren und nutzen (für Matrix, Sensoren, MQTT, TinyML) | neues E 4.5 |
| 20 | Was Logikpegel sind und warum ein Pegelwandler nötig ist | neues E 4.6 |
| 21 | Part 3 war mit Programmieren, Eingängen, PWM, Arrays und Matrix überladen | geteilt in Part 3 (Gehirn) und Part 4 (Gesicht) |
| 22 | Interrupts standen als Lernziel da, ohne Experiment | E 5.6 |
| 23 | Steckbrett-Netzteilmodul einrichten (Eingang, Jumper 3,3 V oder 5 V) | E 6.2 |
| 24 | Mechanik: Servo und Sensor befestigen | B 6 |
| 25 | Lötkolben einrichten: Der Pinecil braucht ein USB-C-Netzteil mit Power Delivery. Lüften, Hände waschen | E 7.1 |
| 26 | Netzwerk-Grundbegriffe (Router, IP-Adresse, 2,4 GHz, Client und Server) | E 8.1, E 8.2 |
| 27 | WLAN-Passwort stand bis E 8.6 im Code | eigene Datei ab E 8.1 |
| 28 | HTML für Buddys Webseite | fertige Vorlage mit Erklärung in E 8.2 |
| 29 | Terminal und Software-Installation für den MQTT-Broker | Schritt für Schritt in E 8.3 |
| 30 | Python einrichten für das Training am PC | E 9.4, nur Konstrukteure. Entdecker trainieren auf dem Gerät (E 9.3) |
| 31 | Englische Fachwörter (GND, VCC, Pin, Upload, Datasheet) | Glossar auf der Website (geplant), bis dahin erklärt jede Mission ihre Begriffe beim ersten Auftreten |

**Bewusst vorausgesetzt:** Lesen, einen Computer mit Browser bedienen, Dateien herunterladen und Programme installieren. Bei Kindern übernimmt das die Begleitperson.

**Nicht geprüft:** Ob die Erklärungen wirklich verständlich sind, zeigt erst ein Test mit echten Einsteigern. Empfehlung: Part 0 und 1 mit einem Kind und einem Erwachsenen ohne Vorwissen testen, bevor Part 2 geschrieben wird.

[Trainingswissen] Ob neuere Windows- und macOS-Versionen den CP2102-Treiber schon mitbringen, ist nicht geprüft. E 3.1 beschreibt deshalb beide Fälle.

## 7. 3,3-V-Kennzeichnung

Der ESP32 arbeitet mit 3,3 V. Seine Eingänge vertragen laut Datenblatt höchstens etwa 3,6 V. [Trainingswissen, vor dem Schreiben am Datenblatt prüfen]

| Bauteil | Problem | Lösung im Kurs | Part |
| --- | --- | --- | :---: |
| MAX7219-Matrix ⚠ | braucht 5 V, HIGH-Schwelle der Eingänge laut Datenblatt 3,5 V | 5 V versorgen, Signale über Pegelwandler. Übergang: Augen am 74HC595 | 4 |
| HC-SR04 ⚠ | braucht 5 V, Echo liefert 5 V | Echo über Spannungsteiler 1 kΩ / 2 kΩ, Übung aus E 1.5 | 5 |
| HC-SR501 (PIR) ⚠ | Versorgung ab etwa 5 V | Versorgung aus 5 V, Ausgang liegt bei etwa 3,3 V und geht direkt an den GPIO. Vorher messen | 5 |
| LCD 1602 ⚠ | braucht meist 5 V | 5 V versorgen, RW fest auf GND (nur schreiben, dann kommen keine 5 V zurück) | 8, 9 |
| L293D ⚠ | Logikversorgung mindestens 4,5 V | im Kurs nicht nötig, DC-Motor läuft über MOSFET (E 6.4) | – |
| DS1307 ⚠ | braucht 4,5 bis 5,5 V, Pull-ups ziehen I²C auf 5 V | nicht verwenden, Ersatz DS3231 oder NTP | – |
| RC522 | 3,3-V-Bauteil | **nur** an 3,3 V, nie an 5 V | 5 |
| Servo, Schrittmotor, Relais | Motor bzw. Spule braucht 5 V | eigene 5-V-Schiene, gemeinsame Masse, Steuersignal 3,3 V | 2, 6 |

Die Angaben gelten für die Chips laut üblichen Datenblättern. Module verschiedener Hersteller können abweichen. [Trainingswissen, vor dem Schreiben jeder Mission prüfen]

## 8. Hardwareliste

### Aus dem Bestand

| Teil | Part |
| --- | --- |
| ESP32-DevKit 38 Pin (WROOM-32, USB-C) | ab 0 |
| Steckbrett 830, Steckbrücken, Dupont-Kabel | ab 0 |
| Multimeter | ab 0 |
| 9-V-Batterie mit Clip | 0 |
| LEDs (rot, gelb, grün, blau, weiß), RGB-LED | 1 bis 4 |
| Widerstände, Taster, Elkos 10 µF und 100 µF, Keramik 100 nF | 0 bis 7 |
| Fotowiderstand, Thermistor, 1N4007 | 2, 5, 6 |
| S8050 oder PN2222 | 2 |
| 5-V-Relais, Neigungsschalter | 2 |
| 74HC595, 7-Segment 1-stellig | 2, 4 |
| MAX7219-Matrix | 4 |
| Potentiometer 10 kΩ | 2, 5, 6 |
| GY-521, RC522 mit Karten, HC-SR04, HC-SR501 | 5, 9 |
| Servo SG90, Schrittmotor mit ULN2003, DC-Motor mit Flügel, passiver Summer | 6 |
| Netzteilmodul fürs Steckbrett, 9-V-Netzteil | 6 |
| Lötkolben (dazu USB-C-Netzteil mit Power Delivery), Lötzubehör, Lochraster | 7, 10 |
| 18650-Zelle mit Halter und Kippschalter | 7 |
| LCD 1602, Folientastatur 4 × 4 | 8, 9 (optional) |
| DHT11, Schallsensor, IR-Empfänger mit Fernbedienung, Joystick, Drehencoder, Wasserstandsensor, 4-stellige 7-Segment-Anzeige | Zusatz-Experimente und eigene Erweiterung |

Nicht verwendet: Uno R3, Prototyp-Shield, L293D, DS1307, Powerbank-Modul (nur als Negativbeispiel in Boss 7), aktiver Summer (optional in Part 1).

### Zu kaufen

Suchbegriffe für die Suche im Elektronikhandel. Keine Shop-Links im Repository.

| Teil | Suchbegriff | ab Part | Pflicht |
| --- | --- | :---: | :---: |
| zweites Steckbrett | „Breadboard 830“ | 0 | ja (oder Erweiterungsboard) |
| Erweiterungsboard | „ESP32 Expansion Board 38 Pin“ | 0 | nein |
| Logic-Level-MOSFET | „IRLZ44N“ oder „D4184 MOSFET Modul“ | 2 | ja |
| Pegelwandler | „Pegelwandler 3,3 V 5 V 74HCT125“ oder „BSS138 Level Shifter“ | 4 | ja |
| Elko 1000 µF | „Elko 1000 µF 16 V“ | 6 | ja |
| Lademodul mit Schutz | „TP4056 USB-C mit Schutzschaltung DW01“ | 7 | ja |
| 3,3-V-Regler | „LDO 3,3 V low dropout 500 mA“ (nicht AMS1117) | 7 | ja |
| Echtzeituhr | „DS3231 Modul“ | 8 | ja |
| Umweltsensor | „BME280 Modul“ (Chip-ID im I²C-Scan prüfen: 0x60 = BME280, 0x58 = BMP280) | 8 | nein |
| Mikrofon | „INMP441 I2S“ | 10 | nein |
| Verstärker mit Lautsprecher | „MAX98357A I2S“ | 10 | nein |
| schnellerer Controller | „ESP32-S3 DevKit“ | 9 | nein |

Hinweis BSS138-Pegelwandler: Die Flanken sind langsamer, den SPI-Takt der Matrix dann niedrig halten (z. B. 1 MHz). [Trainingswissen]

## 9. Bilanz

| Part | Experimente | Baustein | Boss |
| :---: | :---: | :---: | :---: |
| 0 | Start + 6 | B 0 | Boss 0 |
| 1 | 6 | B 1 | Boss 1 |
| 2 | 6 | B 2 | Boss 2 |
| 3 | 6 | B 3 | Boss 3 |
| 4 | 6 | B 4 | Boss 4 |
| 5 | 6 | B 5 | Boss 5 |
| 6 | 6 | B 6 | Boss 6 |
| 7 | 6 | B 7 | Boss 7 |
| 8 | 6 | B 8 | Boss 8 |
| 9 | 6 | B 9 | Boss 9 |
| 10 | 5 | B 10 | Boss 10 |
| **Summe** | **Start + 65** | **11** | **11** |

Insgesamt 88 Missionen. Viele bestehende Missionen der Türklingel-Kampagne (Sicherheit, Steckbrett, Multimeter, Stromkreis, Ohm, Datenblatt, Programmieren, Entprellen, PWM, Li-Ion, Tiefschlaf, MOSFET, Löten) dienen als Vorlage (siehe [Archiv](archiv.md)) und werden für Buddy angepasst.

## 10. Erweiterungs-Parts nach dem Finale

Road to Buddy endet nicht mit Part 10. Buddy ist so gebaut, dass er weiter wachsen kann: Steckverbinder statt fest gelöteter Sensoren (E 10.2), freie Pins und Platz im Strombudget (E 10.1). Jeder Erweiterungs-Part hat dieselbe Form wie die Haupt-Parts (Experimente, Baustein, Boss) und setzt nur das Finale voraus. Die Reihenfolge ist frei wählbar.

| Erweiterung | Buddy kann danach | Neue Themen | Wiederverwendbar aus | Zusätzliche Hardware (Suchbegriff) |
| --- | --- | --- | --- | --- |
| **X1: Buddy fährt** | rollt über den Schreibtisch, folgt dir, hält an der Tischkante | H-Brücke, Getriebemotoren, Anlaufstrom, Regelkreis (P, PID), Encoder, Odometrie | Kampagne Fahrroboter (Motor, Fahrwerk, Regler, Tacho) | „2WD Chassis Getriebemotor“, „DRV8833 Modul“, „TCRT5000“ (Kantenerkennung), „Gabellichtschranke Encoder“ |
| **X2: Mehr Sinne** | spürt Luftqualität, Farben, Gesten in der Luft | neue I²C-Sensoren, Sensorfusion, Datenblätter selbstständig lesen | Part 5, Part 8 | z. B. „SGP30“ oder „SCD40“ (CO₂), „TCS34725“ (Farbe), „APDS-9960“ (Gesten) |
| **X3: Buddy spricht** | hört ein Weckwort, antwortet mit Tönen oder Stimme | I²S, Audio abtasten, Schlüsselwort-Erkennung als TinyML | Part 9 (TinyML), Part 10 | „INMP441 I2S“, „MAX98357A I2S“, Lautsprecher 4 Ω |
| **X4: Buddy sieht** | erkennt Gesichter oder Gegenstände | Kamera, Bilddaten, Bildklassifikation auf dem Gerät, Datenschutz bei Bildern | Türklingel-Kampagne (Auge) | „ESP32-S3 Kamera“ oder „ESP32-CAM“ |
| **X5: Buddy und das Zuhause** | meldet Raumklima, schaltet über MQTT andere Geräte | Smart-Home-Anbindung, Automationen, Sicherheit im Heimnetz | Part 8 | keine Pflicht |

Die Inhalte von X1 und X4 existieren zu großen Teilen schon in den archivierten Kursen (siehe [Archiv](archiv.md)). Sie werden von dort übernommen und für Buddy angepasst, wenn die Erweiterung geschrieben wird.

Die Auswahl der Zusatzsensoren in X2 ist ein Vorschlag. Teile und 3,3-V-Tauglichkeit werden erst beim Schreiben geprüft. [Trainingswissen, nicht geprüft]

## 11. Technische Folgen (nach Freigabe)

- Road to Buddy wird die Hauptkampagne auf der Startseite, mit eigener Fortschrittsgrafik: Buddy füllt sich Part für Part, wie bisher die Klingel. Erweiterungs-Parts erscheinen nach dem Finale als zusätzliche Module an Buddy.
- Türklingel und Fahrroboter sind archiviert (siehe [Archiv](archiv.md)). Ihre IDs `m-*` und `r-*` werden nicht neu vergeben, schon gesammelte XP bleiben erhalten.
- Missions-IDs ändern sich nie (der gespeicherte Fortschritt hängt daran). Übernommene Missionen behalten ihre alte ID.
- Schalter für die Spur (Entdecker / Konstrukteur) in den Einstellungen, Missionen bekommen Spur-Abschnitte.
- Firmware je Part im Ordner `firmware/buddy-part-N`, Entdecker-Code mit markierten Stellschrauben.
- Lernmaterial für Part 9 (Datensammler, Trainingsskript, Beispielmodell) im Ordner `firmware/buddy-part-9`.

## 12. Offene Entscheidungen

1. **Werkzeug für Part 9:** Training am PC mit Python und TensorFlow (frei, offen, aber Installationshürde) oder mit einem Webdienst (einfacher, aber Konto nötig und Daten verlassen den Rechner). Empfehlung: Python für Konstrukteure, Training auf dem Gerät (E 9.3) für Entdecker, damit Kinder kein Konto brauchen.
2. **Cloud-KI im Kurs:** als optionalen Zusatz in Part 9 behalten (Empfehlung) oder ganz in die eigene Erweiterung in Part 10 schieben?
3. **Gehäuse:** Vorlage für 3D-Druck bereitstellen, oder nur Karton und Holz anleiten?

## Quellen

- Alfieri, L., Brooks, P. J., Aldrich, N. J. & Tenenbaum, H. R. (2011). Does discovery-based instruction enhance learning? *Journal of Educational Psychology*, 103(1), 1–18. https://doi.org/10.1037/a0021017
- Kirschner, P. A., Sweller, J. & Clark, R. E. (2006). Why minimal guidance during instruction does not work. *Educational Psychologist*, 41(2), 75–86. https://doi.org/10.1207/s15326985ep4102_1
- Verordnung (EU) 2016/679 (DSGVO), Art. 8. https://gdpr-text.com/de/read/article-8 [Primärquelle, Gesetzestext]
- Espressif (2026). Gesture recognition based on TFLite. https://developer.espressif.com/blog/2026/04/gesture-recognition-based-on-tflite/ [Primärquelle Hersteller, kein Peer-Review]
- Espressif. ESP-TFLite-Micro Workshop. https://developer.espressif.com/workshops/esp-tflite-micro/ [Primärquelle Hersteller, kein Peer-Review]
