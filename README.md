# Katzenruhe

Deutschsprachige PWA: Tageskarte, sanftes Yoga und Meditation mit einer orangen Scottish-Shorthair-Katze.
Reines HTML, CSS und JavaScript – kein Build, kein Backend.

## Audio-Dateien

Die App läuft auch ohne Audio (Timer und Animationen). Lege die MP3-Dateien genau unter diesen Namen ab:

| Ordner | Dateien |
|---|---|
| `audio/affirmations/` | `day-01.mp3` … `day-15.mp3` |
| `audio/music/` | `morning.mp3`, `yoga.mp3`, `chakra.mp3` |
| `audio/cues/` | `countdown.mp3`, `switch.mp3`, `finish.mp3`, `breathe.mp3` (optional, Atem-Pause) |
| `audio/meditations/` | `wurzelchakra.mp3`, `herzchakra.mp3`, `energie-reset.mp3`, `abendruhe.mp3` |

Groß- und Kleinschreibung zählt auf GitHub Pages. Windows blendet Endungen oft aus: Aus `switch` wird dann
leicht `switch.mp3.mp3`, und die Datei wird nicht gefunden.

Die Texte der 15 Affirmationen stehen oben in `app.js` (`AFFIRMATIONS`).

## GitHub Pages

1. Repository auf GitHub anlegen und diesen Ordner nach `main` pushen.
2. *Settings → Pages → Deploy from a branch → `main` / `(root)`*.
3. Die Seite in Chrome auf Android öffnen und *App installieren* wählen.

## Lokal testen

```
python -m http.server 8080
```

Dann <http://localhost:8080> öffnen.
