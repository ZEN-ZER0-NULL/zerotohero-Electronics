# Firmware

Die Sketches für Road to Buddy entstehen ab Part 3, ein Ordner je Part (`firmware/buddy-part-N`). Part 0 bis 2 kommen ohne Programm aus, das ESP32 dient dort nur als Stromquelle.

**Gerätenachweis:** Jeder Sketch gibt über die serielle Schnittstelle (115200 Baud) eine Zeile im Format `KW-CHECK:<missions-id>:<ergebnis>` aus. Die Komponente `Seriell` auf der Missionsseite liest diese Zeile über Web Serial oder per Handeingabe.

**Zugangsdaten** (WLAN, Schlüssel) gehören in eine Datei `secrets.h`, die per `.gitignore` vom Repository ausgeschlossen ist.

Die Sketches der Türklingel und des Fahrroboters liegen im [Archiv](../docs/archiv.md).
