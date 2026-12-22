/* Written by tools/health_check.py. Do not edit by hand. */
window.SITE_HEALTH = {
 "checked": "2026-12-21",
 "counts": {
  "baseball": 57,
  "football": 13,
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
   "area": "wbb",
   "level": "warn",
   "msg": "Women's box scores run through 2026-12-18, but the site has a result from 2026-12-21. The source is behind."
  },
  {
   "area": "manual",
   "level": "warn",
   "msg": "On3 / recruiting rankings last edited 33 days ago (check every 30). Update from the latest On3 Top 300 and class rankings."
  },
  {
   "area": "manual",
   "level": "warn",
   "msg": "KenPom / Torvik / EvanMiya ratings last edited 33 days ago (check every 14). Refresh the basketball ratings."
  }
 ],
 "manual": [
  {
   "active": true,
   "ageDays": 33,
   "edited": "2026-11-18",
   "file": "data/recruiting.js",
   "label": "On3 / recruiting rankings",
   "maxDays": 30
  },
  {
   "active": true,
   "ageDays": 33,
   "edited": "2026-11-18",
   "file": "data/bb-ratings-manual.js",
   "label": "KenPom / Torvik / EvanMiya ratings",
   "maxDays": 14
  },
  {
   "active": true,
   "ageDays": 0,
   "edited": "2026-12-21",
   "file": "data/football-depth.js",
   "label": "Football depth chart",
   "maxDays": 14
  },
  {
   "active": true,
   "ageDays": 12,
   "edited": "2026-12-09",
   "file": "data/mbb-lineup.js",
   "label": "Men's basketball lineup",
   "maxDays": 21
  },
  {
   "active": true,
   "ageDays": 12,
   "edited": "2026-12-09",
   "file": "data/wbb-lineup.js",
   "label": "Women's basketball lineup",
   "maxDays": 21
  },
  {
   "active": false,
   "ageDays": 70,
   "edited": "2026-10-12",
   "file": "data/volleyball-lineup.js",
   "label": "Volleyball lineup",
   "maxDays": 21
  },
  {
   "active": false,
   "ageDays": 70,
   "edited": "2026-10-12",
   "file": "data/soccer-lineup.js",
   "label": "Soccer lineup",
   "maxDays": 21
  },
  {
   "active": false,
   "ageDays": 66,
   "edited": "2026-10-16",
   "file": "data/baseball-lineup.js",
   "label": "Baseball lineup",
   "maxDays": 21
  },
  {
   "active": false,
   "ageDays": 70,
   "edited": "2026-10-12",
   "file": "data/softball-lineup.js",
   "label": "Softball lineup",
   "maxDays": 21
  }
 ],
 "ok": false,
 "sports": [
  {
   "ageDays": -1,
   "games": 13,
   "key": "football",
   "poll": null,
   "pollDate": null,
   "updated": "2026-12-22"
  },
  {
   "ageDays": -1,
   "games": 34,
   "key": "mbb",
   "poll": "AP Top 25",
   "pollDate": "2026-12-21",
   "updated": "2026-12-22"
  },
  {
   "ageDays": -1,
   "games": 33,
   "key": "wbb",
   "poll": "AP Top 25",
   "pollDate": "2026-12-21",
   "updated": "2026-12-22"
  },
  {
   "ageDays": -1,
   "games": 57,
   "key": "baseball",
   "poll": "D1Baseball.com Top 25",
   "pollDate": "2026-06-23",
   "updated": "2026-12-22"
  },
  {
   "ageDays": -1,
   "games": 49,
   "key": "softball",
   "poll": null,
   "pollDate": null,
   "updated": "2026-12-22"
  },
  {
   "ageDays": -1,
   "games": 33,
   "key": "volleyball",
   "poll": "AVCA Coaches Poll",
   "pollDate": "2026-12-20",
   "updated": "2026-12-22"
  },
  {
   "ageDays": -1,
   "games": 20,
   "key": "soccer",
   "poll": "United Soccer Coaches",
   "pollDate": "2026-12-15",
   "updated": "2026-12-22"
  }
 ],
 "warnings": 3
};
