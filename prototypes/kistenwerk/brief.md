# Game Brief: Kistenwerk

## In your words
Ein Fabrik Spiel wie z.B alchemy factory.
Wo man Fabriken baut um etwas herzustellen

1. Moment: alchemy factory durch diese großen fabrikstrecken aber alles ist klein gehalten und Man muss nicht so ewig laufen um seine Produktion zu sehen.
2. Fantasie: das man simple produtionsstetten kompakt bauen kann ohne die leichten Sachen immer wider zu bauen.
3. Spiele: sandustry, satisfactory, factorio
4. Genres: Aufbauspiele und cosy sollte schon sein.
5. Erlebnis: Herausforderungen von Produktionen so effizient wie möglich zu machen ohne das es zu sehr ins Detail geht
7. erstes Spiel

Platz: Es soll eine Werkbank geben die als HUB dient wo man Kisten erstellen kann wo man dann die Produktionen reinbaut, und wenn man mit der Kiste „fertig“ ist geht man auf die Werkbank und dort ist nur eine kleine Kiste

Das mit den Mikro-Logistik mit Treibstoff können wir trotzdem machen

After play: Auf der Werkbank sollte ein Rand sein wo man die vorhanden Kisten sind um sie auf die Werkbank zu platzieren, die Fließbänder sollte man auch splitten können
After play: Ich würde lieber eine schnellauswähl leiste haben die man frei wählen kann das man ein Menü hat wo alle Bauteile aufgelistet sind die man in die schnell leiste legen kann
After play: Update sollte es auch geben das Fließbänder schneller laufen resoursen kommen mehr raus, das Treibstoff mehr bringt

Gewählt: Konzept „Kistenwerk“, Gefühl „Gemütliches Tüfteln“, Bildrichtung „Pappe & Stempel“, Plattform PC. Ganzes Konzept: design/gdd/game-concept.md

**Pitch:** Bau Produktionsketten in kleine Pappkisten: Jede fertige Kiste wird an deiner Werkbank zu einer neuen Maschine, und die ganze Fabrik passt auf einen Bildschirm.

**Genre:** Fabrik-Aufbauspiel (factory-automation), gemütlich, Gefühl „tidy“ *(inferred (strong))*

**Controls:** Maus: Linksklick setzt Maschine, Ziehen legt Förderband, Rechtsklick hebt auf (volle Erstattung), R dreht, Doppelklick auf eine Kiste steigt hinein, Esc/„Zurück zur Werkbank“ steigt aus, Strg+Z macht rückgängig. *(guessed)*

**Question:** Fühlt es sich wie eine Belohnung an, eine laufende Kette in eine Kiste zu packen und sie an der Werkbank als Baustein wiederzuverwenden?

**Hooks:** Die Kiste als Maschine: hineinsteigen, Kette auf 8×8 bauen, zurück an der Werkbank ist sie ein kleiner Karton mit Etikett „3/min ✓ · 14 Felder“. Kopien sind Exemplare einer Vorlage.

**Intent:** soft or no failure *(you said: „Fehler sind sichtbar, nie bestrafend“)*

## Look and references
- Look: „Pappe & Stempel“: alles sieht aus wie am Küchentisch aus Pappe, Klebeband und Stempelkissen gebastelt. Werkbank = Holztisch mit warmem Licht von oben links; Kisten = Pappkartons mit Klebestreifen und Etikett, innen die Kartoninnenseite mit aufgezeichnetem Bleistift-Raster. Palette: Grundwelt Packpapier-Braun, Creme, Holz (neutral); Ressourcen tragen Stempelfarbe *und* eigene Form (Erz = blaues Quadrat, Kohle = schwarzes Dreieck, Holz = grüner Kreis-Stempel mit Jahresring, Barren/Bretter/Zahnräder als eigene Stempelformen); Status: grünes „✓“, gelbes „~“, kein Rot. Unfertiges/stehendes ist Umriss, laufendes ist ausgefüllt. Signatur: der Kisten-„Plopp“ beim Zuklappen und das gestempelte Etikett. Every figure drawn, no emoji, no plain circles.
- References: Alchemy Factory (kompakte, lange Fabrikstrecken), Factorio (Ketten, Bänder, Optimierungslust), Satisfactory (Freude am Wachsen), Sandustry (gemütlicher Fabrik-Ton), Opus Magnum (Effizienz auf kleiner Fläche).
- View: 2D · Camera: static von oben; Werkbank und jede Kiste passen ganz ins Fenster.

## First minute
Die Werkbank liegt da, links drei Rohstoff-Quellen (Erz, Kohle, Holz), rechts der Auftragszettel „5 Barren“. Ein Klick auf die Erz-Quelle wirft ein Erz von Hand aus; der Spieler setzt einen Ofen, zieht ein Band von Erz und Kohle zum Ofen und vom Ofen zum Auftrag: die ersten Barren laufen sichtbar durch, der Zettel zählt hoch. Auftrag 2 („Zahnräder“) braucht mehr Platz, als die Werkbank hergibt: Der Spieler legt eine neue Kiste an, steigt hinein (8×8, Eingänge links, Ausgang rechts), baut Ofen → Presse, steigt aus – und auf der Werkbank steht ein kleiner Karton mit „2/min ✓“. Das ist der Hook.

## Challenge
Kein Verlieren. Ab Minute 3–5 kommen Rezepte mit zwei Zutaten plus Kohle, und Maschinen arbeiten unterschiedlich schnell (Verhältnisse ausbalancieren). Ab Auftrag 4–5 reicht eine Kiste nicht mehr: Kisten müssen kopiert und in andere Ketten eingesteckt werden, und das 8×8-Raster wird eng. Fehler kosten nur Zeit: Bänder stauen sich sichtbar, Maschinen ohne Kohle stehen als Umriss, alles läuft nach dem Korrigieren weiter. Jeder Auftrag hat eine gestempelte Bestmarke (Durchsatz, Felder) zum Verbessern.

## Core loop
- Auftrag lesen → Kiste anlegen, hineinsteigen, Kette auf 8×8 bauen
- Engpass sehen (Stau, Umriss-Maschine) → umbauen, bis das Etikett „✓“ zeigt
- Zurück zur Werkbank: Kiste ist ein Baustein → kopieren, verketten, Auftrag erfüllen
- Erfüllter Auftrag schaltet Maschine/Rezept frei → nächster Auftrag

## Goal & fail state
- Ziel: eine Kette von ~8 Aufträgen bis zum Endprodukt der Slice (Spielzeug-Kreisel aus Zahnrad + Brett) erfüllen. Eine Sitzung fühlt sich fertig an, wenn eine Kiste „✓“ zeigt.
- Kein Fail State: Staus und fehlende Kohle sind sichtbar und lösen sich nach Korrektur. *(you said)*

## Features
- [x] Werkbank als Hub mit Rohstoff-Quellen und Auftragszettel
- [x] Kiste anlegen, betreten, verlassen; Innenraum 8×8 mit Ein-/Ausgangs-Ports
- [x] Maschinen und Bänder setzen per Klick/Ziehen, Aufheben mit voller Erstattung, Strg+Z
- [x] Sichtbarer Fluss: Teile fahren auf Bändern, Stau bündelt sich, nichts geht verloren
- [x] Kiste = Vorlage: Kopien auf der Werkbank sind Exemplare, Änderung gilt für alle
- [ ] Etikett mit Durchsatz/min und belegten Feldern; Bestmarke pro Auftrag
- [x] Schnellleiste (9 Plätze) frei belegbar über ein Bauteil-Menü (B) mit allen Bauteilen und eigenen Kisten (ersetzt den Kisten-Rand)
- [x] Verbesserungen für Marken aus Aufträgen: schnellere Bänder, ergiebigere Quellen, besserer Treibstoff (je 3 Stufen, im Bauteil-Menü)
- [x] Bänder splitten: Verteiler von Anfang an, direkt auf ein Band setzbar
- [x] Kohle als Treibstoff-Zutat für den Ofen (ohne Kohle: Umriss, Pause, läuft weiter)

## Your systems
- Werkbank als Hub · in the slice
- Kisten mit Innenraum (eine Ebene) · in the slice
- Vorlagen und Exemplare · in the slice
- Treibstoff (Kohle) · in the slice
- Aufträge an der Werkbank · in the slice
- Kisten in Kisten (Verschachtelung) · later
- Baupläne teilen · later

## Keep
-

## Avoid
- lange Laufwege oder große Karten („Man muss nicht so ewig laufen“)
- leichte Sachen immer wieder bauen müssen
- zu viel Detail („ohne das es zu sehr ins Detail geht“): keine Statistik-Tabellen
- Kämpfe, Gegner, Ausfälle als Strafe; Verschleiß oder Wartung
- Namen, Grafik, Figuren und UI von Alchemy Factory, Factorio, Satisfactory, Sandustry

## Out of scope
- Kisten in Kisten (mehr als eine Ebene): grow it
- Strom, Flüssigkeiten, zweites Netz: add it as a feature
- Forschung, die Maschinen freischaltet: grow it
- Lange Ketten, die frühe Materialien weiter nutzen: grow it
- Baupläne teilen (Datei): add it as a feature
- Sound und Tutorial-Texte, Steam-Build: grow it

## Build order
1. Slice: Werkbank mit 3 Quellen und Auftragszettel, Ofen mit Kohle, Bänder mit sichtbarem Stau, dann Kiste anlegen/betreten/verlassen mit Ports, Kiste als Block mit Etikett, Kopien als Exemplare; ~8 Aufträge bis zum Kreisel. Kein Verlieren.
2. Größere Kisten freischaltbar und Bestmarken-Vergleich.
3. Zweite Verschachtelungsebene.

---
**Kill condition:** Wenn sich das Verpacken nach zwei Änderungsrunden wie ein Umweg statt wie eine Belohnung anfühlt. *(guessed)*

**Who it's for / what they feel:** Fabrikspiel-Fans, denen große Karten zu viel sind: ruhiges Tüfteln, Stolz auf die kleine, perfekte Kiste.

**Games you love / don't:** Love Alchemy Factory (große Fabrikstrecken, aber alles klein), Sandustry, Satisfactory, Factorio.
