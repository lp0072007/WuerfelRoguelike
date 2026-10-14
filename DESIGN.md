# Würfel-Roguelike – Design-Dokument

> Arbeitstitel. **Nicht** „Kniffel“ oder „Yahtzee“ nennen – beides sind geschützte Marken
> (Schmidt Spiele / Hasbro). Die Mechanik selbst ist frei.

## Pitch
Ein Incremental-Roguelike im Stil von Balatro, aufgebaut auf dem Würfel-Klassiker mit 5 Würfeln.
Du kämpfst dich mit Würfeln durch ein Casino: Jede Runde wartet ein **Gegner mit Lebenspunkten**
(Gegner → Elite-Gegner → Boss), jeder Wurf macht **Schaden**. Besiegte Gegner geben Geld als Beute für den Shop.
Am Ende jedes Runs wartet der Finalboss **„Der Casinobesitzer“**.

## Kernloop
- Ein Run = **8 Wochen**, jede Woche = **3 Runden** (Kleine Rate, Große Rate, **Boss**).
- Pro Runde: **4 Würfe**. Ein Wurf = 5 Würfel werfen, bis zu **2× nachwürfeln** (Würfel halten),
  dann Ergebnis in eine Kategorie eintragen.
- Erreichst du das Rundenziel → Belohnung + Shop. Würfe aufgebraucht ohne Ziel → Run vorbei.

## Run-Ende & Spielmodi
- Ein Run hat (je nach Modus) **4 Wochen**. Der Boss der letzten Woche ist immer der **Finalboss „Der Casinobesitzer“**:
  Rate ×2 und nur 1 Nachwurf. Wer ihn schlägt, hat den Run geschafft.
- Modi schalten sich verzweigt frei (Sieg im angegebenen Modus). Bot-Gewinnrate = simpler Bot ohne Planung.

| Modus | Regeln | Freischalten durch | Bot |
|---|---|---|---|
| Tutorial | 1 Woche, geskriptete Würfe, 34 Schritte erklären alles (Würfeln, Halten, Block, Rechnung, Shop, Pakete, Boss) | – | – |
| Normaler Run | 4 Wochen, 4 Würfe, 2 Nachwürfe, $4 | – | 13 % |
| Sparkurs | 3 Würfe pro Runde | Normal | 4 % |
| Endlos | kein Ende, Gegner-HP wachsen ×2,2/Woche ab Woche 8, alle 4 Wochen Finalboss, Rekord | Normal | bis W10 |
| Glas-Kanone | alle Würfel Glas, Gegner-HP ×1,3 | Normal | 13 % |
| Pleitegeier | $25 Start, kein Rundengeld, nur Zinsen | Sparkurs | 4 % |
| Hochstapler | Gegner-HP ×1,5, $8 Start | Sparkurs | 7 % |
| Sechser-Fanatiker | Würfel nur 2/4/6, Gegner-HP ×1,2 | Glas-Kanone | 10 % |
| Sudden Death | 1 Wurf, 5 Nachwürfe, Gegner-HP ×0,4 | Pleitegeier | 4 % |
| Chaos-Würfel | Zufallswürfel, 2 Materialien, 1 Glücksbringer, Gegner-HP ×1,5 | Hochstapler | 20 % |
| Bossrush | jede Runde Boss mit 2 Effekten, Gegner-HP ×0,9 | Hochstapler | 11 % |
| Ein-Block-Run | Kategorien 1× pro Run, 1 Wurf, 4 Nachwürfe, Gegner-HP ×0,2 (Experte, sehr glücksabhängig) | Sudden Death | 0,2 % |
| Sammler | 7 Glücksbringer-Plätze, Shop nur Pakete | Chaos | 9 % |
| Würfelschmied | 6 Würfel, Shop nur Würfel-Upgrades, $8, Gegner-HP ×0,7 | Sechser-Fanatiker | 4 % |
| Marathon | 8 Wochen | Chaos | 0 % |
| Gezinkt | nächster Wurf sichtbar, Gegner-HP ×2 | Bossrush | 1,5 % (Bot nutzt Vorschau nicht) |
| Hardcore | 3 Würfe, 1 Nachwurf, Gegner-HP ×1,5 | Marathon | 0,1 % |

- Bot-Test Normaler Run (simpler Bot, ~14.000 Runs): 12 % gewonnen, 17 % am Finalboss gescheitert,
  28 % schon am ersten Boss. Menschen spielen deutlich besser – trotzdem Woche 1 im Auge behalten.

## Spielzeit (Schätzung)
Aus Bot-Runs gezählt (Würfe, Nachwürfe, Wertungs-Schritte, Shop-Besuche, Pakete) × Animationszeiten aus dem Code
+ Denkzeit (5 s Kategorie wählen, 3 s pro Nachwurf, 25 s pro Shop-Besuch, 5 s pro Kauf).

| | Geschaffter Run | Verlorener Run (Ø) |
|---|---|---|
| 4-Wochen-Modi | 11–15 min | 3–12 min |
| Marathon (8 Wochen) | ~29 min | ~9 min |
| Endlos (bis ca. Woche 8) | ~30 min | ~9 min |

- Animationen „Schnell“ spart nur ~1 min pro Run: Die meiste Zeit ist Nachdenken und Shop.
- Alle Modi freischalten: ca. **7–9 Stunden**. Alle 15 Modi gewinnen: ca. **13–17 Stunden**
  (Annahme: Spieler gewinnt 3–5× so oft wie der simple Bot).

## Der eigene Kniff: Der Block
- **Jede Kategorie darf pro Woche nur einmal benutzt werden.** Danach wird der Block zurückgesetzt.
- 13 Kategorien, max. 12 Würfe pro Woche → man muss planen (Full House jetzt oder für den Boss aufheben?).
- Wer eine Runde früh schafft, spart Kategorien für später.
- **Oberer Bonus:** 63 Augen in Einser–Sechser innerhalb einer Woche → ×2 Mult für den Rest der Woche.

## Punkteformel
`Punkte = (Grund-Chips + Augensumme) × Mult`

| Kategorie | Chips | Mult | pro Level |
|---|---|---|---|
| Einser–Sechser | 5 | ×1 | +10 / +1 |
| Dreierpasch | 15 | ×2 | +15 / +1 |
| Viererpasch | 30 | ×3 | +20 / +2 |
| Full House | 35 | ×3 | +20 / +2 |
| Kleine Straße | 30 | ×3 | +20 / +2 |
| Große Straße | 45 | ×4 | +25 / +2 |
| Fünfling | 100 | ×8 | +40 / +3 |
| Chance | 0 | ×1 | +10 / +1 |

Einser–Sechser zählen nur die passenden Würfel, alle anderen Kategorien die Summe aller Würfel.

## Upgrade-Arten
1. **Glücksbringer** (max. 5 Plätze, wie Joker). Wirken in Reihenfolge von links nach rechts.
2. **Würfel umbauen** (das Alleinstellungsmerkmal):
   - Seiten ändern: niedrigste Seite → 6, → 7, → ★ (Joker-Seite, zählt als beliebige Zahl)
   - Materialien: Gold (+$1 pro Wurf), Glas (×2 Mult, kann zerbrechen), Feuer (+4 Mult)
   - Später: 6. Würfel, Blei, Würfel mit 8/10/12 Seiten
3. **Notizzettel** – Kategorie leveln (wie Planetenkarten).
4. **Gutscheine** – permanent +1 Nachwurf / +1 Wurf pro Runde.
5. **Glückspakete** (wie Booster-Packs): verschlossen kaufen, öffnen, gratis Karten aussuchen.
   | Paket | Inhalt | Preis |
   |---|---|---|
   | Glücksbringer-Paket | 3 Glücksbringer, wähle 1 | $6 |
   | Mega-Glücksbringer-Paket (selten) | 5 Glücksbringer, wähle 2 | $10 |
   | Notizblock | 3 Notizzettel, wähle 1 | $4 |
   | Dicker Notizblock | 5 Notizzettel, wähle 2 | $7 |
   | Würfelbeutel | 3 Würfel-Seiten/Materialien, wähle 1 | $5 |
   | Wundertüte | 4 gemischte Karten, wähle 1 | $5 |
6. *(geplant)* **Einmal-Items** – Würfel auf beliebige Seite drehen, Kategorie wieder freischalten.

## Bosse
| Boss | Effekt |
|---|---|
| Der Geizhals | Nur 1 Nachwurf pro Wurf |
| Die Mauer | Straßen zählen nicht |
| Der Kassierer | Gerade Augen zählen 0 Chips |
| Der Wächter | Ein Würfel ist die ganze Runde festgeklebt |
| Der Dieb | Ein Glücksbringer ist diese Runde deaktiviert |
| Der Steuereintreiber | 1 Wurf weniger |

## Wirtschaft
- Belohnung: $3 / $4 / $5 je Runde + $1 pro übrigem Wurf + Zinsen ($1 pro $5, max. $5).
- Start mit $4. Shop: 2 Glücksbringer + 2 Items, Reroll $2 (+$1 pro Reroll).

## Meta-Progression (geplant)
- Neue Glücksbringer freischalten
- Start-Würfelsets (z. B. „nur gerade Würfel“, „4 Würfel mit hohen Werten“)
- Schwierigkeitsstufen

## Technik & Veröffentlichung
- **Prototyp:** HTML/JS im Ordner `prototype/` – nur zum Testen von Spielgefühl und Balance.
- **Finales Spiel:** Godot 4 mit GDScript (kostenlos, keine Umsatzbeteiligung, Export für PC/Web/Mobile).
- **Weg:** itch.io-Browser-Demo → Steam-Seite für Wunschlisten → Demo beim Steam Next Fest → Mobile.

## Roadmap
**Phase 1 – Prototyp fertig machen (jetzt)**
- [x] Kernloop, Block, Shop, Bosse, 20 Glücksbringer
- [x] Tutorial, Roll-Animation, Vollbild-Layout
- [ ] Punkteanimation (Chips/Mult zählen hoch, Glücksbringer wackeln beim Auslösen)
- [ ] Balance testen und anpassen
- [ ] Glücksbringer umsortieren (Reihenfolge ist wichtig)
- [ ] Mehr Inhalt: ~40 Glücksbringer, Einmal-Items, mehr Bosse

**Phase 2 – Spiel-Identität**
- [ ] Name + Thema festlegen
- [ ] Artstyle (Pixel-Art? Handgezeichnet?), Musik, Sounds
- [ ] Meta-Progression: Freischaltungen, Start-Würfelsets, Schwierigkeitsstufen

**Phase 3 – Godot-Umsetzung**
- [ ] Godot 4 Projekt aufsetzen, Spiellogik von JS nach GDScript übertragen
- [ ] Speicherstand, Einstellungen, Controller-Support

**Phase 4 – Veröffentlichung**
- [ ] Browser-Demo auf itch.io → Feedback sammeln
- [ ] Steam-Seite (Trailer, Screenshots) → Wunschlisten sammeln
- [ ] Steam Next Fest mit Demo → Release

## Offene Fragen
- Thema final? (Casino-Schulden vs. Alternative)
- Name des Spiels
- Balance der Zielwerte (siehe `WEEK_BASE` im Prototyp)
