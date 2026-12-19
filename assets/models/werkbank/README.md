# SM_Werkbank

Workbench for Kistenwerk, the hub of the game. Modeled with Sculta from `SM_Werkbank.sculta` (source of truth: edit it, then re-export).

- Version 2 (2026-12-19), after Niklas' reference photo: old worn bench with a solid light top, wide front drawer with two dark knobs, grey metal drawer cabinet on the right (one wooden drawer), trestle leg on the left, tool ledge at the back. The green work mat stayed.
- Size: 1.80 m x 1.05 m top, 0.92 m high (glTF, metres). The work mat holds the 11 x 7 grid, 0.12 m per cell, centred left-right, 5 cm to the front.
- Parts (separate meshes, own materials): top, work_mat, grid_lines, corners, ledge, handles, heads, drawer_case, drawer, knobs, cabinet, cab_foot, fronts, wood_front, pulls, posts, foot, stretcher.
- The worn, scratched look comes from textures in Unreal (not modelled yet); the model only carries flat colours.
- Unreal: drag `SM_Werkbank.glb` into the Content Browser (glTF import). Unreal uses centimetres, the glTF importer converts metres.
- Re-export: `npx -y sculta-3d eval --strict --scene --out SM_Werkbank.glb SM_Werkbank.sculta`
