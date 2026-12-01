/* ============================================================
   MEN'S BASKETBALL PROJECTED LINEUP  (this is the file you edit)
   Easiest: open the site > Men's Basketball > Lineup > "Edit lineup",
   then "Save to file" and replace this file.
   By hand: each row is ["SPOT", ["starter", "backup", ...]].
   Names must match the roster exactly.
   ============================================================ */
window.LINEUP = window.LINEUP || {};
window.LINEUP.mbb = {
  "label": "2026-27 depth chart",
  "updated": "2026-12-01",
  "rev": 10,
  "basedOn": "The Vol Index depth chart (unofficial), now that the season is under way. Jalen Washington is cleared to play. Brown has started all 8 games; Hill, Harris and Rubin have 7 starts each and Lundblade 6. Ames (22.2 mpg, 12.1 ppg) and Haralson (20.3 mpg) lead the bench",
  "chart": {
    "Starting five": [
      ["PG", ["Terrence Hill Jr.","Troy Henderson"]],
      ["SG", ["Tyler Lundblade","Dai Dai Ames"]],
      ["SF", ["Juke Harris","Jalen Haralson"]],
      ["PF", ["DeWayne Brown II","Braedan Lue"]],
      ["C", ["Miles Rubin","Jalen Washington","Christian Fermin"]]
    ],
    "Rotation": [
      ["6th man", ["Dai Dai Ames"]],
      ["Next off the bench", ["Jalen Haralson","Braedan Lue","Troy Henderson","Christian Fermin","Jalen Washington"]],
      ["Developing", ["Manny Green","Marquis Clark","Chris Washington Jr.","Ralph Scott"]],
      ["Ruled ineligible (appeal pending)", []]
    ]
  }
};
