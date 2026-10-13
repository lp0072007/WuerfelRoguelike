# Würfel-Roguelike (Arbeitstitel)

Incremental-Roguelike auf Basis des Würfel-Klassikers mit 5 Würfeln. Design: siehe [DESIGN.md](DESIGN.md).

## Prototyp spielen
Einfach `prototype/index.html` im Browser öffnen (Doppelklick).

**Steuerung**
- Leertaste: würfeln / nachwürfeln
- 1–5 oder Klick: Würfel halten
- Klick auf eine Kategorie im Block: Wurf eintragen
- Shift+M: +$20 (nur zum Testen)

Balance-Werte stehen oben im Script (`WEEK_BASE`, `ROUND_REWARD`, Glücksbringer in `CHARMS`).

## Struktur
- `DESIGN.md` – Spieldesign
- `prototype/` – HTML/JS-Prototyp zum Testen von Spielgefühl und Balance
- später: `game/` – das richtige Spiel in Godot 4
