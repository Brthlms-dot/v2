// PROTOTYPE - NOT FOR PRODUCTION
// Question: Fühlt es sich wie eine Belohnung an, eine laufende Kette in eine Kiste zu packen und sie an der Werkbank als Baustein wiederzuverwenden?
// Date: 2026-12-18
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // Belts
  belt_speed: { value: 2.0, min: 0.5, max: 5, step: 0.1 },        // cells per second an item rides
  item_spacing: { value: 0.5, min: 0.25, max: 1, step: 0.05 },    // gap between items on a belt, in cells

  // Sources on the workbench
  source_interval: { value: 1.0, min: 0.2, max: 4, step: 0.1 },   // seconds between items a source puts out

  // Machine craft times (seconds per craft). Ratios: 2 Öfen feed 1 Presse.
  ofen_time: { value: 2.0, min: 0.5, max: 6, step: 0.1 },         // 1 Erz + fuel -> 1 Barren
  saege_time: { value: 1.5, min: 0.5, max: 6, step: 0.1 },        // 1 Holz -> 1 Brett
  presse_time: { value: 2.0, min: 0.5, max: 6, step: 0.1 },       // 2 Barren -> 1 Zahnrad
  drehbank_time: { value: 1.5, min: 0.5, max: 6, step: 0.1 },     // 1 Brett -> 1 Stab
  montage_time: { value: 3.0, min: 0.5, max: 8, step: 0.1 },      // 1 Zahnrad + 1 Stab -> 1 Kreisel
  fuel_burns: { value: 2, min: 1, max: 6, step: 1 },              // smelts per piece of Kohle
  machine_out_cap: { value: 3, min: 1, max: 8, step: 1 },         // finished parts a machine holds before it is blocked
  ofen_hold_no_fuel: { value: 8, min: 2, max: 16, step: 1 },      // Erz an Ofen takes in while it waits for Kohle (avoids a mixed-belt deadlock)

  // Boxes
  box_inbox: { value: 4, min: 1, max: 12, step: 1 },              // items of each kind a box takes in at its door
  box_outbox: { value: 6, min: 1, max: 12, step: 1 },             // finished parts waiting at a box's exit
  rate_window: { value: 20, min: 5, max: 60, step: 1 },           // seconds the label's "/min" averages over
  ok_recent: { value: 6, min: 2, max: 20, step: 1 },              // seconds since last output for the label's ✓

  // Verbesserungen (upgrades bought with Marken from finished orders)
  marks_per_order: { value: 2, min: 0, max: 6, step: 1 },        // Marken for each finished order
  up_levels: { value: 3, min: 1, max: 5, step: 1 },              // levels per upgrade
  up_cost_base: { value: 1, min: 1, max: 5, step: 1 },           // Marken for level 1; each level costs this much more
  up_belt: { value: 0.25, min: 0.05, max: 1, step: 0.05 },       // belt speed +25% per level
  up_source: { value: 0.3, min: 0.05, max: 1, step: 0.05 },      // source output +30% per level
  up_fuel: { value: 1, min: 1, max: 4, step: 1 },                // extra smelts per Kohle per level

  // Orders (pieces to deliver to the basket). The ramp: first smelting, then boxes, then the top.
  order1: { value: 5, min: 1, max: 40, step: 1 },   // Barren
  order2: { value: 4, min: 1, max: 40, step: 1 },   // Zahnräder (first box)
  order3: { value: 8, min: 1, max: 40, step: 1 },   // Bretter
  order4: { value: 6, min: 1, max: 40, step: 1 },   // Stäbe
  order5: { value: 16, min: 1, max: 60, step: 1 },  // Zahnräder (copies pay off)
  order6: { value: 4, min: 1, max: 40, step: 1 },   // Kreisel
  order7: { value: 20, min: 1, max: 60, step: 1 },  // Stäbe
  order8: { value: 12, min: 1, max: 60, step: 1 },  // Kreisel (the end of the slice)
};
