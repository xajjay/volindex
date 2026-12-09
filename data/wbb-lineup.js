/* ============================================================
   WOMEN'S BASKETBALL PROJECTED LINEUP  (this is the file you edit)
   Easiest: open the site > Women's Basketball > Lineup > "Edit lineup",
   then "Save to file" and replace this file.
   By hand: each row is ["SPOT", ["starter", "backup", ...]].
   Names must match the roster exactly.
   ============================================================ */
window.LINEUP = window.LINEUP || {};
window.LINEUP.wbb = {
  "label": "2026-27 depth chart",
  "updated": "2026-12-01",
  "rev": 6,
  "basedOn": "The Vol Index depth chart (unofficial), now that the season is under way; backups follow real minutes through 12 games. Smikle (20.8 mpg, 21.8 ppg) has started all 12; Eads (20.7 mpg) and Theuerkauf (18.3) lead the bench, and Moore (16.5 mpg, 7 starts) is the first big off the bench",
  "chart": {
    "Starting five": [
      ["PG", ["Kennedy Fauntleroy","Jada Eads","Shaelyn Steele"]],
      ["SG", ["Naomi White","Rylie Theuerkauf","Nya Robertson"]],
      ["G/F", ["Kaylene Smikle","Harissoum Coulibaly"]],
      ["F", ["Gabby Minus","Riley Makalusky","Harper Peterson"]],
      ["F/C", ["Fatmata Janneh","Aaliyah Moore","Zhen Craft"]]
    ],
    "Rotation": [
      ["First off the bench", ["Jada Eads","Rylie Theuerkauf","Aaliyah Moore"]],
      ["Rest of rotation", ["Harissoum Coulibaly","Riley Makalusky","Zhen Craft","Nya Robertson"]],
      ["Developing", ["Harper Peterson","Irene Oboavwoduo","Shaelyn Steele"]],
      ["Has not played", ["Avery Mills"]]
    ]
  }
};
