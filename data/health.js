/* Written by tools/health_check.py. Do not edit by hand. */
window.SITE_HEALTH = {
 "checked": "2026-12-19",
 "counts": {
  "baseball": 57,
  "football": 12,
  "mbb": 34,
  "soccer": 20,
  "softball": 49,
  "volleyball": 33,
  "wbb": 33
 },
 "findings": [
  {
   "area": "football",
   "level": "note",
   "msg": "Update step skipped: PEAR ratings: HTTP Error 403: Forbidden"
  },
  {
   "area": "manual",
   "level": "warn",
   "msg": "On3 / recruiting rankings last edited 31 days ago (check every 30). Update from the latest On3 Top 300 and class rankings."
  },
  {
   "area": "manual",
   "level": "warn",
   "msg": "KenPom / Torvik / EvanMiya ratings last edited 31 days ago (check every 14). Refresh the basketball ratings."
  },
  {
   "area": "manual",
   "level": "warn",
   "msg": "Football depth chart last edited 30 days ago (check every 14). Re-check the depth chart after the latest game/injury news."
  },
  {
   "area": "manual",
   "level": "warn",
   "msg": "Volleyball lineup last edited 68 days ago (check every 21). Re-check the projected lineup."
  }
 ],
 "manual": [
  {
   "active": true,
   "ageDays": 31,
   "edited": "2026-11-18",
   "file": "data/recruiting.js",
   "label": "On3 / recruiting rankings",
   "maxDays": 30
  },
  {
   "active": true,
   "ageDays": 31,
   "edited": "2026-11-18",
   "file": "data/bb-ratings-manual.js",
   "label": "KenPom / Torvik / EvanMiya ratings",
   "maxDays": 14
  },
  {
   "active": true,
   "ageDays": 30,
   "edited": "2026-11-19",
   "file": "data/football-depth.js",
   "label": "Football depth chart",
   "maxDays": 14
  },
  {
   "active": true,
   "ageDays": 10,
   "edited": "2026-12-09",
   "file": "data/mbb-lineup.js",
   "label": "Men's basketball lineup",
   "maxDays": 21
  },
  {
   "active": true,
   "ageDays": 10,
   "edited": "2026-12-09",
   "file": "data/wbb-lineup.js",
   "label": "Women's basketball lineup",
   "maxDays": 21
  },
  {
   "active": true,
   "ageDays": 68,
   "edited": "2026-10-12",
   "file": "data/volleyball-lineup.js",
   "label": "Volleyball lineup",
   "maxDays": 21
  },
  {
   "active": false,
   "ageDays": 68,
   "edited": "2026-10-12",
   "file": "data/soccer-lineup.js",
   "label": "Soccer lineup",
   "maxDays": 21
  },
  {
   "active": false,
   "ageDays": 64,
   "edited": "2026-10-16",
   "file": "data/baseball-lineup.js",
   "label": "Baseball lineup",
   "maxDays": 21
  },
  {
   "active": false,
   "ageDays": 68,
   "edited": "2026-10-12",
   "file": "data/softball-lineup.js",
   "label": "Softball lineup",
   "maxDays": 21
  }
 ],
 "ok": false,
 "sports": [
  {
   "ageDays": 2,
   "games": 12,
   "key": "football",
   "poll": null,
   "pollDate": null,
   "updated": "2026-12-17"
  },
  {
   "ageDays": 2,
   "games": 34,
   "key": "mbb",
   "poll": "AP Top 25",
   "pollDate": "2026-12-14",
   "updated": "2026-12-17"
  },
  {
   "ageDays": 0,
   "games": 33,
   "key": "wbb",
   "poll": "AP Top 25",
   "pollDate": "2026-12-14",
   "updated": "2026-12-19"
  },
  {
   "ageDays": 3,
   "games": 57,
   "key": "baseball",
   "poll": "D1Baseball.com Top 25",
   "pollDate": "2026-06-23",
   "updated": "2026-12-16"
  },
  {
   "ageDays": 3,
   "games": 49,
   "key": "softball",
   "poll": null,
   "pollDate": null,
   "updated": "2026-12-16"
  },
  {
   "ageDays": 3,
   "games": 33,
   "key": "volleyball",
   "poll": "AVCA Coaches Poll",
   "pollDate": "2026-11-29",
   "updated": "2026-12-16"
  },
  {
   "ageDays": 3,
   "games": 20,
   "key": "soccer",
   "poll": "United Soccer Coaches",
   "pollDate": "2026-11-10",
   "updated": "2026-12-16"
  }
 ],
 "warnings": 4
};
