# Archiv: Türklingel und Fahrroboter

Die ersten beiden Kurse sind seit dem 28. Dezember 2026 nicht mehr Teil der Seite. **Road to Buddy** ist der einzige aktive Kurs. Gelöscht ist nichts: Der letzte Stand mit beiden Kursen ist der Commit [`d13911d`](https://github.com/ZEN-ZER0-NULL/zerotohero-Electronics/tree/d13911d0e34cb356e300c51a1b9d853a835d6fde) in der Historie von `main`.

| Kurs | Missionen | Firmware | Lehrplan |
| --- | --- | --- | --- |
| **Die smarte Türklingel** (Kampagne 1) | 58 Missionen, `m-*.mdx` in [`src/missionen`](https://github.com/ZEN-ZER0-NULL/zerotohero-Electronics/tree/d13911d0e34cb356e300c51a1b9d853a835d6fde/src/missionen) | `akt-2` bis `akt-8` in [`firmware`](https://github.com/ZEN-ZER0-NULL/zerotohero-Electronics/tree/d13911d0e34cb356e300c51a1b9d853a835d6fde/firmware) | [README von damals](https://github.com/ZEN-ZER0-NULL/zerotohero-Electronics/blob/d13911d0e34cb356e300c51a1b9d853a835d6fde/README.md#kampagne-1-die-smarte-türklingel) |
| **Der Fahrroboter** (Kampagne 2) | 32 Missionen, `r-*.mdx` in [`src/missionen`](https://github.com/ZEN-ZER0-NULL/zerotohero-Electronics/tree/d13911d0e34cb356e300c51a1b9d853a835d6fde/src/missionen) | `roboter-akt-1` bis `roboter-akt-6` in [`firmware`](https://github.com/ZEN-ZER0-NULL/zerotohero-Electronics/tree/d13911d0e34cb356e300c51a1b9d853a835d6fde/firmware) | [README von damals](https://github.com/ZEN-ZER0-NULL/zerotohero-Electronics/blob/d13911d0e34cb356e300c51a1b9d853a835d6fde/README.md#kampagne-2-der-fahrroboter) |

Dort liegen auch die Einkaufslisten (`src/data/teile.ts`) und die Grafiken (`Klingel.astro`, `Roboter.astro`). Die interaktiven Trainer (zum Beispiel MOSFET, H-Brücke, Regler) sind weiter im aktiven Stand, weil kommende Parts sie brauchen.

## Alte Kurse lokal starten

```bash
git clone https://github.com/ZEN-ZER0-NULL/zerotohero-Electronics.git
cd zerotohero-Electronics
git checkout d13911d
npm install
npm run dev
```

## Eine Mission als Vorlage zurückholen

```bash
git show d13911d:src/missionen/m-2-7.mdx > src/missionen/b-3-6.mdx
```

Danach ID, Prüfungen und Texte an Buddy anpassen. Die alten IDs `m-*` und `r-*` werden nicht neu vergeben, weil gespeicherter Fortschritt daran hängt.
