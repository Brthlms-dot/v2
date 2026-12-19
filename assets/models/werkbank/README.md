# SM_Werkbank

Workbench for Kistenwerk, the hub of the game. Modeled with Sculta from `SM_Werkbank.sculta` (source of truth: edit it, then re-export).

- Size: 1.70 m x 1.10 m top, 0.90 m high (glTF, metres). The green work mat holds the 11 x 7 grid, 0.12 m per cell, centred on the top (slightly to the back).
- Parts (separate meshes, own materials): planks, work_mat, grid_lines, corners, legs, apron, shelf, drawer, pull, backboard, pegs, vise, screw.
- Unreal: drag `SM_Werkbank.glb` into the Content Browser (glTF import). Unreal uses centimetres, the glTF importer converts metres.
- Re-export: `npx -y sculta-3d eval --strict --scene --out SM_Werkbank.glb SM_Werkbank.sculta`
