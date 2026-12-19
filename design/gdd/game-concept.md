# Game Concept: Kistenwerk

*Created: 2026-12-18*
*Status: Draft (überarbeitet 2026-12-19: Thema Uhrwerk-Automat, die Uhr ist sein Herz)*

---

## Elevator Pitch

> Kistenwerk ist ein gemütliches Fabrik-Aufbauspiel, in dem du an einer Werkbank Stück für Stück einen Uhrwerk-Automaten baust. Zuerst baust du eine Uhr: sie wird sein Herz. Danach entstehen Kopf, Rumpf, Arme und Beine aus Messing, Stahl, Glas, Porzellan, Silber und Leder, hergestellt in kleinen Kisten. Jedes eingesetzte Teil erweckt ihn ein Stück mehr zum Leben, bis er aufsteht.

---

## Core Identity

| Aspect | Detail |
| ---- | ---- |
| **Genre** | Fabrik-Aufbauspiel / Automatisierung, gemütlich (Cozy), mit Optimierungs-Rätsel-Anteil; Thema: Uhrmacher-Werkstatt, die einen Uhrwerk-Automaten baut (leichte Fantasie) |
| **Platform** | PC (Steam / Epic) |
| **Target Audience** | Fabrikspiel-Fans, denen große Karten zu viel sind, und gemütliche Aufbau- und Puzzle-Spielende (siehe Target Player Profile) |
| **Player Count** | Einzelspieler |
| **Session Length** | 30–90 Minuten |
| **Monetization** | noch offen (Ziel: Hobby) |
| **Estimated Scope** | Large (18–30 Monate, solo) |
| **Comparable Titles** | Factorio, Satisfactory, Alchemy Factory, Sandustry; Opus Magnum (Optimierungs-Rätsel). Verkaufszahlen: nicht recherchiert |

---

## Core Fantasy

Ich bin Uhrmacher an meiner eigenen Werkbank. Meine Werkstatt wird immer mächtiger und bleibt trotzdem winzig: Was ich einmal gelöst habe, gehört mir für immer als Baustein. Aus diesen Bausteinen baue ich zuerst eine Uhr, und aus der Uhr wird das Herz eines Automaten, der neben meiner Werkbank Teil für Teil lebendig wird.

---

## Unique Hook

Wie Factorio, **und außerdem** packst du jede fertige Produktionskette in eine Kiste, die zu einer neuen Maschine wird. Die ganze Fabrik passt auf einen Bildschirm, einfache Ketten baust du nie zweimal, und das Ziel ist kein Raketenstart, sondern ein Uhrwerk-Automat, der mit jedem eingesetzten Teil lebendiger wird. Ein Uhrwerk ist selbst eine kleine Kiste voller Mechanik: Thema und Mechanik passen zusammen.

Struktur (in Niklas' Worten): Eine Werkbank dient als Hub, an der man Kisten erstellt. In die Kiste baut man die Produktion hinein. Ist man mit der Kiste „fertig“, geht man zurück zur Werkbank, und dort ist nur noch eine kleine Kiste.

---

## Thema: Der Uhrwerk-Automat

*Entschieden von Niklas am 2026-12-19: „Dann lieber nicht mit einer Spieluhr beginnen sondern mit einer Uhr das die Uhr der Kern ist und man nach und nach die Bauteile des Roboter baut, die materialen find ich gut und Bauteile auch“. Ersetzt das frühere Spieluhr-Thema.*

### Die Uhr auf der Werkbank, der Automat daneben
In Kapitel 1 steht mitten auf der Werkbank das offene Gehäuse einer Uhr. Es ersetzt den Auftragskorb: Es hat **Bauteil-Plätze** (Gehäuse, Feder, Zifferblatt, Uhrwerk), jeder mit einem Bedarf („1 Uhrwerk“, „12 Messingzahnräder“). Ist ein Platz voll, wird das Bauteil sichtbar eingesetzt. Wenn das Uhrwerk sitzt, **tickt die Uhr zum ersten Mal**: das Herz schlägt.

Danach wandert die Uhr in die Brust eines leeren **Montagegestells** neben der Werkbank. Dort entsteht der Automat, ein mannshoher Roboter im Uhrwerk-Stil. Er hat dieselbe Art Bauteil-Plätze (Kopf, Rumpf, Arme, Beine). Jedes eingesetzte Teil macht ihn sichtbar und hörbar lebendiger: erst tickt das Herz, dann öffnen sich die Augen, dann atmet und pfeift der Blasebalg, dann bewegen sich die Arme, am Ende steht er auf.

- **Fantasie, aber leise:** keine Magie-Effekte, sondern „was wäre, wenn Uhrmacher zaubern könnten“. Der Look bleibt die alte Werkstatt.
- **Klang als Belohnung:** Jedes Teil bringt einen eigenen Klang dazu (Ticken, Klicken der Augenlider, Pfeifen des Blasebalgs, Surren der Arme, Schritte). Der Blasebalg mit Pfeifen kann kleine Melodien spielen.
- **Offene Idee:** ob der fertige Automat danach in der Werkstatt hilft (z. B. als lebender Aufzug zwischen Regalen).

### Klein anfangen: Stufen in Kapitel 1 (Niklas' Idee, 2026-12-19)

Niklas: „Was wenn man am Anfang nur Holz und Eisen hat und kleine Sachen macht (Zahnräder, Bolzen, etc.) und man muss eine gewisse Anzahl anfertigen um die nächste Stufe freizuschalten“.

Kapitel 1 ist in **drei Stufen** geteilt. Jede Stufe hat ein **Auftragsbuch** mit Stückzahlen (Werte vorläufig, folgen im Balancing). Sind alle Stückzahlen abgeliefert, schaltet die nächste Stufe neue Rohstoffe, Maschinen und Rezepte frei, und es gibt ein Bauteil für die Uhr.

| Stufe | Neue Rohstoffe | Neue Maschinen | Auftragsbuch (vorläufig) | Belohnung für die Uhr |
| ---- | ---- | ---- | ---- | ---- |
| 1 Lehrling | Holz, Eisenerz | Säge, Ofen, Drehbank, Presse | 30 Bretter, 20 Bolzen, 10 Eisenzahnräder | **Uhrgehäuse** |
| 2 Geselle | Kohle | Schmelztiegel, Federwickler, Montage | 15 Stahl, 10 Stahlstifte, 2 Federn, 1 Zifferblatt | **Feder** und **Zifferblatt mit Zeigern** (die Zeiger lassen sich stellen) |
| 3 Meister | Kupfererz, Zinkerz | (Schmelztiegel kann jetzt Messing) | 20 Messing, 12 Messingzahnräder, 1 Uhrwerk | **Uhrwerk**: die Uhr tickt, das Herz schlägt |

- **Treibstoff von Anfang an:** In Stufe 1 heizt der Ofen mit Holz. Ab Stufe 2 gibt es Kohle, die viel länger brennt. Der Treibstoff-Wechsel ist die erste spürbare Verbesserung.
- **Was abgeliefert wird, ist weg.** Darum lohnt es sich, Ketten zu bauen, die dauerhaft laufen, statt einmal von Hand zu sammeln. Das Material für neue Maschinen (siehe *Bauen kostet Material*) kommt aus denselben Ketten ins Lager.
- **Kapitel 2 bis 4** bringen weitere Stufen mit eigenen Auftragsbüchern nach demselben Muster.

### Kapitel (je ein Teil des Automaten)
1. **Die Uhr (das Herz):** Gehäuse, Feder, Zifferblatt, Uhrwerk, freigeschaltet in drei Stufen (Lehrling, Geselle, Meister). Holz und Eisen zuerst, dann Kohle, dann Kupfer und Zink. Am Ende tickt die Uhr und kommt in die Brust des Montagegestells. **= MVP.**
2. **Der Kopf:** Porzellangesicht, Kristall-Linsen, Messingschädel mit Nockenwelle (bewegt Augenlider und Mund). Neu: Sand (Glas), Quarz (Kristall), Ton (Porzellan). Die Augen öffnen sich. Kisten in Kisten (Ebene 2).
3. **Rumpf und Arme:** Messingpanzer, Silberdraht als „Nerven“, Blasebalg mit Pfeifen (die Stimme), Kugelgelenke, Zahnstangen, Lederriemen, Samtpolster. Neu: Silbererz, Wolle, Fell (Leder). Der Automat atmet, pfeift und bewegt die Arme.
4. **Beine und Erwachen:** Kugelgelenke, Kettenglieder, Uhrmacheröl; zum Schluss bekommt das Herz einen **Glimmerstein-Kern** und eine **Hauptfeder**. Neu: Ölsaat, Glimmerstein. Der Automat steht auf.

### Rohstoffe (Quellen an der Werkbank, freigeschaltet nach Stufe)
| Rohstoff | Form | ab |
| ---- | ---- | ---- |
| Holz | Stamm mit Jahresringen (auch Treibstoff) | Kapitel 1, Stufe 1 |
| Eisenerz | blauer, kantiger Brocken | Kapitel 1, Stufe 1 |
| Kohle | schwarzer, facettierter Brocken (Treibstoff) | Kapitel 1, Stufe 2 |
| Kupfererz | orangebrauner Brocken | Kapitel 1, Stufe 3 |
| Zinkerz | hellgrauer Brocken | Kapitel 1, Stufe 3 |
| Sand | ockerfarbener Haufen | Kapitel 2 |
| Quarz | klarer, sechseckiger Kristall | Kapitel 2 |
| Ton | rotbraun-gedeckter Klumpen (kein Signalrot) | Kapitel 2 |
| Silbererz | hellgrau glänzender Brocken mit Adern | Kapitel 3 |
| Wolle | weißes Knäuel | Kapitel 3 |
| Fell | braunes, gerolltes Stück | Kapitel 3 |
| Ölsaat | kleiner Sack mit gelben Körnern (auch Treibstoff) | Kapitel 4 |
| Glimmerstein | selten, leuchtet schwach; teure Quelle, wenige Stück pro Minute | Kapitel 4 |

### Rezeptbaum (Materialien werden kombiniert)
- **Ofen** (+ Holz oder Kohle als Treibstoff): Eisenerz → Eisenbarren · Kupfererz → Kupfer · Zinkerz → Zink
- **Säge**: Holz → Brett
- **Drehbank**: Brett → Holzachse · Eisenbarren → **Bolzen** · Stahl → Stahlstift · Messing → Messingstift
- **Presse**: Eisenbarren → **Eisenzahnrad** · Stahl → Stahlblech · Messing → Messingzahnrad
- **Schmelztiegel** (+ Kohle): Eisenbarren + Kohle → **Stahl** (Stufe 2) · Kupfer + Zink → **Messing** (Stufe 3)
- **Federwickler**: Stahlblech → **Feder**
- **Montage** (2–3 Zutaten): Bretter + Bolzen → **Uhrgehäuse** · Brett + Stahlstift → **Zifferblatt mit Zeigern** · Messingzahnrad + Feder + Holzachse → **Uhrwerk**
- Kapitel 2: **Glasofen** (+ Kohle): Sand → Glas · **Kristallschleifer**: Quarz → Kristall; Kristall + Glas → **Kristall-Linse** · **Töpferscheibe**: Ton → Rohling · **Brennofen** (+ Kohle): Rohling + Glas → **Porzellangesicht** · **Feinmechanik-Bank**: Stahlstift + Messingzahnrad → **Nockenwelle**
- Kapitel 3: **Drahtzieherei**: Silber → **Silberdraht** · **Spinnrad**: Wolle → Garn · **Webstuhl**: Garn → **Samt** · **Gerberei**: Fell → **Leder** · **Feinmechanik-Bank**: Stahl + Messingstift → **Kugelgelenk** · Stahlblech + Stahlstift → **Zahnstange** · **Presse**: Messing → **Messingpanzer** · **Montage**: Leder + Brett + Messingstift → **Blasebalg mit Pfeifen**
- Kapitel 4: **Ölpresse**: Ölsaat → **Uhrmacheröl** (schmiert Gelenke; zweiter Treibstoff neben Kohle) · **Presse**: Stahl → **Kettenglied** · **Feinmechanik-Bank**: Feder + Feder + Stahlblech → **Hauptfeder** · Glimmerstein + Kristall + Silberdraht → **Glimmerstein-Kern**

Kein Uhr- oder Automatenteil entsteht aus nur einem Material: Das Uhrgehäuse braucht Holz und Eisen, das Zifferblatt Holz und Stahl, das Uhrwerk Messing, Stahl und Holz. Genau diese Unterketten wandern in Kisten („Messing-Kiste“, „Feder-Kiste“) und werden später in größeren Kisten verschachtelt („Uhrwerk-Kiste“ enthält Zahnrad-Kiste und Feder-Kiste). Die Uhrwerk-Kiste aus Kapitel 1 wird später wieder gebraucht, z. B. für die Gelenke: einmal bauen, für immer nutzen.

### Zuordnung der Automaten-Teile zu den Plätzen
**Herz** = Uhr aus Kapitel 1, im Finale + Glimmerstein-Kern + Hauptfeder · **Kopf** = Porzellangesicht + Kristall-Linsen + Nockenwelle · **Rumpf** = Messingpanzer + Silberdraht + Blasebalg mit Pfeifen · **Arme** = Kugelgelenke + Zahnstangen + Lederriemen (Leder) + Samtpolster (Samt) · **Beine** = Kugelgelenke + Kettenglieder + Uhrmacheröl.

---

## Bauen kostet Material (Niklas' Idee, 2026-12-19)

Am Anfang baut man kleine Fabriken, um die Grundrohstoffe zu bekommen, mit denen man weitere Sachen baut.

- **Startausstattung (gratis):** ein paar Bänder, ein Ofen, eine Säge in der Bauteil-Schublade.
- **Maschinen, Aufzug, Rutsche und Regale kosten Material** aus dem Lager, das die eigenen Ketten füllen (z. B. Ofen = Ziegel + Eisenbarren, Säge = Bretter + Stahl, Aufzug = Holz + Messing; Werte folgen im Balancing).
- **Bänder kosten wenig Holz** (Niklas: „Sie sollen holz kosten aber nicht viel das man nur am Anfang nicht ausprobieren kann“). Nur in den ersten Minuten ist Holz knapp; sobald die erste Holzkette läuft, spielt der Preis kaum noch eine Rolle.
- **Eine Kisten-Kopie kostet, was in ihr verbaut ist.** Kleine, gute Kisten sind billiger zu kopieren (Säule *Effizienz, die man sieht*).
- **Abreißen gibt alles zurück, Rückgängig ist kostenlos** (Säule *Fehler sind sichtbar, nie bestrafend*).
- **Lager:** eine der Schrank-Schubladen zeigt die Bestände.
- **Rohstoff-Quellen kosten auch Material** (Niklas: „Bezahlen kann man ja mit material für die Sachen die man baut und Updates mit mark“). Von jedem Grundrohstoff steht am Start eine Quelle gratis. Jede weitere Quelle kostet Material **und Marken** (Niklas, 2026-12-19: „Rohstoff-quellen sollte auch marken kosten“) und wird pro Rohstoff teurer (steigende Kosten), damit man nicht überall Quellen hinstellt und das Material sich nicht hochschaukelt.
- **Grundregel Währung:** Alles, was man baut (Bänder, Maschinen, Quellen, Regale, Kisten-Kopien), kostet Material. Verbesserungen kosten Marken aus Aufträgen. Ausnahme: Quellen kosten beides, damit mehr Quellen und Verbesserungen um dieselben Marken konkurrieren.

---

## Regale: mehrere Ebenen (Niklas' Idee, 2026-12-19)

Die Werkbank wird nicht breiter, sondern höher (Säule *Klein bleibt klein*).

- **Regal:** Ein Bauteil, das man auf die Matte stellt. Es belegt unten wenige Felder und hat oben ein eigenes kleines Raster, auf dem man weiterbaut. Regale lassen sich übereinander stapeln.
- **Vertikales Fördern ist fester Teil der Mechanik** (Niklas: „Vertikal sollte man dann auch etwas fördern können“):
  - *Aufzug* bringt Teile eine Ebene nach oben (langsamer als ein Band, braucht ein Feld unten und oben).
  - *Rutsche* lässt Teile eine Ebene nach unten fallen (schnell, nur abwärts).
  - Ob es später ein Senkrechtband für mehrere Ebenen gibt, ist offen.
- **Kamera:** Baut man unten, werden die Ebenen darüber halb durchsichtig.
- **Abgrenzung zu Kisten:** Kisten packen eine fertige Kette zu einer neuen Maschine zusammen; Regale geben mehr Platz zum Bauen.
- **Zeitpunkt:** schon im ersten Spiel (Kapitel 1, MVP), Niklas' Entscheidung am 2026-12-19. Regale werden im Lauf von Kapitel 1 freigeschaltet, damit die ersten Aufträge auf einer Ebene bleiben.

---

## Player Experience Analysis (MDA Framework)

### Target Aesthetics (What the player FEELS)

| Aesthetic | Priority | How We Deliver It |
| ---- | ---- | ---- |
| **Sensation** (sensory pleasure) | 3 | Werkstatt-Look mit Holz, Messing und warmem Licht, Kisten-„Plopp“, laufende Bänder und vor allem der Automat, der mit jedem Teil ticken, blinzeln, pfeifen und sich bewegen lernt |
| **Fantasy** (make-believe, role-playing) | 5 | Uhrmacher an der eigenen Werkbank, der einen Automaten zum Leben erweckt |
| **Narrative** (drama, story arc) | N/A | Leichter Rahmen: vier Kapitel, je ein Teil des Automaten (Uhr als Herz, Kopf, Rumpf und Arme, Beine und Erwachen) |
| **Challenge** (obstacle course, mastery) | 1 | Kisten effizienter machen: mehr Durchsatz auf weniger Feldern |
| **Fellowship** (social connection) | 7 | Später evtl. Baupläne als Datei teilen |
| **Discovery** (exploration, secrets) | 5 | Neue Rezepte und Rohstoffe, gesperrte nächste Rezepte sichtbar |
| **Expression** (self-expression, creativity) | 2 | Eigene Lösungen und Kisten-Bibliothek |
| **Submission** (relaxation, comfort zone) | 4 | Kein Druck, keine Strafen, Fehler stauen sich nur sichtbar |

### Key Dynamics (Emergent player behaviors)
- Spielende bauen eine fertige Kiste neu um, nur um „3/min“ auf weniger Feldern zu schaffen.
- Spielende bauen sich eine eigene Bibliothek wiederverwendbarer Kisten auf und kombinieren sie.
- Spielende lesen Staus als Hinweis und finden den Engpass selbst.
- Spielende planen voraus, welche Kiste sie als Baustein für das nächste Rezept brauchen.

### Core Mechanics (Systems we build)
1. Rasterbau in der Kiste: Maschinen und Förderbänder auf festem kleinem Raster (z. B. 8×8).
2. Kiste als Baustein: Eine fertige Kiste wird an der Werkbank ein Block mit Ein- und Ausgängen.
3. Vorlagen und Exemplare: Jede Kiste ist eine Vorlage; Verbesserungen gelten für alle Exemplare.
4. Produktionssimulation mit sichtbarem Stau und Treibstoff als Zutat (ohne Verlust, ohne Strafe).
5. Fortschritt über Uhr und Automat: Bauteil-Plätze statt Aufträge; jedes eingesetzte Teil macht ihn sichtbar und hörbar lebendiger.
6. Materialien kombinieren: Legierungen (Messing, Stahl) und Endteile aus 2–3 verschiedenen Materialien.

---

## Player Motivation Profile

### Primary Psychological Needs Served

| Need | How This Game Satisfies It | Strength |
| ---- | ---- | ---- |
| **Autonomy** (freedom, meaningful choice) | Freie Wahl, wie man eine Kiste baut und welche Kisten man kombiniert | Core |
| **Competence** (mastery, skill growth) | Sichtbar bessere Kisten (Durchsatz, Felder), wachsende Kisten-Bibliothek | Core |
| **Relatedness** (connection, belonging) | Bewusst schwach; später evtl. Baupläne teilen | Minimal |

### Player Type Appeal (Bartle Taxonomy)

- [x] **Achievers** (goal completion, collection, progression) — How: Bauteil-Plätze füllen, den Automaten vollenden, Rezepte freischalten, Kisten optimieren
- [x] **Explorers** (discovery, understanding systems, finding secrets) — How: Systeme verstehen, neue Rezepte und Kombinationen entdecken
- [ ] **Socializers** (relationships, cooperation, community) — How: kaum; später Datei-Sharing
- [ ] **Killers/Competitors** (domination, PvP, leaderboards) — How: nicht bedient

Quantic Foundry: primär *Creators* (Design, Bauen) und *Achievers* (Vervollständigung, Optimierung).

### Flow State Design

- **Onboarding curve**: Erste 10 Minuten: eine Maschine, ein Band, erstes Teil läuft. Dann erste Kiste anlegen, hineinsteigen, bauen, zurück zur Werkbank.
- **Difficulty scaling**: Rezepte mit mehr Zutaten und Treibstoff, Kisten als Zutaten für andere Kisten, später Verschachtelung.
- **Feedback clarity**: Etikett auf der Kiste mit gestempelten Werten („3/min ✓“, „~“ für zu langsam), belegte Felder.
- **Recovery from failure**: Fehler stauen sich sichtbar und lösen sich nach Korrektur auf; Umbauen und Rückgängig sind kostenlos.

---

## Core Loop

### Moment-to-Moment (30 seconds)
Maschine setzen, Förderband ziehen, zusehen, wie das erste Teil durchläuft. Sichtbare Bewegung, leises Klicken und Zähler zeigen sofort, dass es läuft.

### Short-Term (5-15 minutes)
Eine Kiste fertig bauen, Engpässe finden, umbauen, bis sie rund läuft, zurück zur Werkbank. „Noch eine Kiste“: Das neue Produkt schaltet das nächste frei.

### Session-Level (30-120 minutes)
2–4 Kisten bauen oder verbessern, eine neue Produktstufe erreichen. Natürlicher Stopp: eine Kiste ist fertig. Haken: das nächste Rezept ist schon sichtbar, aber gesperrt.

### Long-Term Progression
Kapitel für Kapitel ein neues Teil des Automaten: neue Rohstoffe, Maschinen, größere Kisteninnenräume und tiefere Verschachtelung. Der Automat steht die ganze Zeit sichtbar neben der Werkbank und wächst mit. Ziel: er steht auf (Kapitel 4).

### Retention Hooks
- **Curiosity**: Gesperrte, aber sichtbare Rezepte; was kann der Automat, wenn das nächste Teil sitzt?
- **Investment**: Die eigene Kisten-Bibliothek
- **Social**: kaum (später Baupläne teilen)
- **Mastery**: Bessere Kisten: mehr Durchsatz auf weniger Feldern

---

## Game Pillars

### Pillar 1: Klein bleibt klein
Alles, was zählt, passt auf einen Bildschirm.

*Design test*: Zwischen „mehr Fläche“ und „eine weitere Kisten-Ebene“ wählen wir die Kisten-Ebene.

### Pillar 2: Einmal bauen, für immer nutzen
Was gelöst ist, wird zum Baustein. Jede Kiste ist eine Vorlage; verbessert man sie, werden alle Exemplare mit verbessert. Verbessern ist freiwillig.

*Design test*: Zwischen „Kette neu bauen“ und „fertige Kiste kopieren“ wählen wir das Kopieren.

### Pillar 3: Fehler sind sichtbar, nie bestrafend
Gemütliches Tüfteln: kein Druck, nichts geht verloren oder kaputt. Umbauen und Rückgängig kosten nichts.

*Design test*: Ein Band blockiert. Gehen Ressourcen verloren, oder stauen sie sich sichtbar und lösen sich nach der Korrektur auf? Sie stauen sich.

### Pillar 4: Effizienz, die man sieht
Die Herausforderung ist die bessere Kiste, gemessen an genau zwei Kennzahlen: Durchsatz und belegte Felder auf einem festen, kleinen Raster.

*Design test*: Zwischen einer detaillierten Statistik-Tabelle und „3/min ✓“ wählen wir die einfache Anzeige.

### Anti-Pillars (What This Game Is NOT)

- **NOT lange Laufwege oder große Karten**: bricht *Klein bleibt klein*.
- **NOT Kämpfe, Gegner oder Ausfälle als Strafe**: bricht *Fehler sind sichtbar, nie bestrafend*.
- **NOT Verschleiß oder Wartung**: macht *Effizienz, die man sieht* zu kleinteilig. (Treibstoff ist dagegen erlaubt, als normale Zutat: Fehlt er, pausiert die Maschine sichtbar und läuft danach weiter.)
- **NOT erneutes Nachbauen gelöster Ketten**: bricht *Einmal bauen, für immer nutzen*.

---

## Visual Identity Anchor

**Richtung: Die alte Werkstatt (3D, Kamera schräg von oben)**

*Geändert am 2026-12-19:* „Pappe & Stempel“ fand Niklas zu kindlich, die „Technische Blaupause“ gefiel ihm auch nicht. Gewählt: 3D mit Blick schräg von oben auf eine alte, abgenutzte Holzwerkbank, in der Stimmung gemütlicher Werkstattspiele, aber mit eigenem Look. Vorlage ist Niklas' Referenzfoto: helles, verkratztes Holz, Schublade vorne, grauer Schubladenschrank rechts, Werkzeugleiste hinten, Holzboden, Fenster. Modell: `assets/models/werkbank/SM_Werkbank.glb`.

**Visuelle Regel:** Alles sieht aus wie echtes, benutztes Werkzeug auf einer echten Werkbank: Holz, Messing, Eisen, Filz, warmes Licht.

**Unterstützende Prinzipien:**
1. *Die grüne Arbeitsmatte ist das Spielfeld.* Sie trägt das 11 × 7-Raster (12 cm pro Feld), alles Gebaute steht darauf. *Test:* Steht etwas außerhalb der Matte? Dann ist es Deko oder Menü, kein Bauteil.
2. *Die Schubladen sind die Menüs* (Niklas' Idee, Verteilung am 2026-12-19 bestätigt). Kein schwebendes Menü über der Werkbank: Eine Schublade gleitet auf, die Kamera schwenkt kurz darauf, der Inhalt erscheint davor.
   - Große Schublade vorne: **Bauteile** (Bänder, Maschinen, Verteiler; in die Schnellleiste ziehen).
   - Schrank rechts, von oben nach unten: **Verbesserungen** (Marken ausgeben), **Deine Kisten**, **Lager** (Bestände), **Bauplan des Automaten** (die Holzschublade: nächstes Ziel, fehlende Teile), **Einstellungen und Speichern**.
3. *Stehendes ist sichtbar, nie bestrafend:* Eine Maschine ohne Arbeit steht still und dunkel, eine laufende dampft, glüht oder dreht sich. *Test:* Wie zeigen wir, dass eine Maschine nicht läuft? Sie bewegt sich nicht, kein Warnsignal.

**Farbphilosophie:** Die Grundwelt ist warm und gedämpft (helles Eichenholz, graues Metall, grüner Filz). Kräftige Farbe tragen nur Rohstoffe, Glut und Status. Jede Ressource hat eine eigene Farbe **und** Form, damit sie auch ohne Farbsehen unterscheidbar ist. Status: grünes „✓“, gelbes „~“. Kein Rot. Abnutzung und Kratzer kommen über Texturen.

---

## Inspiration and References

| Reference | What We Take From It | What We Do Differently | Why It Matters |
| ---- | ---- | ---- | ---- |
| Factorio | Produktionsketten, Bänder, Optimierungslust | Alles klein, keine Karte, keine Gegner, gelöste Ketten werden Bausteine | Zeigt, dass Automatisierung als Kernschleife trägt |
| Satisfactory | Freude am Wachsen der Fabrik | Kein Laufen, kein 3D, alles auf einem Bildschirm | Zeigt den Reiz des Aufbaus, und was Niklas zu groß ist |
| Alchemy Factory | Lange Fabrikstrecken mit kompaktem Charakter | Noch kompakter durch Verpacken; eigener Look | Niklas' Lieblingsmoment im Genre |
| Sandustry | Gemütlicher Fabrik-Ton | Rasterbau in Kisten statt Welt | Zeigt, dass Fabrik und Gemütlichkeit zusammenpassen |
| Opus Magnum | Effizienz auf kleiner Fläche, einfache Kennzahlen | Offenes Aufbauspiel statt einzelner Rätsel | Zeigt, dass Optimierung ohne Druck Spaß macht |

**Non-game inspirations**: Basteln mit Pappkartons am Küchentisch, Stempel und Etiketten, Werkbänke von Tüftlern, Uhrmacherwerkstätten, echte Uhrwerke (Federwerk, Unruh, Zahnräder), historische Schreib- und Musik-Automaten des 18. Jahrhunderts.

---

## Target Player Profile

| Attribute | Detail |
| ---- | ---- |
| **Age range** | 16–45 |
| **Gaming experience** | Mid-core |
| **Time availability** | 30–90 Minuten abends, länger am Wochenende |
| **Platform preference** | PC |
| **Current games they play** | Factorio, Satisfactory, Alchemy Factory, Sandustry |
| **What they're looking for** | Fabrik-Spaß ohne lange Wege, ohne wiederholtes Nachbauen, ohne Druck |
| **What would turn them away** | Kämpfe, Zeitdruck, riesige Karten, Detail-Statistiken |

---

## Technical Considerations

| Consideration | Assessment |
| ---- | ---- |
| **Recommended Engine** | Unreal Engine 5.9, C++ (Blueprints zum Feinjustieren), gewählt am 2026-12-19 mit `/setup-engine`. Kriterien laut Technical Director: fester Simulationstick getrennt vom Rendering, headless testbare Logik, gutes UI-System, Windows/Steam-Export, Lernmaterial für 2D-Raster-Spiele |
| **Key Technical Challenges** | Band- und Stau-Simulation (deterministisch, ohne Verlust); Vorlagen/Exemplare inkl. Änderungen bei laufendem Betrieb; Verschachtelung und Zyklenverbot; Undo als Befehlssystem; versioniertes Speicherformat |
| **Art Style** | 3D, Kamera schräg von oben auf eine alte Holzwerkbank („Die alte Werkstatt“) |
| **Art Pipeline Complexity** | Medium (einfache 3D-Modelle aus Sculta, dazu Holz-, Metall- und Filztexturen in Unreal) |
| **Audio Needs** | Moderate: jedes eingesetzte Teil bringt einen Klang (Ticken der Uhr, Klicken der Augen, Pfeifen des Blasebalgs, Surren, Schritte); dazu sanftes Klicken und Plopp |
| **Networking** | None |
| **Content Volume** | MVP (Kapitel 1): 5 Rohstoffe, ~7 Maschinen, Regale mit Aufzug und Rutsche, ~16 Rezepte, 1 Uhr mit 4 Bauteil-Plätzen. Volle Vision: 4 Kapitel, 13 Rohstoffe, ~18 Maschinen, ~40 Rezepte, Automat mit 5 Plätzen |
| **Procedural Systems** | Keine |

---

## Risks and Open Questions

### Design Risks
- Verschachtelte Kisten könnten unübersichtlich werden.
- Ohne Bedrohung oder Knappheit muss der Antrieb aus Uhr und Automat kommen: Trägt das schrittweise Erwachen als Belohnung?
- Der Rezeptbaum darf nicht zu kleinteilig werden (Säule *Effizienz, die man sieht*): höchstens 3 Zutaten pro Rezept, Zwischenteile mit klarer Stempelform.
- Wenn eine gelöste Kiste für immer reicht, fehlt eventuell der Anreiz zum Verbessern.

### Technical Risks
- TD-FEASIBILITY: **CONCERNS** (machbar, kein Risiko macht das Konzept ungültig).
- Band-/Stau-Simulation ist das klassische Solo-Risiko: fester Tick, diskrete Band-Plätze, feste Update-Reihenfolge, Unit-Tests („Band voll ⇒ kein Teil geht verloren“).
- Vorlagen-Änderungen bei laufenden Exemplaren: Teile in Puffer leeren, getrennte Anschlüsse sichtbar markieren.
- Datenmodell rekursiv ab Tag 1 mit Zyklenverbot, auch wenn das MVP nur eine Ebene nutzt; Kisten-Schnittstelle (Ports mit Puffern) so bauen, dass später eine Ratenberechnung dahinter passt.
- Undo von Anfang an als Befehlssystem; Spielstand mit Versionsnummer.
- Steam-Build und Cloud-Saves früh einmal testen.

### Market Risks
- Das Fabrik-Genre hat bekannte, große Vertreter (nicht recherchiert).
- Ziel ist Hobby; Marktgröße nicht recherchiert.

### Scope Risks
- PR-SCOPE: **OPTIMISTIC**. Der Producer schätzt das MVP auf 6–10 Monate Teilzeit (inkl. Engine-Einarbeitung), gesamt 12–20 Monate für die mittlere Stufe und 2,5–4 Jahre für die volle Vision. Niklas hat entschieden, die eigenen Schätzungen unten zu behalten; diese Abweichung ist das größte Zeitrisiko.
- Ohne Frist ist Motivation das Hauptrisiko, vor allem beim Übergang vom MVP zur mittleren Stufe (Inhalte, Tutorial, Steam).
- Erstes Spiel: Engine-Einarbeitung ist nicht eingerechnet.
- 2026-12-19: Unreal Engine 5 (steile Lernkurve), 3D statt 2D und Regal-Ebenen im MVP vergrößern das MVP gegenüber der ursprünglichen Schätzung deutlich. Niklas hat das so entschieden; die MVP-Dauer ist damit eher am oberen Ende oder darüber.

### Open Questions
- Fühlt sich das Verpacken einer Kiste wie eine Belohnung an? → Prototyp.
- Wie groß ist das Raster genau (8×8)? Passt eine Messing-Kette (Ofen ×2, Schmelztiegel) hinein? → Prototyp.
- Reicht das Ticken der fertigen Uhr als Belohnung für Kapitel 1, oder braucht jede Stufe schon einen eigenen Klang? → Klang-Test im Prototyp.
- Welche Engine? → `/setup-engine`.
- Mittlere Stufe endet mit Kapitel 2 (der Kopf: der Automat öffnet die Augen) als eigenem, fertigem Abschluss.

---

## MVP Definition

**Core hypothesis**: Kisten bauen, verpacken und als Bausteine wiederverwenden, um eine Uhr Stück für Stück zum Ticken zu bringen, macht in Sitzungen von 30+ Minuten Spaß.

**Required for MVP**:
1. Werkbank als Hub mit der offenen Uhr in der Mitte und dem leeren Montagegestell daneben; Kiste anlegen, betreten, verlassen
2. Festes 8×8-Raster mit ~7 Maschinen (Ofen, Schmelztiegel, Säge, Drehbank, Presse, Federwickler, Montage) und Förderbändern
3. 5 Rohstoffe in drei Stufen (Holz und Eisenerz, dann Kohle, dann Kupfer- und Zinkerz), Stahl und Messing als Legierungen, ~16 Rezepte; Auftragsbuch mit Stückzahlen je Stufe
4. Kiste als Block mit Ein- und Ausgängen; Vorlagen mit Exemplaren
5. Anzeige von Durchsatz und belegten Feldern
6. Uhr mit 4 Bauteil-Plätzen (Gehäuse, Feder, Zifferblatt, Uhrwerk); sitzt das Uhrwerk, tickt die Uhr und wandert als Herz ins Montagegestell
7. Eine Verschachtelungsebene; Speichern und Laden
8. Regale mit einer zweiten Bauebene auf der Werkbank, Aufzug nach oben und Rutsche nach unten
9. Bauen kostet Material aus dem Lager (Bänder wenig Holz, Maschinen und Kisten-Kopien mehr); Abreißen erstattet alles

**Explicitly NOT in MVP** (defer to later):
- Mehr als eine Verschachtelungsebene
- Sound, Tutorial, Steam-Build
- Baupläne teilen
- Größere, freischaltbare Kisteninnenräume

### Scope Tiers (if budget/time shrinks)

| Tier | Content | Features | Timeline |
| ---- | ---- | ---- | ---- |
| **MVP** (Kapitel 1: Die Uhr) | 5 Rohstoffe, ~7 Maschinen, ~16 Rezepte, 1 Uhr | Kernschleife, eine Verschachtelungsebene, Vorlagen, Speichern | 3–5 Monate Teilzeit |
| **Mittlere Stufe** (Fallback bei Zeitmangel; Kapitel 2: Der Kopf) | 8 Rohstoffe, ~24 Rezepte, Uhr + Kopf | 2 Verschachtelungsebenen, größere Kisten freischaltbar, Sound, Tutorial, Steam-Build | +6–9 Monate |
| **Full Vision** (Kapitel 3 und 4: Rumpf, Arme, Beine, Erwachen) | 13 Rohstoffe, ~40 Rezepte, der Automat steht auf | Unbegrenzte Verschachtelung, Baupläne teilen (Datei), Feinschliff | 1,5–2,5 Jahre gesamt, solo |

---

## Next Steps

- [ ] Engine wählen (`/setup-engine`)
- [ ] **Kern-Idee als Prototyp** (`/prototype`), bevor GDDs entstehen
- [ ] Art Bible (`/art-bible`)
- [ ] Konzept prüfen (`/design-review design/gdd/game-concept.md`)
- [ ] Wenn der Prototyp überzeugt: Systeme zerlegen (`/map-systems`)
- [ ] Jedes System designen (`/design-system [system-name]`), danach `/design-review`
- [ ] Architektur (`/create-architecture`, `/architecture-decision`, `/architecture-review`)
- [ ] Vertical Slice in Pre-Production (`/vertical-slice`) und Playtest (`/playtest-report`)
- [ ] Stage-Gate (`/gate-check`)
