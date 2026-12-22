/* Transfer portal hub: the hand-edited half. Anything here wins over the automatic data.
   manual.out:       [{"name": "Player", "pos": "WR", "to": "School"}]                  Vols in the portal
   manual.in:        [{"name": "Player", "pos": "OT", "from": "School", "cls": "Jr.", "rating": 0.91}]   commits
   manual.remove:    ["Player"]                                                        hide a wrong automatic entry
   manual.decisions: {"Player": "pro"} or {"Player": "returning"}                       NFL decisions
   early:            the pre-window top list, used until real entries arrive (ratings from 247Sports, Dec. 21, 2026) */
window.SITE_PORTAL = {
 "window": {
  "open": "2027-01-04",
  "close": "2027-01-13"
 },
 "priorities": [
  "Right tackle",
  "Defensive tackle",
  "Wide receiver",
  "Quarterback"
 ],
 "prioritiesNote": "From Knox News reporting. Not an official team list.",
 "manual": {
  "out": [],
  "in": [],
  "remove": [],
  "decisions": {}
 },
 "early": {
  "QB": [
   {
    "name": "Drake Lindsey",
    "from": "Minnesota",
    "rating": 0.93
   },
   {
    "name": "DJ Lagway",
    "from": "Baylor",
    "rating": 0.93
   },
   {
    "name": "Avery Johnson",
    "from": "Kansas State",
    "rating": 0.93
   }
  ],
  "RB": [
   {
    "name": "Kendrick Raphael",
    "from": "SMU",
    "rating": 0.89
   },
   {
    "name": "Rod Robinson II",
    "from": "UAB",
    "rating": 0.88
   },
   {
    "name": "Qwantavius Wiggins",
    "from": "Georgia State",
    "rating": 0.88
   }
  ],
  "WR": [
   {
    "name": "Andrew Marsh",
    "from": "Michigan",
    "rating": 0.93
   },
   {
    "name": "Justin Stevenson",
    "from": "North Texas",
    "rating": 0.89
   },
   {
    "name": "Zacharyus Williams",
    "from": "USC",
    "rating": 0.89
   }
  ],
  "TE": [
   {
    "name": "Ka'Morreun Pimpton",
    "from": "TCU",
    "rating": 0.89
   },
   {
    "name": "Jayvontay Conner",
    "from": "Vanderbilt",
    "rating": 0.87
   },
   {
    "name": "AJ Ia",
    "from": "Arizona State",
    "rating": 0.87
   }
  ],
  "OT": [
   {
    "name": "Connor Howes",
    "from": "Ole Miss",
    "rating": 0.94
   },
   {
    "name": "Caden Jones",
    "from": "Florida",
    "rating": 0.9
   },
   {
    "name": "Ethan Hubbard",
    "from": "South Alabama",
    "rating": 0.89
   }
  ],
  "IOL": [
   {
    "name": "Braden Smith",
    "from": "Iowa State",
    "rating": 0.92
   },
   {
    "name": "Eryx Daugherty",
    "from": "Louisville",
    "rating": 0.89
   },
   {
    "name": "Joshua Bates",
    "from": "SMU",
    "rating": 0.89
   }
  ],
  "EDGE": [
   {
    "name": "Kameryn Crawford",
    "from": "USC",
    "rating": 0.96
   },
   {
    "name": "Zahir Mathis",
    "from": "Maryland",
    "rating": 0.92
   },
   {
    "name": "Braylan Shelby",
    "from": "USC",
    "rating": 0.91
   }
  ],
  "DL": [
   {
    "name": "John Walker",
    "from": "Ohio State",
    "rating": 0.93
   },
   {
    "name": "Nissi Ogbebor",
    "from": "Syracuse",
    "rating": 0.92
   },
   {
    "name": "Floyd Boucard",
    "from": "USC",
    "rating": 0.88
   }
  ],
  "LB": [
   {
    "name": "Xavier Atkins",
    "from": "Auburn",
    "rating": 0.93
   },
   {
    "name": "Malcolm McCain",
    "from": "Miami (Ohio)",
    "rating": 0.88
   },
   {
    "name": "Ty'Anthony Smith",
    "from": "Texas",
    "rating": 0.87
   }
  ],
  "CB": [
   {
    "name": "Antione Jackson",
    "from": "UCF",
    "rating": 0.92
   },
   {
    "name": "Martel Hight",
    "from": "Vanderbilt",
    "rating": 0.88
   },
   {
    "name": "Brent Gordon Jr.",
    "from": "Louisiana",
    "rating": 0.88
   }
  ],
  "S": [
   {
    "name": "Isaac Smith",
    "from": "Mississippi State",
    "rating": 0.91
   },
   {
    "name": "Tae Harris",
    "from": "Georgia Tech",
    "rating": 0.9
   },
   {
    "name": "Kal-El Pascal",
    "from": "Bowling Green",
    "rating": 0.88
   }
  ]
 },
 "earlyNote": "Before the window opens this list is players publicly reported as planning to enter; school is current or most recent. Ratings are on a 1.00 scale.",
 "sources": [
  [
   "247Sports portal rankings",
   "https://247sports.com/season/2027-football/transferportaltop/"
  ],
  [
   "On3 transfer portal",
   "https://www.on3.com/transfer-portal/"
  ],
  [
   "CollegeFootballData",
   "https://collegefootballdata.com/"
  ]
 ]
};
