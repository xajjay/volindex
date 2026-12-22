"""
The Vol Index - transfer portal updater
Reads CollegeFootballData's portal list and writes data/portal-auto.js (Vols out, commits in, top available by
position). Run by .github/workflows/portal.yml every few hours, or by hand: python tools/update_portal.py
Hand edits belong in data/portal.js, never here.
"""
import datetime, json, os, re, sys
import update_data as u

OUT = os.path.join(u.ROOT, "data", "portal-auto.js")
CYCLE = u.YEAR + 1            # the portal class that plays next season
GROUPS = {"QB": "QB", "RB": "RB", "FB": "RB", "APB": "RB", "WR": "WR", "TE": "TE", "OT": "OT", "IOL": "IOL", "OG": "IOL",
          "OC": "IOL", "C": "IOL", "G": "IOL", "EDGE": "EDGE", "DE": "EDGE", "DL": "DL", "DT": "DL", "LB": "LB",
          "ILB": "LB", "OLB": "LB", "CB": "CB", "S": "S", "SAF": "S"}

def name(r): return " ".join(x for x in (r.get("firstName"), r.get("lastName")) if x).strip()

def build(rows):
    out, inn, moved, avail = [], [], [], {}
    for r in sorted(rows, key=lambda r: r.get("transferDate") or ""):
        if r.get("eligibility") == "Withdrawn" or not name(r): continue
        rating = r.get("rating")
        if r.get("origin") == u.TEAM:
            out.append({"name": name(r), "pos": r.get("position"), "to": r.get("destination") or "", "rating": rating})
        if r.get("destination"):
            moved.append(name(r))
            if r["destination"] == u.TEAM:
                inn.append({"name": name(r), "pos": r.get("position"), "from": r.get("origin"), "rating": rating})
        elif r.get("origin") != u.TEAM:
            g = GROUPS.get(r.get("position"))
            if g: avail.setdefault(g, []).append({"name": name(r), "from": r.get("origin"), "rating": rating})
    for g in avail:
        avail[g] = sorted(avail[g], key=lambda x: (-(x["rating"] or 0), x["name"]))[:8]
    return {"count": len(rows), "out": out, "in": inn, "moved": sorted(set(moved)), "available": avail}

def previous():
    try:
        text = open(OUT, encoding="utf-8").read()
        return json.loads(text[text.index("=", text.index("window.SITE_PORTAL_AUTO")) + 1:].strip().rstrip(";"))
    except Exception:
        return {}

def main():
    u.KEY = u.key()
    rows = u.cfbd("/player/portal", year=CYCLE)
    old = previous()
    if old.get("count") and len(rows) < 0.5 * old["count"]:
        print(f"SKIP portal: source returned {len(rows)} rows, site has {old['count']}; kept the old list"); return
    new = build(rows)
    if {k: v for k, v in old.items() if k != "updated"} == new:
        print(f"OK   portal: no change ({len(rows)} rows)"); return
    new["updated"] = datetime.date.today().isoformat()
    with open(OUT + ".tmp", "w", encoding="utf-8") as f:
        f.write("/* Written by tools/update_portal.py. Do not edit by hand; use data/portal.js. */\n")
        f.write("window.SITE_PORTAL_AUTO = " + json.dumps(new, indent=1) + ";\n")
    os.replace(OUT + ".tmp", OUT)
    print(f"OK   portal: {len(rows)} rows, {len(new['out'])} out, {len(new['in'])} in")

if __name__ == "__main__":
    main()
