/* ============================================================
   TENNESSEE FOOTBALL DEPTH CHARTS  (this is the file you edit)
   ------------------------------------------------------------
   Easiest: open the site, go to Depth Chart, click "Edit",
   make changes, then "Save to file" and replace this file.
   By hand: each row is ["POSITION", ["1st string", "2nd", ...]].
   Names must match the roster (or 2027 recruit list) exactly.
   Position labels can repeat (two DT rows, two CB rows, etc.).
   ============================================================ */
window.DEPTH = window.DEPTH || {};
window.DEPTH.football = {
  "rev": 12,
  "current": {
    "label": "2026 depth chart",
    "updated": "2026-11-20",
    "basedOn": "The Vol Index depth chart (unofficial)",
    "chart": {
    "Backfield": [
      ["QB", ["George MacIntyre","Faizon Brandon","Ryan Staub"]],
      ["RB", ["DeSean Bishop","Javin Gordon","Justin Baker"]]
    ],
    "Receivers": [
      ["WR-X", ["TK Keys","Ian Duarte"]],
      ["WR-Z", ["Radarious Jackson","Travis Smith Jr."]],
      ["WR-SL", ["Braylon Staley","Tyreek King"]],
      ["TE", ["DaSaahn Brame","Trent Thomas","Luca Wolf"]]
    ],
    "Offensive Line": [
      ["LT", ["David Sanders Jr.","Gabriel Osenda","Jeremias Heard"]],
      ["LG", ["Shamurad Umarov","Ed Baker","Jeremy George-El"]],
      ["C", ["Sam Pendleton","Antoni Ogumoro"]],
      ["RG", ["Donovan Haslam","Shamurad Umarov"]],
      ["RT", ["Jesse Perry","Ory Williams","Kamari Blair"]]
    ],
    "Defensive Line": [
      ["DE", ["Mariyon Dye","Hezekiah Harris","Mike Bethea II"]],
      ["DT", ["Xavier Gilliam","Carson Gentle","Ethan Utley"]],
      ["DT", ["Daevin Hobbs","Nathan Robinson","JJ Finch"]],
      ["DE", ["Jeremiah Telander","Jordan Norman","Mariyon Dye"]]
    ],
    "Linebackers": [
      ["MIKE", ["Amare Campbell","TJ White","Brayden Rouse"]],
      ["WILL", ["Arion Carter","Edwin Spillman","Jeremiah Telander"]]
    ],
    "Secondary": [
      ["CB", ["Ty Redmond","Tim Merritt","Jamyan Theodore"]],
      ["CB", ["Kayin Lee","Tre Poteat III"]],
      ["NICKEL", ["Qua Moss","Tevis Metcalf"]],
      ["S", ["TJ Metcalf","DJ Burks"]],
      ["S", ["Dejuan Lane","Sidney Walton"]]
    ],
    "Special Teams": [
      ["PK", ["Cooper Ranvier","Josh Turbyville"]],
      ["P", ["Jackson Ross","Logan Foley"]],
      ["KO", ["Josh Turbyville"]],
      ["H", ["Jackson Ross"]],
      ["LS", ["Bennett Brady"]],
      ["KR", ["Daune Morris","Qua Moss"]],
      ["PR", ["Qua Moss","Daune Morris"]]
    ]
    }
  },
  "next": {
    "label": "2027 projected depth chart",
    "updated": "2026-12-21",
    "basedOn": "The Vol Index 2027 projected depth chart (unofficial). Projection: 2026 chart minus players out of eligibility and those expected to go pro, plus 2027 commits. Portal departures drop out automatically; portal commits are not placed on this chart",
    "chart": {
    "Backfield": [
      ["QB", ["George MacIntyre","Faizon Brandon","Ryan Staub","Derrick Baker"]],
      ["RB", ["DeSean Bishop","Daune Morris","David Gabriel Georges","Javin Gordon","Justin Baker","Asa Barnes"]]
    ],
    "Receivers": [
      ["WR-X", ["Radarious Jackson","Travis Smith Jr.","Kesean Bowman","Nathan Roberts"]],
      ["WR-Z", ["Mike Matthews","TK Keys","Dayon Cooper","Deon Hardin"]],
      ["WR-SL", ["Braylon Staley","Tyreek King","Ian Duarte"]],
      ["TE", ["Ethan Davis","DaSaahn Brame","Trent Thomas","Luca Wolf","Malik Howard"]]
    ],
    "Offensive Line": [
      ["LT", ["David Sanders Jr.","Niko Kampas","Jeremias Heard"]],
      ["LG", ["Nic Moore","Ed Baker","Shamurad Umarov"]],
      ["C", ["Sam Pendleton","Antoni Ogumoro"]],
      ["RG", ["Jesse Perry","Kamari Blair","Q'Mari Hudson"]],
      ["RT", ["Ory Williams","Gabriel Osenda","Princeton Uwaifo"]]
    ],
    "Defensive Line": [
      ["DE", ["Mariyon Dye","Carson Gentle","Hezekiah Harris"]],
      ["DT", ["Ethan Utley","JJ Finch"]],
      ["DT", ["Daevin Hobbs","Nathan Robinson","Isaiah Campbell"]],
      ["DE", ["Tyree Weathersby","Jordan Norman","Kedric Golston II"]]
    ],
    "Linebackers": [
      ["MIKE", ["Amare Campbell","TJ White","Brayden Rouse","JP Peace","Kenneth Simon II"]],
      ["WILL", ["Jeremiah Telander","Edwin Spillman","Jadon Perlotte"]]
    ],
    "Secondary": [
      ["CB", ["Ty Redmond","Tim Merritt","Jamyan Theodore","Brandon Leavell"]],
      ["CB", ["Kayin Lee","Tre Poteat III","Preston Glasco"]],
      ["NICKEL", ["Qua Moss","Tevis Metcalf","Isaiah Hardge","Carter Jamison"]],
      ["S", ["TJ Metcalf","Joel Wyatt","Marcus Jones"]],
      ["S", ["Dejuan Lane","Edrees Farooq","Sidney Walton","Jaden Butler"]]
    ],
    "Special Teams": [
      ["PK", ["Cooper Ranvier","Ford Fehling","Grady Dangerfield"]],
      ["P", ["Logan Foley"]],
      ["KO", ["Grady Dangerfield","Ford Fehling"]],
      ["H", ["Logan Foley"]],
      ["LS", ["Blake Howard","Sam McKeown"]],
      ["KR", ["Daune Morris","Qua Moss","David Gabriel Georges"]],
      ["PR", ["Qua Moss","Daune Morris"]]
    ]
    },
    "removed": ["Jesse Perry","Tyree Weathersby"]
  }
};
