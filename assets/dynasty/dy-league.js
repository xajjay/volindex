/* The Vol Index — Football Dynasty: the league (new dynasty, schedules, weekly results, stats, polls, CFP rankings,
   conference title games, the playoff, bowls, awards, records, history and the news feed). */
(function (root) {
  'use strict';
  const DY = root.DY;
  const { rr, ri, chance, pick, gauss, clamp, wpick, shuffle } = DY;
  const rnd = () => DY.r();
  const G = () => DY.G;
  DY.T = id => id >= 1000 ? DY.fcsCache(id) : G().teams[id];
  DY.userT = () => G().teams[G().user];
  DY.tnT = () => G().teams[DY.UT_ID];                 // the real Tennessee (the user's team or a CPU opponent)
  DY.isTN = () => G().user === DY.UT_ID;
  DY.UN = () => DY.userT().name;
  DY.nick = () => DY.isTN() ? 'the Vols' : DY.UN();
  DY.ab = () => DY.isTN() ? 'UT' : DY.userT().abbr;
  const tname = id => DY.T(id).name;

  /* ---------- dates ---------- */
  DY.firstSat = y => { const d = new Date(Date.UTC(y, 8, 1)); while (d.getUTCDay() !== 6) d.setUTCDate(d.getUTCDate() + 1); return d; };
  DY.weekDate = (y, w) => { const d = DY.firstSat(y); d.setUTCDate(d.getUTCDate() + 7 * (w - 1)); return d; };
  DY.weekOfDate = (y, iso) => Math.round((Date.parse(iso + 'T12:00:00Z') - DY.firstSat(y).getTime()) / (7 * 864e5)) + 1;
  DY.thirdSatOct = y => { const d = new Date(Date.UTC(y, 9, 1)); while (d.getUTCDay() !== 6) d.setUTCDate(d.getUTCDate() + 1); d.setUTCDate(d.getUTCDate() + 14); return Math.round((d - DY.firstSat(y)) / (7 * 864e5)) + 1; };
  DY.dateStr = d => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
  DY.LAST_WK = 13;
  DY.CFP_WEEKS = [10, 11, 12, 13];
  // difficulty: CPU players get this added to every rating on every snap of your games (Heisman is the balanced default)
  // Varsity is the default; Heisman is the hard setting (CPU teams play above their ratings in your games)
  DY.DIFF = { freshman: -3, varsity: 0, heisman: 3 };
  // playoff size: the real format is 12 teams in 2026 and 24 teams from 2027 (no conference title games)
  DY.cfpSize = () => { const g = G(), c = g.settings.cfp; if ((c === 'real' || c == null) && g.hx && DY.histCfp && DY.histCfp(g.season)) return DY.histCfp(g.season); return c === 'real' || c == null ? (g.season >= 2027 ? 24 : 12) : +c; };     // CFP rankings come out the Tuesday after these weeks (early November on)

  /* ---------- new dynasty ---------- */
  DY.newDynasty = opts => {
    const seed = opts.seed || (Date.now() % 2147483647);
    DY.seed(seed);
    const g = DY.G = {
      v: DY.VERSION, fx: { potG: 1 }, seed, season: 2026, startSeason: 2026, startTeam: opts.team || 'Tennessee', phase: 'preseason', week: 0, P: {}, nextId: 1, teams: [], user: (DY.TEAMS.find(t => t.name === opts.team) || { id: DY.UT_ID }).id,
      coach: { name: opts.coach || 'Coach', arch: opts.arch || 'motivator', w: 0, l: 0, hist: [] },
      settings: Object.assign({ cfp: 'real', g6po: 'off', g6pref: 'cfp', recruiting: 'manual', portal: 'manual', nil: 'manual', coachMode: 'offense', speed: 'slow', injuries: true, shake: true, difficulty: 'varsity', autosave: true, offStyle: 'power', watchSeason: false }, opts.settings || {}),
      sched: [], polls: { ap: [], cfp: null, hist: {} }, news: [], hist: [], awards: {}, rec: null, legacy: {}, post: null, off: null, recruit: null, created: Date.now(),
    };
    g.settings.diffBoost = DY.DIFF[g.settings.difficulty] || 0;
    DY.TEAMS.forEach(t0 => {
      const t = Object.assign({}, t0, { roster: [], depth: {}, w: 0, l: 0, cw: 0, cl: 0, pf: 0, pa: 0, res: [], hist: [] });
      t.style = DY.STYLE_OF[t.name] || wpick(Object.keys(DY.STYLES).filter(s => s !== 'option'), s => s === 'spread' ? 4 : s === 'pro' ? 3 : s === 'tempo' ? 2 : s === 'air' ? 1 : 1.2);
      t.aggr = clamp(0.5 + gauss() * 0.15, 0.2, 0.9);
      t.coach = t.id === g.user ? g.coach.name : DY.coachName();
      t.budget = DY.teamBudget(t);
      g.teams.push(t);
      if (t.id === g.user) t.user = true;
      if (opts.year || (t.id !== DY.UT_ID && DY.hasReal2026 && DY.hasReal2026(t))) return;      // real rosters: a historical season, or every team's 2026 roster (below)
      if (t.id === DY.UT_ID) { DY.importTennessee(t); t.depthEdited = t.user; } else { DY.genRoster(t); if (t.user) DY.fillRoster(t, 84); }
    });
    if (opts.year) DY.histBuild(g, opts.year); else { if (DY.resetEra) DY.resetEra(); if (DY.modern2026) DY.modern2026(g); }
    g.teams.forEach(t => { if (!t.user && t.fbs && !t.dorm && t.roster.length < DY.CPU_ROSTER) DY.fillRoster(t, DY.CPU_ROSTER); });     // CPU programs carry a full 85, like yours
    g.teams.forEach(DY.fixNums);
    const ut = DY.userT();
    ut.style = g.settings.offStyle || 'power'; DY.pickCaptains(ut);
    if (!g.hx) DY.seedPast(g);
    // NIL: contracts sized to the budget
    DY.initNil(ut); if (!DY.isTN()) DY.initNil(DY.tnT());
    g.teams.forEach(t => DY.pickCaptains(t)); g.camp = { y: g.season, list: [] };
    g.teams.forEach(t => { const o = DY.teamOvr(t); t.elo = 1500 + (o.ovr - 76) * 26 + (t.prestige - 70) * 1.2; t.preElo = t.elo; });
    DY.buildSchedule(g.season);
    DY.preseasonPoll();
    if (DY.initRecruiting) DY.initRecruiting(true);
    DY.initRecords();
    DY.coachInit();
    DY.news('league', `${g.coach.name} takes over at ${DY.UN()}`, `The ${g.season} season opens ${DY.dateStr(DY.weekDate(g.season, 1))} against ${tname(DY.userGames(1)[0] ? DY.oppOf(DY.userGames(1)[0]) : 0)}. ${DY.isTN() ? 'The Vols start' : ut.name + ' starts'} the year No. ${DY.apRank(ut.id) || 'NR'} in the preseason AP poll.`);
    return g;
  };
  DY.initNil = t => {
    const ps = t.roster.map(DY.P);
    ps.forEach(p => { p.nilV = DY.nilValue(p, t); });
    const sum = ps.reduce((s, p) => s + p.nilV, 0), target = t.budget * 0.9;
    const k = target / sum;
    ps.forEach(p => { p.nil = Math.round(clamp(p.nilV * k * rr(0.85, 1.15), 5000, 7e6) / 5000) * 5000; });
  };
  // players who declared for the draft, graduated or are leaving do not count against next season's NIL budget
  DY.payroll = t => t.roster.reduce((s, id) => { const p = DY.P(id); return s + (p.leave ? 0 : (p.nil || 0)); }, 0);

  /* ---------- schedules ---------- */
  const confTeams = conf => G().teams.filter(t => t.conf === conf);
  DY.byName = n => G().teams.find(t => t.name === n) || DY.FCS.find(t => t.name === n);
  const fcsC = {};
  DY.fcsCache = id => { const g = G(); const key = id + '|' + g.season; if (!fcsC[key]) { const f = DY.FCS.find(x => x.id === id); fcsC[key] = DY.fcsTeam(f, g.season); } return fcsC[key]; };
  DY.clearFcs = () => { for (const k in fcsC) delete fcsC[k]; DY.TMP = {}; };
  // conference opponent sets: a random graph where everyone gets n games (permanent rivals and Tennessee's real slate fixed)
  function confGraph(conf, n, fixed) {
    const ts = confTeams(conf).map(t => t.id);
    n = Math.min(n, ts.length - 1);
    for (let attempt = 0; attempt < 400; attempt++) {
      const E = new Set(), deg = {}; ts.forEach(t => deg[t] = 0);
      const key = (a, b) => a < b ? a + '-' + b : b + '-' + a;
      let ok = true;
      fixed.forEach(([a, b]) => { const k = key(a, b); if (!E.has(k)) { E.add(k); deg[a]++; deg[b]++; } });
      if (ts.some(t => deg[t] > n)) return null;
      const lockedFull = fixed.lockFull || [];
      for (let it = 0; it < 2000; it++) {
        const need = ts.filter(t => deg[t] < n && !lockedFull.includes(t));
        if (!need.length) break;
        const a = need.sort((x, y) => (deg[x] - deg[y]) || (rnd() - 0.5))[0];
        const cands = need.filter(b => b !== a && !E.has(key(a, b)));
        if (!cands.length) { ok = false; break; }
        const b = pick(cands);
        E.add(key(a, b)); deg[a]++; deg[b]++;
      }
      if (ok && ts.every(t => lockedFull.includes(t) ? true : deg[t] === n)) return [...E].map(k => k.split('-').map(Number));
    }
    return null;
  }
  DY.UT_NONCONF_REAL = {
    2026: [['Furman', 'H', '2026-09-05'], ['Georgia Tech', 'A', '2026-09-12'], ['Kennesaw State', 'H', '2026-09-19']],
    2027: [['Georgia Tech', 'H', '2027-08-28'], ['Tennessee State', 'H', '2027-09-04'], ['Western Michigan', 'H', '2027-09-18']],
  };
  // the real 2026 slate (ESPN): every FBS team's real opponents, dates and, for games already played, the real final score
  DY.real26 = season => {
    const R = root.DY_REAL26; if (season !== 2026 || !R || !R.rows || !R.rows.length) return null;
    const al = R.alias || {}, miss = [];
    const id = n => { const t = DY.byName(al[n] || n); if (!t) miss.push(n); return t ? t.id : null; };
    const mon = DY.firstSat(season).getTime() - 4 * 864e5, last = DY.LAST_WK || 13;
    const rows = R.rows.map(r => ({ d: r[0], h: id(r[1]), a: id(r[2]), n: !!r[3], c: !!r[4], s: r.length > 6 ? [r[5], r[6]] : null }))
      .filter(r => r.h != null && r.a != null && r.h !== r.a).sort((x, y) => x.d < y.d ? -1 : x.d > y.d ? 1 : 0);
    const busy = {}, games = [], dropped = [];
    rows.forEach(r => {
      let w = Math.max(0, Math.floor((Date.parse(season + '-' + r.d + 'T12:00:00Z') - mon) / (7 * 864e5)) + 1);
      if (w > last) { dropped.push(r); return; }                                    // (Army-Navy on the second Saturday of December is after the regular season)
      const free = k => k >= 0 && k <= last && !(r.h < 1000 && busy[r.h + '|' + k]) && !(r.a < 1000 && busy[r.a + '|' + k]);
      if (!free(w)) { let k = 1; while (k <= last && !free(w + k) && !free(w - k)) k++; w = free(w + k) ? w + k : free(w - k) ? w - k : -1; }
      if (w < 0) { dropped.push(r); return; }
      if (r.h < 1000) busy[r.h + '|' + w] = 1; if (r.a < 1000) busy[r.a + '|' + w] = 1;
      const hn = DY.T(r.h).name, an = DY.T(r.a).name, ut = [hn, an].includes('Tennessee');
      const tag = ut && [hn, an].includes('Alabama') ? 'Third Saturday in October' : ut && [hn, an].includes('Vanderbilt') ? 'Rivalry Week' : null;
      games.push({ id: season + '-' + games.length, wk: w, h: r.h, a: r.a, conf: r.c, neutral: r.n, tag, res: null, rr: r.s });
    });
    games.sort((x, y) => x.wk - y.wk);
    DY.real26Info = { miss: Array.from(new Set(miss)), dropped: dropped.length, games: games.length };
    return games;
  };
  DY.buildSchedule = season => {
    const hs = DY.histSchedule && DY.histSchedule(season); if (hs) return hs;     // a historical season: the real slate
    const r26 = DY.real26(season); if (r26) { G().sched = r26; return r26; }       // 2026: the real slate, every team
    const g = G(), UT = DY.UT_ID;
    const games = [];
    const add = (wk, h, a, conf, neutral, tag) => { games.push({ id: season + '-' + games.length, wk, h, a, conf: !!conf, neutral: !!neutral, tag: tag || null, res: null }); };
    const busy = {}; const isBusy = (t, w) => busy[t + '|' + w]; const mark = (t, w) => { busy[t + '|' + w] = 1; };
    const cyc = DY.UT_SEC[2026 + ((season - 2026) % 4 + 4) % 4];
    const bamaWk = DY.thirdSatOct(season);
    // 1. Tennessee's 12
    const utGames = [];
    if (season === 2026) {
      (root.SITE && root.SITE.football && root.SITE.football.schedule || []).forEach(s0 => { const o = DY.byName(s0.opp); if (!o) return; utGames.push({ wk: DY.weekOfDate(season, s0.date), o: o.id, home: s0.site === 'H', conf: s0.sec }); });
    }
    if (!utGames.length) {
      let non = (DY.isTN() && g.nonconfPick && g.nonconfPick[season]) || (DY.UT_NONCONF_REAL[season] ? DY.UT_NONCONF_REAL[season].map(x => ({ o: DY.byName(x[0]).id, home: x[1] === 'H', wk: DY.weekOfDate(season, x[2]) })) : null);
      if (!non) non = DY.autoNonconf(season, G().teams[UT]);
      non = non.map(x => Object.assign({ conf: false }, x));
      const sec = cyc.H.map(n => ({ o: DY.byName(n).id, home: true, conf: true })).concat(cyc.A.map(n => ({ o: DY.byName(n).id, home: false, conf: true })));
      const used = new Set(non.map(x => x.wk));
      const bama = sec.find(x => tname(x.o) === 'Alabama'), vandy = sec.find(x => tname(x.o) === 'Vanderbilt');
      bama.wk = bamaWk; vandy.wk = DY.LAST_WK; used.add(bamaWk); used.add(DY.LAST_WK);
      const free = []; for (let w = 1; w <= DY.LAST_WK; w++) if (!used.has(w)) free.push(w);
      // one bye after the non-conference stretch, the rest SEC
      const rest = sec.filter(x => x !== bama && x !== vandy);
      const open = free.filter(w => w > Math.max(...non.map(x => x.wk), 0) || w > 5);
      const byeWk = pick(open.filter(w => w >= 6 && w <= 11 && w !== bamaWk));
      const weeks = free.filter(w => w !== byeWk).slice(-rest.length);
      shuffle(rest).forEach((x, i) => { x.wk = weeks[i] || free[i]; });
      utGames.push(...non, ...sec);
    }
    utGames.forEach(x => { add(x.wk, x.home ? UT : x.o, x.home ? x.o : UT, x.conf, false, x.wk === DY.LAST_WK && tname(x.o) === 'Vanderbilt' ? 'Rivalry Week' : tname(x.o) === 'Alabama' ? 'Third Saturday in October' : null); mark(UT, x.wk); if (x.o < 1000) mark(x.o, x.wk); });
    // 2. conference games for everyone else
    const confEdges = {};
    for (const conf in DY.CONF_GAMES) {
      const n = DY.CONF_GAMES[conf], ids = confTeams(conf).map(t => t.id);
      const fixed = [];
      if (conf === 'SEC') {
        for (const a in DY.SEC_PERM) DY.SEC_PERM[a].forEach(b => { const A = DY.byName(a).id, B = DY.byName(b).id; if (!fixed.some(e => (e[0] === A && e[1] === B) || (e[0] === B && e[1] === A))) fixed.push([A, B]); });
        cyc.H.concat(cyc.A).forEach(nm => { const B = DY.byName(nm).id; if (!fixed.some(e => (e[0] === UT && e[1] === B) || (e[0] === B && e[1] === UT))) fixed.push([UT, B]); });
        fixed.lockFull = [UT];
      }
      const E = confGraph(conf, n, fixed) || confGraph(conf, n - 1, fixed) || [];
      confEdges[conf] = E.filter(([a, b]) => a !== UT && b !== UT);
    }
    // rivalry week first
    const riv = DY.RIVALRY_WEEK.map(([a, b]) => [DY.byName(a), DY.byName(b)]).filter(([a, b]) => a && b && a.fbs && b.fbs && a.id !== UT && b.id !== UT);
    const nonconfRiv = [];
    riv.forEach(([A, B]) => {
      const E = confEdges[A.conf];
      const i = A.conf === B.conf && E ? E.findIndex(([x, y]) => (x === A.id && y === B.id) || (x === B.id && y === A.id)) : -1;
      if (i >= 0 && !isBusy(A.id, DY.LAST_WK) && !isBusy(B.id, DY.LAST_WK)) {
        E.splice(i, 1); const hm = (season + A.id + B.id) % 2 === 0;
        add(DY.LAST_WK, hm ? A.id : B.id, hm ? B.id : A.id, true, false, 'Rivalry Week'); mark(A.id, DY.LAST_WK); mark(B.id, DY.LAST_WK);
      } else if (A.conf !== B.conf && DY.P4.includes(A.conf) && DY.P4.includes(B.conf) && !isBusy(A.id, DY.LAST_WK) && !isBusy(B.id, DY.LAST_WK)) nonconfRiv.push([A, B]);
    });
    nonconfRiv.forEach(([A, B]) => { const hm = (season + A.id) % 2 === 0; add(DY.LAST_WK, hm ? A.id : B.id, hm ? B.id : A.id, false, false, 'Rivalry Week'); mark(A.id, DY.LAST_WK); mark(B.id, DY.LAST_WK); });
    // neutral-site classics
    const NEUTRAL = [['Florida', 'Georgia', 'Jacksonville'], ['Oklahoma', 'Texas', 'Dallas']];
    // place conference games into weeks (most constrained first)
    for (const conf in confEdges) {
      let E = shuffle(confEdges[conf]);
      const placeOne = (a, b, lo) => {
        const opts = []; for (let w = lo; w <= DY.LAST_WK; w++) if (!isBusy(a, w) && !isBusy(b, w)) opts.push(w);
        if (!opts.length) return false;
        const w = wpick(opts, x => x >= 4 ? 3 : 1);
        const nt = NEUTRAL.find(n => [tname(a), tname(b)].sort().join() === [n[0], n[1]].sort().join());
        const hm = (season + a * 7 + b * 3) % 2 === 0;
        add(w, hm ? a : b, hm ? b : a, true, !!nt, nt ? 'Neutral: ' + nt[2] : null); mark(a, w); mark(b, w); return true;
      };
      E.sort((x, y) => 0);
      E.forEach(([a, b]) => { if (!placeOne(a, b, 4)) placeOne(a, b, 1); });
    }
    // 3. non-conference: fill everyone to 12 (FBS vs FBS early, then FCS)
    const count = {}; G().teams.forEach(t => count[t.id] = 0); games.forEach(x => { if (count[x.h] != null) count[x.h]++; if (count[x.a] != null) count[x.a]++; });
    // another school: the coach's own non-conference picks (opponent, home or away, week) go in first
    if (!DY.isTN()) {
      const U = g.user; g.nonconfPick = g.nonconfPick || {};
      const picks = g.nonconfPick[season] || (g.nonconfPick[season] = DY.autoNonconf(season));
      const ncWeeks = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
      picks.forEach(pk => {
        const o = pk.o; if (o == null || o === U || o === UT || (o < 1000 && (!G().teams[o] || count[o] >= 12)) || count[U] >= 12 || games.some(x => (x.h === U && x.a === o) || (x.h === o && x.a === U))) return;
        const first = clamp(pk.wk == null ? 1 : pk.wk, 0, 5), order = [first].concat(ncWeeks.filter(w => w !== first));
        const w = order.find(w => w <= DY.LAST_WK && !isBusy(U, w) && (o >= 1000 || !isBusy(o, w))); if (w == null) return;
        add(w, pk.home ? U : o, pk.home ? o : U, false); mark(U, w); count[U]++; if (o < 1000) { mark(o, w); count[o]++; }
      });
    }
    const fbs = G().teams.map(t => t.id).filter(t => t !== UT);
    for (let w = 1; w <= 12; w++) {
      if (w > 5 && w !== 12) continue;
      const avail = shuffle(fbs.filter(t => count[t] < 12 && !isBusy(t, w)));
      const used = new Set();
      avail.forEach(a => {
        if (used.has(a) || count[a] >= 12) return;
        const A = DY.T(a);
        if (chance(DY.P4.includes(A.conf) ? 0.42 : 0.15) && w <= 5) return; // leave room for an FCS game
        const cands = avail.filter(b => b !== a && !used.has(b) && count[b] < 12 && DY.T(b).conf !== A.conf && !games.some(x => (x.h === a && x.a === b) || (x.h === b && x.a === a)));
        if (!cands.length) return;
        const b = wpick(cands, b => { const B = DY.T(b); const p4a = DY.P4.includes(A.conf), p4b = DY.P4.includes(B.conf); return p4a !== p4b ? 3 : 1; });
        const B = DY.T(b);
        const aHome = (DY.P4.includes(A.conf) && !DY.P4.includes(B.conf)) ? true : (DY.P4.includes(B.conf) && !DY.P4.includes(A.conf)) ? false : chance(0.5);
        add(w, aHome ? a : b, aHome ? b : a, false); mark(a, w); mark(b, w); count[a]++; count[b]++; used.add(a); used.add(b);
      });
    }
    // anyone still short (independents, 8-game conferences): FBS opponents in any open week, then one FCS game
    for (let pass = 0; pass < 2; pass++) for (let w = 1; w <= DY.LAST_WK; w++) {
      const avail = shuffle(fbs.filter(t => count[t] < 12 - pass && !isBusy(t, w)));
      const used = new Set();
      avail.forEach(a => {
        if (used.has(a) || count[a] >= 12) return;
        const A = DY.T(a);
        const cands = avail.filter(b => b !== a && !used.has(b) && count[b] < 12 && (DY.T(b).conf !== A.conf || A.conf === 'IND') && !games.some(x => (x.h === a && x.a === b) || (x.h === b && x.a === a)));
        if (!cands.length) return;
        const b = pick(cands);
        const hm = chance(0.5); add(w, hm ? a : b, hm ? b : a, false); mark(a, w); mark(b, w); count[a]++; count[b]++; used.add(a); used.add(b);
      });
      if (pass === 0 && w === DY.LAST_WK) { /* second pass allows one more */ }
    }
    fbs.forEach(a => {
      for (let w = 1; w <= DY.LAST_WK && count[a] < 12; w++) {
        if (isBusy(a, w)) continue;
        const f = wpick(DY.FCS.slice(0, DY.FCS_N), f => DY.T(a).st === f.st ? 4 : 1);
        add(w, a, f.id, false); mark(a, w); count[a]++;
      }
    });
    games.sort((x, y) => x.wk - y.wk);
    g.sched = games;
    return games;
  };
  // auto-generated non-conference slate for the user's school: a Power 4 or ACC opponent from another league, a Group of Six team, an FCS team in weeks 1-4
  DY.autoNonconf = (season, team) => {
    const ut = team || DY.userT(), isP4 = DY.P4.includes(ut.conf) || ut.abbr === 'ND';
    const p4 = G().teams.filter(t => t.id !== ut.id && t.conf !== ut.conf && (DY.P4.includes(t.conf) || t.abbr === 'ND') && !(ut.id === DY.UT_ID && t.conf === 'SEC'));
    const g6 = G().teams.filter(t => t.id !== ut.id && t.conf !== ut.conf && !DY.P4.includes(t.conf) && t.conf !== 'IND' && t.abbr !== 'ND');
    const near = new Set([ut.st, ...((DY.NEAR && DY.NEAR[ut.st]) || [])]);
    const fcsBase = DY.FCS.slice(0, DY.FCS_N), fcsAll = fcsBase.filter(f => near.has(f.st)), fcs = fcsAll.length ? fcsAll : fcsBase;
    const a = wpick(p4, t => near.has(t.st) ? 3 : 1), b = wpick(g6, t => t.st === ut.st || t.prestige > 60 ? 3 : 1), c = pick(fcs);
    const wks = [1, 2, pick([3, 3, 4, 5])];
    return shuffle([{ o: a.id, home: isP4 ? season % 2 === 0 : false }, { o: b.id, home: true }, { o: c.id, home: true }]).map((x, i) => Object.assign(x, { wk: wks[i] }));
  };
  DY.weekGames = w => G().sched.filter(x => x.wk === w);
  DY.userGames = w => G().sched.filter(x => (w == null || x.wk === w) && (x.h === G().user || x.a === G().user));
  DY.oppOf = (x, tid) => { tid = tid == null ? G().user : tid; return x.h === tid ? x.a : x.h; };
  DY.teamGames = tid => G().sched.filter(x => x.h === tid || x.a === tid).concat((G().post && G().post.games || []).filter(x => x.h === tid || x.a === tid));

  /* ---------- playing a game and banking the results ---------- */
  const rivalOf = (a, b) => DY.RIVAL_NAME[[tname(a), tname(b)].sort().join('|')] || null;
  // rivalry weight: 1 for the named historic games, 0.7 for rivalry-week pairs and other real rivalries. Used for a small 'closer than the numbers say' effect.
  DY.rivalW = (a, b) => { const k = [tname(a), tname(b)].sort().join('|'); if (DY.RIVAL_NAME[k]) return 1; const has = l => l.some(p => p.slice().sort().join('|') === k); if (has(DY.RIVALRY_WEEK || [])) return 0.7; if ((DY.RIVAL_MORE || []).some(s => s.split('|').sort().join('|') === k)) return 0.7; return 0; };
  DY.RIVAL_K = 0.10;   // share of the favorite's edge that the rivalry takes away (about a point on a ten-point favorite)
  DY.REST_BYE = 0.25;   // engine rating units: about 1.2 points of margin
  DY.gameOpts = x => {
    const A = DY.T(x.h), B = DY.T(x.a);
    const ra = DY.apRank(x.h), rb = DY.apRank(x.a);
    const big = !!(rivalOf(x.h, x.a) || (ra && ra <= 25 && rb && rb <= 25) || (rb && rb <= 15) || (ra && ra <= 10 && x.post) || x.post || x.tag === 'Rivalry Week');
    // schedule dynamics: a team coming off a bye is fresher; the long stretch without one (8th straight game) wears a roster down
    const restOf = tid => { const gs = G().sched; if (x.post || !x.wk || x.wk <= 1) return 0;
      const has = w => gs.some(y => y.wk === w && (y.h === tid || y.a === tid && true) && y.res);
      let streak = 0; for (let w = x.wk - 1; w >= 1 && has(w); w--) streak++;
      const bye = x.wk > 2 && !has(x.wk - 1) && has(x.wk - 2);
      return (bye ? DY.REST_BYE : 0) - (streak >= 8 ? Math.min(0.3, 0.1 * (streak - 7)) : 0); };
    const rest = { h: restOf(x.h), a: restOf(x.a) };
    const rw = x.post ? 0 : DY.rivalW(x.h, x.a);
    if (rw) { const o = t => { const v = DY.teamOvr(t); return typeof v === 'number' ? v : v.ovr; }, gap = o(A) - o(B), sh = Math.max(-0.25, Math.min(0.25, gap * 2.14 * DY.RIVAL_K * rw / 4.8)) / 2; rest.h -= sh; rest.a += sh; }
    return { id: x.id, wk: x.wk, rest, neutral: x.neutral, big, rival: rivalOf(x.h, x.a) || x.tag, title: x.title || null, ranks: { h: ra, a: rb }, noInj: !G().settings.injuries };
  };
  DY.startGame = (x, user) => {
    const g = G();
    DY.fixNums(DY.T(x.h)); DY.fixNums(DY.T(x.a));
    [DY.T(x.h), DY.T(x.a)].forEach(t => { if (DY.ensureRoster && !t.tmp) DY.ensureRoster(t, { minOnly: true }); });   // a game can never start without a kicker, punter or a body at a spot
    const GM = DY.newGame(DY.T(x.h), DY.T(x.a), Object.assign(DY.gameOpts(x), user ? { user: x.h === g.user ? 'h' : 'a', coach: g.settings.coachMode } : {}));
    return GM;
  };
  DY.bankGame = (x, GM) => {
    const g = G();
    x.res = { h: GM.score.h, a: GM.score.a, ot: GM.q >= 5 ? GM.q - 4 : 0 };
    const H = DY.T(x.h), A = DY.T(x.a), hw = GM.score.h > GM.score.a;
    const W = hw ? H : A, Lz = hw ? A : H;
    // stats into players
    for (const id in GM.ps) {
      const p = DY.P(+id); if (!p || +id < 0) continue;
      const s = p.s = p.s || { gp: 0 }, l = GM.ps[id];
      for (const k in l) if (k !== 't') s[k] = (k === 'rlg' || k === 'rclg' || k === 'fglg') ? Math.max(s[k] || 0, l[k]) : (s[k] || 0) + l[k];
    }
    for (const id in GM.snap) { const p = DY.P(+id); if (!p || +id < 0) continue; p.s = p.s || { gp: 0 }; p.s.gp = (p.s.gp || 0) + 1; }
    try { DY.natGame(GM, x); } catch (e) { }
    // game logs for Tennessee players and the user game box
    if (x.h === g.user || x.a === g.user) {
      const opp = x.h === g.user ? A : H, home = x.h === g.user;
      for (const id in GM.ps) { const p = DY.P(+id); if (!p || p.t !== g.user) continue; (p.gl = p.gl || []).push({ y: g.season, w: x.wk, o: opp.abbr, h: home, l: GM.ps[id], r: (home ? hw : !hw) ? 'W' : 'L', sc: home ? GM.score.h + '-' + GM.score.a : GM.score.a + '-' + GM.score.h }); if (p.gl.length > 70) p.gl.shift(); }
      x.box = { ts: GM.ts, ls: GM.lineScore, ps: Object.fromEntries(Object.entries(GM.ps).filter(([id]) => +id > 0)), drives: GM.drives.length, top: DY.topPerf(GM) };
      DY.checkRecords(GM, x);
    } else if (x.post || DY.apRank(x.h) <= 10 || DY.apRank(x.a) <= 10) x.box = { top: DY.topPerf(GM), ls: GM.lineScore };
    // rivalry series (Tennessee) and trophies (everyone)
    {
      const key = [H.name, A.name].sort().join('|');
      if (x.h === g.user || x.a === g.user) {
        const o = x.h === g.user ? A : H, won = (x.h === g.user) === hw;
        const sr = (g.series = g.series || {})[o.name] = g.series[o.name] || { w: 0, l: 0, streak: 0, last: null };
        if (won) { sr.w++; sr.streak = sr.streak > 0 ? sr.streak + 1 : 1; } else { sr.l++; sr.streak = sr.streak < 0 ? sr.streak - 1 : -1; }
        sr.last = g.season;
      }
      const tro = DY.TROPHIES[key];
      if (tro && !x.post) { const tr = (g.trophy = g.trophy || {}); const prev = tr[key]; tr[key] = W.id; if (prev != null && prev !== W.id) DY.news('rival', `${W.name} takes the ${tro}`, `${W.name} ${Math.max(GM.score.h, GM.score.a)}, ${Lz.name} ${Math.min(GM.score.h, GM.score.a)}.`); }
    }
    // records and standings
    if (!x.post || x.post === 'bowl' || x.post) {
      W.w++; Lz.l++;
      if (x.conf && !x.post) { W.cw++; Lz.cl++; }
      W.pf += hw ? GM.score.h : GM.score.a; W.pa += hw ? GM.score.a : GM.score.h;
      Lz.pf += hw ? GM.score.a : GM.score.h; Lz.pa += hw ? GM.score.h : GM.score.a;
    }
    // elo
    if (H.fbs && A.fbs) {
      const eh = H.elo + (x.neutral ? 0 : 55), exp = 1 / (1 + Math.pow(10, (A.elo - eh) / 400));
      const mov = Math.log(Math.abs(GM.score.h - GM.score.a) + 1) * (2.2 / ((hw ? eh - A.elo : A.elo - eh) * 0.001 + 2.2));
      const k = 30 * mov, d = k * ((hw ? 1 : 0) - exp);
      H.elo += d; A.elo -= d;
    } else if (H.fbs && !A.fbs && !hw) { H.elo -= 60; }
    // injuries -> news
    GM.injuries.filter(i => i.wks >= 3).forEach(i => { const p = DY.P(i.id); if (p && p.t === g.user) DY.news('injury', `${p.n} (${p.pos}) out ${i.wks >= 12 ? 'for the season' : i.wks + ' weeks'}`, `${p.n} suffered a ${i.what} against ${(x.h === g.user ? A : H).name}.`, { pid: p.id }); });
    return x.res;
  };
  DY.topPerf = GM => {
    const out = [];
    for (const s of ['h', 'a']) {
      const lines = Object.entries(GM.ps).map(([id, l]) => ({ p: DY.P(+id), l })).filter(x => x.p && x.p.t === GM.T[s].id);
      const best = (k) => lines.filter(x => x.l[k]).sort((a, b) => b.l[k] - a.l[k])[0];
      const qb = best('py'), rb = best('ry'), wr = best('rcy'), df = lines.filter(x => x.l.tk || x.l.sck || x.l.int).sort((a, b) => ((b.l.sck || 0) * 3 + (b.l.int || 0) * 4 + (b.l.tk || 0)) - ((a.l.sck || 0) * 3 + (a.l.int || 0) * 4 + (a.l.tk || 0)))[0];
      out.push({ s, qb: qb && [qb.p.id, `${qb.l.pc || 0}/${qb.l.pa || 0}, ${qb.l.py || 0} yds, ${qb.l.ptd || 0} TD${qb.l.pi ? ', ' + qb.l.pi + ' INT' : ''}`], rb: rb && [rb.p.id, `${rb.l.ra} car, ${rb.l.ry} yds${rb.l.rtd ? ', ' + rb.l.rtd + ' TD' : ''}`], wr: wr && [wr.p.id, `${wr.l.rc} rec, ${wr.l.rcy} yds${wr.l.rctd ? ', ' + wr.l.rctd + ' TD' : ''}`], df: df && [df.p.id, `${df.l.tk || 0} tkl${df.l.sck ? ', ' + df.l.sck + ' sk' : ''}${df.l.int ? ', ' + df.l.int + ' INT' : ''}`] });
    }
    return out;
  };
  /* ---------- Start Today: take over Tennessee this week of the real season ---------- */
  // Tennessee's real results, scores, box-score game logs and season stats come from the site's daily data; every other FBS
  // team's real record comes from DY_TODAY (NCAA standings). Games we don't have (CPU vs CPU) are simulated, then the results are
  // nudged so each team's record matches the real one, and team strength (Elo) is pulled toward what really happened.
  const BOXMAP = { passing: (l, r) => { const [c, a] = String(r[1]).split('/').map(Number); l.pc = (l.pc || 0) + c; l.pa = (l.pa || 0) + a; l.py = (l.py || 0) + +r[2]; l.ptd = (l.ptd || 0) + +r[4]; l.pi = (l.pi || 0) + +r[5]; },
    rushing: (l, r) => { l.ra = (l.ra || 0) + +r[1]; l.ry = (l.ry || 0) + +r[2]; l.rtd = (l.rtd || 0) + +r[4]; l.rlg = Math.max(l.rlg || 0, +r[5] || 0); },
    receiving: (l, r) => { l.rc = (l.rc || 0) + +r[1]; l.rcy = (l.rcy || 0) + +r[2]; l.rctd = (l.rctd || 0) + +r[4]; l.rclg = Math.max(l.rclg || 0, +r[5] || 0); l.tg = (l.tg || 0) + +r[1]; },
    defensive: (l, r) => { l.tk = (l.tk || 0) + +r[1]; l.sck = (l.sck || 0) + +r[3]; l.tfl = (l.tfl || 0) + +r[4]; l.pd = (l.pd || 0) + +r[5]; },
    interceptions: (l, r) => { l.int = (l.int || 0) + +r[1]; },
    kicking: (l, r) => { const [m, a] = String(r[1]).split('/').map(Number), [xm, xa] = String(r[4]).split('/').map(Number); l.fgm = m; l.fga = a; l.xpm = xm; l.xpa = xa; if (m) l.fglg = +r[3]; },
    punting: (l, r) => { l.pn = +r[1]; l.pny = +r[2]; l.i20 = +r[5]; },
    kickReturns: (l, r) => { l.kr = +r[1]; l.kry = +r[2]; },
    puntReturns: (l, r) => { l.pr = +r[1]; l.pry = +r[2]; } };
  function realSeason(ps) {
    const s = { gp: 0 };
    if (ps.pass) { s.pc = ps.pass[0]; s.pa = ps.pass[1]; s.py = ps.pass[2]; s.ptd = ps.pass[3]; s.pi = ps.pass[4]; }
    if (ps.rush) { s.ra = ps.rush[0]; s.ry = ps.rush[1]; s.rlg = ps.rush[3]; s.rtd = ps.rush[4]; }
    if (ps.rec) { s.rc = ps.rec[0]; s.rcy = ps.rec[1]; s.rclg = ps.rec[3]; s.rctd = ps.rec[4]; s.tg = ps.rec[0]; }
    if (ps.def) { s.tk = ps.def.tot; s.tfl = ps.def.tfl; s.sck = ps.def.sacks; s.int = ps.def.int; s.pd = ps.def.pbu; s.ff = ps.def.ff; }
    if (ps.kick) { s.fgm = ps.kick[0]; s.fga = ps.kick[1]; s.xpm = ps.kick[2]; s.xpa = ps.kick[3]; s.fglg = ps.kick[4]; }
    if (ps.punt) { s.pn = ps.punt[0]; s.pny = ps.punt[1]; s.i20 = ps.punt[5] || 0; }
    if (ps.kr) { s.kr = ps.kr[0]; s.kry = ps.kr[1]; }
    if (ps.pr) { s.pr = ps.pr[0]; s.pry = ps.pr[1]; }
    for (const k in s) if (s[k] == null || Number.isNaN(s[k])) delete s[k];
    return s;
  }
  DY.canStartToday = () => { const F = root.SITE_AUTO && root.SITE_AUTO.football; return !!(root.DY_TODAY && F && (F.schedule || []).some(x => x.result)); };
  // real-life season-ending injuries, applied to Start Today dynasties when injuries are on
  // game logs for the user's school from real season totals: the totals are real, the split across the real games is an estimate (flagged est)
  DY.deriveLogs = (t, done) => {
    const g = G(), hsh = str => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 16; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); h ^= h >>> 16; return h >>> 0; };
    const mine = done.filter(x => x.h === t.id || x.a === t.id).sort((a, b) => a.wk - b.wk);
    const SKIP = { gp: 1, sn: 1, rlg: 1, rclg: 1, fglg: 1, t: 1 };
    const cap = { pc: 'pa', fgm: 'fga', xpm: 'xpa' };
    t.roster.map(DY.P).forEach(p => {
      p.gl = (p.gl || []).filter(x => x.y !== g.season);
      const s = p.s; if (!s || !(s.gp > 0) || !mine.length) return;
      const gp = Math.min(s.gp, mine.length);
      let play = mine.map((x, i) => ({ x, i, k: hsh(p.n + '|' + x.wk) })).sort((a, b) => a.k - b.k).slice(0, gp).sort((a, b) => a.i - b.i);
      const wt = play.map(q => 0.45 + (hsh(p.n + '#' + q.x.wk) % 1000) / 1000 * 1.1);
      const lines = play.map(() => ({}));
      const alloc = (key, capKey) => {
        const tot = s[key] | 0; if (!tot) return;
        const sum = wt.reduce((a, b) => a + b, 0), raw = wt.map(w => tot * w / sum), got = raw.map(Math.floor);
        let rem = tot - got.reduce((a, b) => a + b, 0);
        raw.map((v, i) => [v - got[i], i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (rem > 0) { got[i]++; rem--; } });
        if (capKey) for (let i = 0; i < got.length; i++) { const c = lines[i][capKey] || 0; while (got[i] > c) { const j = got.findIndex((v, jj) => jj !== i && v < (lines[jj][capKey] || 0)); if (j < 0) break; got[i]--; got[j]++; } }
        got.forEach((v, i) => { if (v) lines[i][key] = v; });
      };
      const keys = Object.keys(s).filter(k => !SKIP[k] && typeof s[k] === 'number');
      keys.filter(k => !cap[k]).forEach(k => alloc(k, null));
      Object.keys(cap).forEach(k => alloc(k, cap[k]));
      play.forEach((q, i) => {
        const x = q.x, home = x.h === t.id, o = DY.T(home ? x.a : x.h), won = home ? x.res.h > x.res.a : x.res.a > x.res.h;
        p.gl.push({ y: g.season, w: x.wk, o: o ? o.abbr : '?', h: home, l: lines[i], r: won ? 'W' : 'L', sc: (home ? x.res.h : x.res.a) + '-' + (home ? x.res.a : x.res.h), real: true, est: true });
      });
    });
  };
  DY.TODAY_OUT = [['Tyree Weathersby', 'left knee'], ['Wendell Moe Jr.', 'lower leg'], ['Dylan Lewis', 'foot'], ['Edrees Farooq', 'knee'], ['Ethan Davis', 'knee'], ['Joakim Dodson', 'leg'], ['Jaedon Harmon', 'knee'], ['Jadais Richard', 'upper body']];
  DY.startToday = () => {
    const g = G(), TD = root.DY_TODAY, F = root.SITE_AUTO && root.SITE_AUTO.football;
    if (!DY.canStartToday()) return 'The current-season data is not available.';
    const played = F.schedule.filter(x => x.result);
    const lastWk = DY.weekOfDate(g.season, played[played.length - 1].date);
    const ut = DY.tnT(), me = DY.userT(), real = {};
    played.forEach(x => { const o = DY.byName(x.opp); if (o) real[o.id] = x; });
    if (DY.autoCamp) DY.autoCamp();
    DY.startSeason();
    const sim0 = {};
    // play the weeks that already happened
    let guard = 0;
    while (g.phase === 'season' && g.week <= lastWk && guard++ < 20) {
      const my = DY.userGames(g.week)[0];
      if (my && !my.res && my.h !== ut.id && my.a !== ut.id) DY.simGame(my);
      const ug = G().sched.find(x => x.wk === g.week && (x.h === ut.id || x.a === ut.id));
      if (ug && !ug.res) {
        DY.simGame(ug);
        const o = ug.h === ut.id ? ug.a : ug.h, rx = real[o];
        if (rx) {
          const home = ug.h === ut.id, simWon = home ? ug.res.h > ug.res.a : ug.res.a > ug.res.h, realWon = rx.result === 'W';
          ug.res = home ? { h: rx.us, a: rx.them, ot: 0 } : { h: rx.them, a: rx.us, ot: 0 };
          ug.real = true; ug.box = null;
          if (simWon !== realWon) { const sr = g.series && g.series[DY.T(o).name]; if (sr) { if (realWon) { sr.w++; sr.l--; sr.streak = 1; } else { sr.l++; sr.w--; sr.streak = -1; } } }
        }
      }
      DY.finishWeek();
    }
    // the real 2026 results: every game already played takes its real final score
    const R26 = g.sched.some(x => x.rr);
    if (R26) g.sched.forEach(x => { if (x.rr && x.res && x.wk <= lastWk && !x.post) { x.res = { h: x.rr[0], a: x.rr[1], ot: 0 }; x.real = true; x.box = null; } });
    // match every team's record to the real one: flip simulated CPU results where it helps, then set the records
    const done = g.sched.filter(x => x.res && x.wk <= lastWk && !x.post);
    if (R26) {
      // records come straight from the real results (the schedule is the real one now)
      g.teams.forEach(t => {
        let w = 0, l = 0, cw = 0, cl = 0, pf = 0, pa = 0;
        done.forEach(x => { if (x.h !== t.id && x.a !== t.id) return; const home = x.h === t.id, won = home ? x.res.h > x.res.a : x.res.a > x.res.h; won ? w++ : l++; if (x.conf) won ? cw++ : cl++; pf += home ? x.res.h : x.res.a; pa += home ? x.res.a : x.res.h; });
        t.elo += (w - t.w) * 28;                       // strength follows the real season: a team that really won more than we simulated gets stronger
        Object.assign(t, { w, l, cw, cl, pf, pa });
      });
    }
    // the standings are only used if they cover every week that was just played; stale standings would stamp old records over newer results
    const stale = R26 || DY.weekOfDate(g.season, TD.asOf) < lastWk;
    const tgt = {}, cur = {};
    g.teams.forEach(t => { const r = stale ? null : TD.rec[t.name]; if (!r) return; const [o, c] = r.split('|'); const [w, l] = o.split('-').map(Number), [cw, cl] = c.split('-').map(Number); tgt[t.id] = { w, l, cw, cl }; cur[t.id] = 0; sim0[t.id] = t.w; });
    done.forEach(x => { const w = x.res.h > x.res.a ? x.h : x.a; if (cur[w] != null) cur[w]++; });
    for (let pass = 0; pass < 40 && !R26; pass++) {
      DY.shuffle(done.slice()).forEach(x => {
        if (x.real || x.h === ut.id || x.a === ut.id) return;
        const w = x.res.h > x.res.a ? x.h : x.a, l = w === x.h ? x.a : x.h;
        const ew = cur[w] != null && tgt[w] ? cur[w] - tgt[w].w : 0, el = cur[l] != null && tgt[l] ? cur[l] - tgt[l].w : 0;
        if (ew > 0 && el < 0) { x.res = { h: x.res.a, a: x.res.h, ot: x.res.ot }; cur[w]--; cur[l]++; if (x.box) x.box = null; }
      });
    }
    if (!R26) g.teams.forEach(t => {
      const r = tgt[t.id]; if (!r) return;
      // strength follows the real season: a team that really won more than we simulated gets stronger
      t.elo += (r.w - sim0[t.id]) * 28;
      Object.assign(t, r);
      // the record shown must agree with the results on the schedule: the real record is the target, but if the generated schedule has a different number of games (byes fall differently) the schedule wins
      let sw = 0, sl = 0; done.forEach(x => { if (x.h !== t.id && x.a !== t.id) return; ((x.res.h > x.res.a) === (x.h === t.id)) ? sw++ : sl++; });
      if (sw !== r.w || sw + sl !== r.w + r.l) { t.w = sw; t.l = sl; t.cw = Math.min(r.cw, sw); t.cl = Math.min(r.cl, sl); }
      t.pf = 0; t.pa = 0;
    });
    if (!R26) done.forEach(x => { const H = DY.T(x.h), A = DY.T(x.a); if (H && H.pf != null) { H.pf += x.res.h; H.pa += x.res.a; } if (A && A.pf != null) { A.pf += x.res.a; A.pa += x.res.h; } });
    // the real AP poll
    const ap = (F.team && F.team.apTop25) || [];
    if (ap.length) {
      const ranked = ap.map(([, n]) => DY.byName(n) || g.teams.find(t => t.name.replace(/State$/, 'St.') === n)).filter(t => t && t.fbs !== false && g.teams.includes(t));
      const rest = g.teams.filter(t => !ranked.includes(t)).sort((a, b) => DY.apKey(b) - DY.apKey(a));
      g.polls.ap = ranked.concat(rest).slice(0, 25).map((t, i) => ({ t: t.id, pts: Math.round(1550 - i * 58), fp: 0, prev: null, rec: t.w + '-' + t.l }));
      g.teams.forEach(t => { t.ap = null; }); g.polls.ap.forEach((x, i) => { DY.T(x.t).ap = i + 1; });
    }
    // Tennessee: real season stats and real game logs from the box scores; other teams' players keep simulated stats
    const PS = F.playerStats || {};
    ut.roster.map(DY.P).forEach(p => { p.gl = (p.gl || []).filter(x => x.y !== g.season); p.s = PS[p.n] ? realSeason(PS[p.n]) : null; });
    played.forEach(x => {
      const b = F.box && F.box[x.opp]; if (!b || !b.players || !b.players.TENN) return;
      const lines = {};
      for (const cat in b.players.TENN) { const f = BOXMAP[cat]; if (!f) continue; b.players.TENN[cat].rows.forEach(r => { (lines[r[0]] = lines[r[0]] || {}); f(lines[r[0]], r); }); }
      const o = DY.byName(x.opp), wk = DY.weekOfDate(g.season, x.date);
      for (const n in lines) {
        const p = ut.roster.map(DY.P).find(q => q.n === n); if (!p) continue;
        (p.gl = p.gl || []).push({ y: g.season, w: wk, o: o ? o.abbr : x.opp, h: x.site === 'H', l: lines[n], r: x.result, sc: x.us + '-' + x.them, real: true });
        if (p.s) p.s.gp = (p.s.gp || 0) + 1; else p.s = Object.assign({ gp: 1 }, {});
      }
    });
    // every other team: real 2026 season stats so far (Sports-Reference), matched by name
    const RS = root.DY_TODAY_STATS;
    if (RS) {
      const nk = s0 => String(s0 || '').toLowerCase().replace(/\b(jr|sr|ii|iii|iv|v)\b\.?/g, '').replace(/[^a-z]/g, '');
      g.teams.forEach(t => { if (t.id === ut.id) return; const T0 = RS[t.name]; if (!T0) return; t.roster.map(DY.P).forEach(p => { const st = T0[nk(p.n)]; p.s = st ? Object.assign({}, st) : null; }); });
    }
    if (R26 && me.id !== ut.id) DY.deriveLogs(me, done);
    // Tennessee players who are out for the year in real life (injuries setting on)
    const out = [];
    if (g.settings.injuries !== false) {
      const nk2 = s0 => String(s0 || '').toLowerCase().replace(/\b(jr|sr|ii|iii|iv)\b\.?/g, '').replace(/[^a-z]/g, '');
      (DY.TODAY_OUT || []).forEach(([n, what]) => { const p = ut.roster.map(DY.P).find(q => nk2(q.n) === nk2(n)); if (p) { p.inj = { wks: 30, what, season: true }; out.push(p); } });
    }
    // records and news start clean: the real record book, then the first headline of your tenure
    DY.initRecords();
    g.news = [];
    // the 2027 class as it stands today: every real commit is with his school, everyone else is open
    const tc = DY.todayClass && DY.todayClass();
    if (tc) DY.news('commit', `The 2027 class: ${tc.committed} real commits, ${tc.open} still uncommitted`, `${tc.mine ? 'Your class starts with ' + tc.mine + ' real commits. ' : ''}Recruiting is open: the uncommitted players can go anywhere, and commits can still flip.`);
    g.startToday = { asOf: TD.asOf, week: lastWk, src: TD.source };
    if (out.length && DY.isTN()) DY.news('injury', `${out.length} Vols are out for the season`, out.map(p => `${p.n} (${p.pos}, ${p.inj.what})`).join(', ') + '.');
    DY.news('poll', `You take over ${me.name} at ${me.w}-${me.l} (${me.cw}-${me.cl} ${me.conf})`, `${DY.isTN() ? 'The Vols are' : me.name + ' is'} ${me.ap ? 'No. ' + me.ap + ' in the AP poll' : 'unranked'} with ${DY.userGames().filter(x => !x.res && x.wk > lastWk).length} regular-season games left. Records, scores and player stats are real through ${DY.dateStr(new Date(played[played.length - 1].date + 'T12:00:00Z'))}.`);
    return null;
  };
  DY.simGame = x => { const GM = DY.startGame(x, false); DY.playFull(GM); DY.bankGame(x, GM); return GM; };

  /* ---------- the week ---------- */
  // after the user's game (if any) is played: everyone else plays, then injuries heal, recruiting and polls move
  DY.finishWeek = () => {
    const g = G(), w = g.week;
    const pend = DY.weekGames(w).filter(x => !x.res);
    pend.forEach(x => DY.simGame(x));
    DY.clearFcs();
    DY.healWeek();
    if (DY.recruitWeek) DY.recruitWeek(w);
    g.teams.forEach(t => DY.refreshDepth(t));
    if (DY.moralePush) DY.moralePush(DY.userT());
    if (DY.moraleTick) DY.moraleTick();
    DY.updatePolls(w);
    DY.weekNews(w);
    g.week++;
    if (g.week > DY.LAST_WK) {
      // every conference crowns its champion in a title game: a champion's season is always its 13th game
      { g.phase = 'ccg'; DY.setupCCG(); }
    }
  };
  DY.healWeek = () => { const g = G(); g.teams.forEach(t => t.roster.forEach(id => { const p = DY.P(id); if (p.inj) { p.inj.wks--; if (p.inj.wks <= 0) p.inj = null; } })); };
  DY.startSeason = () => {
    const g = G();
    if (g.phase !== 'preseason') return;
    if (DY.preview) DY.preview();   // lock in the preseason outlook before kickoff
    g.phase = 'season'; g.week = Math.min(...g.sched.map(x => x.wk));
    // no user game in Week 0: play everyone else's Week 0 games now, then open on Week 1
    if (g.week < 1 && !DY.userGames(g.week).length) { g.sched.filter(x => x.wk < 1 && !x.res).forEach(x => DY.simGame(x)); g.week = 1; }
  };
  DY.weekLabel = () => {
    const g = G();
    if (g.phase === 'preseason') return `${g.season} preseason`;
    if (g.phase === 'season') return `${g.season} · Week ${g.week} · ${DY.dateStr(DY.weekDate(g.season, g.week))}`;
    if (g.phase === 'ccg') return `${g.season} · Championship Week`;
    if (g.phase === 'post') return `${g.season} · ${g.post.label || 'Postseason'}`;
    if (g.phase === 'offseason') return `${g.season} offseason · ${DY.OFF_LABEL ? DY.OFF_LABEL[g.off.stage] : g.off.stage}`;
    return String(g.season);
  };

  /* ---------- standings ---------- */
  DY.standings = conf => {
    const ts = G().teams.filter(t => t.conf === conf);
    const h2h = (a, b) => { const x = G().sched.find(y => y.res && y.conf && ((y.h === a.id && y.a === b.id) || (y.h === b.id && y.a === a.id))); if (!x) return 0; const aw = (x.h === a.id) === (x.res.h > x.res.a); return aw ? -1 : 1; };
    return ts.sort((a, b) => {
      const pa = a.cw / Math.max(1, a.cw + a.cl), pb = b.cw / Math.max(1, b.cw + b.cl);
      if (pb !== pa) return pb - pa;
      if (b.cw !== a.cw) return b.cw - a.cw;
      const hh = h2h(a, b); if (hh) return hh;
      const oa = a.w / Math.max(1, a.w + a.l), ob = b.w / Math.max(1, b.w + b.l);
      if (ob !== oa) return ob - oa;
      return (DY.cfpKey ? DY.cfpKey(b) - DY.cfpKey(a) : b.elo - a.elo);
    });
  };

  /* ---------- polls ---------- */
  function lossPen(t) {
    let pen = 0, win = 0;
    G().sched.concat(G().post && G().post.games || []).forEach(x => {
      if (!x.res || (x.h !== t.id && x.a !== t.id)) return;
      const me = x.h === t.id, o = DY.T(me ? x.a : x.h), w = me ? x.res.h > x.res.a : x.res.a > x.res.h;
      const oe = o.fbs ? o.elo : 1250, mar = Math.abs(x.res.h - x.res.a);
      if (w) win += o.fbs ? 10 + clamp((oe - 1450) / 9, 0, 26) + Math.min(mar, 28) / 7 : 1;
      else pen += (74 - clamp((oe - 1520) / 5, 0, 42) + Math.min(mar, 28) / 3 + (o.fbs ? 0 : 60)) * (x.post === 'ccg' ? 0.3 : 1);
    });
    return { pen, win };
  }
  DY.apKey = t => {
    const g = G(), lp = lossPen(t), gp = t.w + t.l;
    const pre = t.preElo + (t.prestige - 70) * 2.2;
    const wPre = clamp(1 - gp / 7, 0.12, 1);
    const g6 = DY.P4.includes(t.conf) || t.abbr === 'ND' ? 0 : -48;
    return pre * wPre + (t.elo + lp.win - lp.pen) * (1 - wPre) + g6 - lp.pen * 0.35 * wPre;
  };
  // resume numbers the committee weighs. Reference teams are fixed from the current ratings: a "typical top-12 team" for strength of record,
  // the 30th and 50th best teams for quality wins and bad losses
  let refCache = { k: '', v: null };
  function refs() {
    const g = G(); let k = g.season + ':'; let n = 0; g.teams.forEach(t => { n += t.w + t.l; }); k += n;
    if (refCache.k === k) return refCache.v;
    const e = g.teams.filter(t => !t.dorm && t.fbs).map(t => t.elo).sort((a, b) => b - a);
    refCache = { k, v: { ref: e[11] || 1650, q30: e[29] || 1560, b50: e[49] || 1520 } }; return refCache.v;
  }
  DY.cfpMetrics = t => {
    const R = refs(); const m = { w: 0, l: 0, ew: 0, rw: 0, rl: 0, qw: 0, bl: 0 };
    DY.teamGames(t.id).forEach(x => { if (!x.res) return; const me = x.h === t.id, o = DY.T(me ? x.a : x.h), w = me ? x.res.h > x.res.a : x.res.a > x.res.h, oe = o.fbs ? o.elo : 1250;
      m.ew += 1 / (1 + Math.pow(10, (oe - R.ref) / 400)); if (w) m.w++; else m.l++;
      const r = DY.apRank(o.id); if (r && r <= 25) { if (w) m.rw++; else m.rl++; }
      if (w && o.fbs && o.elo >= R.q30) m.qw++;
      if (!w && (!o.fbs || o.elo < R.b50)) m.bl++; });
    m.sor = m.w - m.ew; m.sos = avgOppElo(t); return m;
  };
  DY.cfpKey = (t, final) => {
    const lp = lossPen(t), g = G();
    let top = 0;
    DY.teamGames(t.id).forEach(x => { if (!x.res) return; const me = x.h === t.id, o = me ? x.a : x.h, w = me ? x.res.h > x.res.a : x.res.a > x.res.h; const r = DY.apRank(o); if (w && r && r <= 25) top += r <= 10 ? 26 : 16; });
    const sos = avgOppElo(t);
    const g6 = DY.P4.includes(t.conf) || t.abbr === 'ND' ? 0 : -70;
    const mm = DY.cfpMetrics(t);
    // strength of record (wins above what a typical top-12 team would win against this schedule) and bad losses sit on top of the game-by-game credit
    return t.elo * 0.5 + lp.win * 0.8 - lp.pen * 1.05 + top + (sos - 1500) * 0.3 + mm.sor * 9 + mm.qw * 4 - mm.bl * 18 + g6 + (final && t.champ === g.season ? 34 : 0);
  };
  function avgOppElo(t) { const os = DY.teamGames(t.id).filter(x => x.res).map(x => DY.T(DY.oppOf(x, t.id))).map(o => o.fbs ? o.elo : 1250); return os.length ? os.reduce((a, b) => a + b, 0) / os.length : 1500; }
  DY.sos = avgOppElo;
  DY.preseasonPoll = () => {
    const g = G();
    const ranked = g.teams.filter(t => !t.dorm).sort((a, b) => DY.apKey(b) - DY.apKey(a));
    setPoll(ranked, 0);
  };
  function setPoll(ranked, wk) {
    const g = G(), prev = {}; (g.polls.ap || []).forEach((x, i) => prev[x.t] = i + 1);
    g.polls.ap = ranked.slice(0, 25).map((t, i) => ({ t: t.id, pts: Math.round(1550 - i * 58 - (i ? rr(0, 30) : 0)), fp: i === 0 ? ri(38, 62) : i === 1 ? ri(0, 8) : 0, prev: prev[t.id] || null, rec: t.w + '-' + t.l }));
    g.teams.forEach(t => { t.ap = null; }); g.polls.ap.forEach((x, i) => { DY.T(x.t).ap = i + 1; });
    g.polls.hist[g.season + '-' + wk] = g.polls.ap.map(x => x.t);
  }
  // the Group of 6 Top 25: only G6 and independents (no Power 4, no Notre Dame), ranked by the same strength formula as the AP poll
  DY.g6Poll = (peek) => {
    const g = G(), prev = {}; (g.polls.g6 || []).forEach((x, i) => prev[x.t] = i + 1);
    const rows = g.teams.filter(t => !t.dorm && t.fbs !== false && !DY.P4.includes(t.conf) && t.abbr !== 'ND').sort((a, b) => DY.apKey(b) - DY.apKey(a)).slice(0, 25).map(t => ({ t: t.id, prev: prev[t.id] || null }));
    if (!peek) g.polls.g6 = rows;
    return rows;
  };
  DY.apRank = tid => { const t = G().teams[tid]; return t && t.ap || null; };
  DY.cfpRank = tid => { const c = G().polls.cfp; if (!c) return null; const i = c.findIndex(x => x.t === tid); return i >= 0 ? i + 1 : null; };
  DY.updatePolls = wk => {
    const g = G();
    setPoll(g.teams.filter(t => !t.dorm).sort((a, b) => DY.apKey(b) - DY.apKey(a)), wk);
    DY.g6Poll();
    if (DY.CFP_WEEKS.includes(wk) || wk === 14) {
      const prev = {}; (g.polls.cfp || []).forEach((x, i) => prev[x.t] = i + 1);
      const fb = g.teams.filter(t => !t.dorm), M = {}; fb.forEach(t => { M[t.id] = DY.cfpMetrics(t); });
      const rk = k => { const o = fb.filter(t => t.fbs).sort((a, b) => M[b.id][k] - M[a.id][k]); const r = {}; o.forEach((t, i) => { r[t.id] = i + 1; }); return r; }, sosR = rk('sos'), sorR = rk('sor');
      g.polls.cfp = fb.sort((a, b) => DY.cfpKey(b, wk === 14) - DY.cfpKey(a, wk === 14)).slice(0, 25).map(t => { const m = M[t.id]; return { t: t.id, prev: prev[t.id] || null, rec: t.w + '-' + t.l, sos: sosR[t.id] || null, sor: sorR[t.id] || null, rw: m.rw, rl: m.rl, qw: m.qw, bl: m.bl }; });
      g.polls.cfpWeek = wk;
      if (wk === DY.CFP_WEEKS[0]) DY.news('poll', `First College Football Playoff rankings are out`, `${g.polls.cfp.slice(0, 4).map((x, i) => (i + 1) + '. ' + tname(x.t)).join(', ')}. ${DY.UN()} is ${DY.cfpRank(g.user) ? 'No. ' + DY.cfpRank(g.user) : 'outside the top 25'}.`);
    }
  };

  /* ---------- conference championship week ---------- */
  DY.setupCCG = () => {
    const g = G(), games = [];
    for (const conf in DY.CONF_GAMES) {
      const st = DY.standings(conf);
      if (DY.NOCCG && DY.NOCCG.includes(conf)) { if (st[0]) { st[0].champ = g.season; st[0].confChamp = (st[0].confChamp || 0) + 1; } continue; }   // no title game that year: the regular-season leader
      if (st.length < 4) continue;
      const [a, b] = st;
      games.push({ id: g.season + '-ccg-' + conf, wk: 14, h: a.id, a: b.id, conf: false, neutral: true, post: 'ccg', ccg: conf, title: `${DY.CONF_NAME[conf]} Championship`, res: null });
    }
    g.post = { label: 'Championship Week', games, stage: 'ccg', rounds: [], bowls: [], seeds: [] };
  };
  DY.finishCCG = () => {
    const g = G();
    g.post.games.filter(x => x.post === 'ccg' && !x.res).forEach(x => DY.simGame(x));
    g.post.games.filter(x => x.post === 'ccg').forEach(x => { const w = x.res.h > x.res.a ? x.h : x.a; DY.T(w).champ = g.season; DY.T(w).confChamp = (DY.T(w).confChamp || 0) + 1; });
    DY.clearFcs(); DY.healWeek();
    // independents and conferences too small for a title game: best record wins
    g.teams.forEach(t => DY.refreshDepth(t));
    DY.updatePolls(14);
    DY.selection();
  };

  /* ---------- the playoff ---------- */
  DY.selection = () => {
    const g = G(), size = DY.cfpSize();
    const cfp = g.polls.cfp.map(x => DY.T(x.t));
    const all = g.teams.filter(t => !t.dorm).sort((a, b) => DY.cfpKey(b, true) - DY.cfpKey(a, true));
    const champs = all.filter(t => t.champ === g.season);
    const p4c = champs.filter(t => DY.P4.includes(t.conf));
    let g6c = champs.filter(t => !DY.P4.includes(t.conf) && t.abbr !== 'ND').slice(0, 1);
    // optional G6 + independents 24-team playoff: the user's G6 champion may choose it over the CFP (the CPU always takes the CFP)
    const g6on = DY.g6On();
    if (g6on && g6c.length && g6c[0].id === g.user && g.settings.g6pref === 'g6') g6c = [];
    // 12 and 24: conference champions get in; 2, 4 and 8: the committee's top teams, period
    const field = size >= 12 ? [...new Set([...p4c, ...g6c])] : [];
    const g6skip = g6on && g.settings.g6pref === 'g6' ? new Set([g.user]) : new Set();
    for (const t of all) { if (field.length >= size) break; if (!field.includes(t) && !g6skip.has(t.id)) field.push(t); }
    field.sort((a, b) => all.indexOf(a) - all.indexOf(b));
    const autoIds = size >= 12 ? [...new Set([...p4c, ...g6c])].map(t => t.id) : [];
    const atLarge = field.filter(t => !autoIds.includes(t.id)), out = all.filter(t => !field.includes(t));
    g.post = { label: 'Selection Day', stage: 'selection', size, seeds: field.map(t => t.id), games: g.post.games, rounds: [], bowls: [], seen: false, autos: autoIds,
      bubble: { lastIn: atLarge.slice(-3).map(t => t.id), firstOut: out.slice(0, 4).map(t => t.id) }, rank: Object.fromEntries(all.slice(0, 40).map((t, i) => [t.id, i + 1])) };
    // bowls for the rest of the bowl-eligible teams
    const g6pre = g6on ? DY.g6Seeds(field, all) : null;     // teams in the G6 playoff do not also play a bowl
    const elig = all.filter(t => t.w >= 6 && !field.includes(t) && !(g6pre && g6pre.S.includes(t.id)));
    const bowls = [], used = new Set();
    // two- and four-team playoffs: the New Year's Six bowls that are not semifinals take the next-best teams
    const semis = size === 4 ? [['Rose Bowl', 'Sugar Bowl'], ['Orange Bowl', 'Cotton Bowl'], ['Fiesta Bowl', 'Peach Bowl']][(((g.season - 2014) % 3) + 3) % 3] : [];
    g.post.semis = semis;
    const names = (size <= 4 ? DY.NY6.filter(n => !semis.includes(n)) : []).concat(DY.BOWLS).map(n => DY.eraBowl ? DY.eraBowl(n, g.season) : n).filter(Boolean);
    names.forEach(name => {   // in prestige order; `elig` is already in committee order
      const a = elig.find(t => !used.has(t.id)); if (!a) return; used.add(a.id);
      const b = elig.find(t => !used.has(t.id) && t.conf !== a.conf) || elig.find(t => !used.has(t.id)); if (!b) return; used.add(b.id);
      bowls.push({ id: g.season + '-bowl-' + bowls.length, wk: 15, h: a.id, a: b.id, neutral: true, post: 'bowl', title: name, res: null });
    });
    g.post.bowls = bowls;
    const inField = field.findIndex(t => t.id === g.user);
    DY.news('cfp', `Selection Day: ${size}-team playoff field set`, `No. 1 seed ${field[0].name}. ${inField >= 0 ? `${DY.UN()} is the No. ${inField + 1} seed.` : `${DY.UN()} is not in the field${bowls.find(x => x.h === g.user || x.a === g.user) ? ' and is headed to the ' + bowls.find(x => x.h === g.user || x.a === g.user).title : ''}.`}`);
    g.phase = 'post';
    DY.buildRound();
    if (g6on) DY.runG6(field, all, g6pre);
  };
  DY.g6On = () => { const g = G(), v = g.settings.g6po; return v === 'always' || (v === 'on' && g.season >= 2027); };
  // the G6 + independents 24-team playoff, played out alongside the CFP (seeds 1-8 get byes; the same bracket as the 24-team CFP)
  // the 24 G6 seeds: every G6 conference champion (the user's included), then the best of the rest, seeded by committee order; Notre Dame is P4-only
  DY.g6Seeds = (field, all) => {
    const g = G(), isG6 = t => !DY.P4.includes(t.conf) && t.abbr !== 'ND';
    const champs = all.filter(t => isG6(t) && !field.includes(t) && t.champ === g.season);
    const rest = all.filter(t => isG6(t) && !field.includes(t) && !champs.includes(t));
    const S = champs.concat(rest).slice(0, 24).sort((a, b) => all.indexOf(a) - all.indexOf(b)).map(t => t.id);
    return S.length < 24 ? null : { S, autos: champs.map(t => t.id) };
  };
  DY.runG6 = (field, all, pre) => {
    const g = G(), sd0 = pre || DY.g6Seeds(field, all); if (!sd0) return;
    g.post.g6 = { seeds: sd0.S, rounds: [], cur: [], champ: null, autos: sd0.autos };
    DY.buildG6();     // played round by round on the same weeks as the CFP (see finishRound), never in the background
  };
  // one round at a time, alongside the CFP, so the user's G6 games are played like any other playoff game
  DY.buildG6 = () => {
    const g = G(), Q = g.post.g6, S = Q.seeds, r = Q.rounds.length, win = x => x.res.h > x.res.a ? x.h : x.a;
    const prev = r ? Q.rounds[r - 1].map(win) : [];
    const mk = (a, b, name, campus) => { const h = S.indexOf(a) <= S.indexOf(b) ? a : b; return { id: g.season + '-g6-' + r + '-' + a, wk: 15 + r, h, a: h === a ? b : a, neutral: !campus, post: 'g6', title: name + ' (G6)', res: null }; };
    let games = [];
    if (r === 0) games = [[15, 16], [8, 23], [12, 19], [11, 20], [14, 17], [9, 22], [13, 18], [10, 21]].map(([a, b]) => mk(S[a], S[b], 'G6 First Round', true));
    else if (r === 1) games = [0, 7, 3, 4, 1, 6, 2, 5].map((seed, i) => mk(S[seed], prev[i], 'G6 Second Round', true));
    else { const nm = ['', '', 'G6 Quarterfinal', 'G6 Semifinal', 'G6 Championship'][r]; for (let i = 0; i < prev.length; i += 2) games.push(mk(prev[i], prev[i + 1], nm, false)); }
    Q.cur = games;
  };
  // sim what is left of the current G6 round, store it, build the next; true when the G6 bracket is finished
  DY.advanceG6 = (force) => {
    const g = G(), Q = g.post && g.post.g6; if (!Q || Q.champ != null) return true;
    const win = x => x.res.h > x.res.a ? x.h : x.a;
    const mine = Q.cur.find(x => !x.res && (x.h === g.user || x.a === g.user));
    if (mine && !force) return false;
    Q.cur.filter(x => !x.res).forEach(x => DY.simGame(x));
    Q.rounds.push(Q.cur);
    if (Q.cur.length === 1) { Q.champ = win(Q.cur[0]); DY.T(Q.champ).g6t = (DY.T(Q.champ).g6t || 0) + 1; DY.news('cfp', `${tname(Q.champ)} wins the Group of 6 playoff`, `Champions of the 24-team G6 and independents playoff.`); Q.cur = []; return true; }
    DY.buildG6(); return true;
  };
  // the next round's games from the seeds and winners so far
  const winnerOf = x => x.res.h > x.res.a ? x.h : x.a;
  DY.buildRound = () => {
    const g = G(), P = g.post, S = P.seeds, n = P.size, r = P.rounds.length;
    let games = [];
    const site = (a, b, campus, name) => { const sa = S.indexOf(a), sb = S.indexOf(b); const h = sa <= sb ? a : b, aw = h === a ? b : a; return { id: g.season + '-cfp-' + r + '-' + games.length, wk: 15 + r, h, a: aw, neutral: !campus, post: 'cfp', round: r, title: name, res: null }; };
    const prevW = r ? P.rounds[r - 1].map(winnerOf) : [];
    if (n === 2) {
      if (r === 0) games = [site(S[0], S[1], false, g.season < 1998 ? 'National Championship Game' : g.season < 2014 ? 'BCS National Championship' : 'CFP National Championship')];
    } else if (n === 4) {
      if (r === 0) { const b = P.semis && P.semis.length ? P.semis : DY.shuffle(DY.NY6).slice(0, 2); games = [[0, 3], [1, 2]].map(([a, c], i) => site(S[a], S[c], false, b[i] + ' (CFP Semifinal)')); }
      else if (r === 1) games = [site(prevW[0], prevW[1], false, 'CFP National Championship')];
    } else if (n === 8) {
      if (r === 0) games = [[0, 7], [3, 4], [1, 6], [2, 5]].map(([a, c]) => site(S[a], S[c], true, 'CFP Quarterfinal'));
      else if (r === 1) games = [[0, 1], [2, 3]].map(([a, c], i) => site(prevW[a], prevW[c], false, (i ? 'Cotton Bowl' : 'Orange Bowl') + ' (CFP Semifinal)'));
      else if (r === 2) games = [site(prevW[0], prevW[1], false, 'CFP National Championship')];
    } else if (n === 12) {
      if (r === 0) games = [[4, 11], [7, 8], [5, 10], [6, 9]].map(([a, b]) => site(S[a], S[b], true, 'CFP First Round'));
      else if (r === 1) { const bowls = DY.shuffle(DY.NY6.filter(x => !/Orange|Cotton/.test(x))).slice(0, 4); games = [[0, 1], [3, 0], [2, 3], [1, 2]].map(([seed, gi], i) => site(S[seed], prevW[gi], false, bowls[i] + ' (CFP Quarterfinal)')); }
      else if (r === 2) games = [[0, 1], [2, 3]].map(([a, b], i) => site(prevW[a], prevW[b], false, (i ? 'Cotton Bowl' : 'Orange Bowl') + ' (CFP Semifinal)'));
      else if (r === 3) games = [site(prevW[0], prevW[1], false, 'CFP National Championship')];
    } else {
      // first round 9-24 at the higher seed; second round at seeds 1-8 (1 vs 16/17, 8 vs 9/24, 4 vs 13/20, 5 vs 12/21, ...)
      if (r === 0) games = [[15, 16], [8, 23], [12, 19], [11, 20], [14, 17], [9, 22], [13, 18], [10, 21]].map(([a, b]) => site(S[a], S[b], true, 'CFP First Round'));
      else if (r === 1) games = [0, 7, 3, 4, 1, 6, 2, 5].map((seed, i) => site(S[seed], prevW[i], true, 'CFP Second Round'));
      else if (r === 2) { const bowls = DY.shuffle(DY.NY6.filter(x => !/Orange|Cotton/.test(x))).slice(0, 4); games = [[0, 1], [2, 3], [4, 5], [6, 7]].map(([a, b], i) => site(prevW[a], prevW[b], false, bowls[i] + ' (CFP Quarterfinal)')); }
      else if (r === 3) games = [[0, 1], [2, 3]].map(([a, b], i) => site(prevW[a], prevW[b], false, (i ? 'Cotton Bowl' : 'Orange Bowl') + ' (CFP Semifinal)'));
      else if (r === 4) games = [site(prevW[0], prevW[1], false, 'CFP National Championship')];
    }
    P.cur = games; P.label = games[0] ? games[0].title.replace(/^.*\(|\)$/g, '').replace(/^(Rose|Sugar|Orange|Cotton|Fiesta|Peach) Bowl /, '') : 'Done';
    if (games[0] && /National Championship/.test(games[0].title)) P.label = 'National Championship';
    P.stage = 'cfp';
  };
  DY.postUserGame = () => {
    const g = G(), P = g.post; if (!P) return null;
    if (P.stage === 'ccg') return P.games.find(x => !x.res && (x.h === g.user || x.a === g.user)) || null;
    if (P.stage === 'cfp') {
      const cg = (P.cur || []).find(x => !x.res && (x.h === g.user || x.a === g.user));
      if (cg) return cg;
      // the user's bowl is played alongside the first playoff round
      if (P.rounds.length === 0) { const bg = P.bowls.find(x => !x.res && (x.h === g.user || x.a === g.user)); if (bg) return bg; }
    }
    if (P.g6 && P.g6.champ == null) { const q = (P.g6.cur || []).find(x => !x.res && (x.h === g.user || x.a === g.user)); if (q) return q; }
    return null;
  };
  DY.finishRound = () => {
    const g = G(), P = g.post; P.seen = true;
    if (P.rounds.length === 0) P.bowls.filter(x => !x.res).forEach(x => DY.simGame(x));
    if (!P.waitG6) { P.cur.filter(x => !x.res).forEach(x => DY.simGame(x)); }
    DY.clearFcs(); DY.healWeek();
    if (!P.waitG6) P.rounds.push(P.cur);
    const last = P.waitG6 || P.cur.length === 1;
    if (P.g6 && P.g6.champ == null) {          // the G6 bracket moves exactly one round with the CFP (never ahead, never auto-finished)
      DY.advanceG6();
      if (last && P.g6.champ == null) { P.waitG6 = true; P.cur = []; g.teams.forEach(t => DY.refreshDepth(t)); return; }   // the CFP is over but the G6 bracket has a round left: it is played next
    }
    P.waitG6 = false;
    if (last) {
      const fin = P.rounds[P.rounds.length - 1][0], champ = winnerOf(fin);
      DY.T(champ).natl = (DY.T(champ).natl || 0) + 1; P.champ = champ;
      DY.news('cfp', `${tname(champ)} wins the national championship`, `${tname(champ)} beat ${tname(fin.h === champ ? fin.a : fin.h)} ${Math.max(fin.res.h, fin.res.a)}-${Math.min(fin.res.h, fin.res.a)}.`);
      g.teams.forEach(t => DY.refreshDepth(t));
      DY.finalPoll();
      DY.seasonEnd();
      return;
    }
    g.teams.forEach(t => DY.refreshDepth(t));
    DY.buildRound();
  };
  DY.finalPoll = () => {
    const g = G(), P = g.post;
    const order = g.teams.slice().sort((a, b) => DY.apKey(b) - DY.apKey(a) + (b.id === P.champ ? 1e6 : 0) - (a.id === P.champ ? 1e6 : 0));
    // playoff finalists and semifinalists stay near the top
    const deep = {}; P.rounds.forEach((rd, i) => rd.forEach(x => { deep[x.h] = Math.max(deep[x.h] || 0, i + 1); deep[x.a] = Math.max(deep[x.a] || 0, i + 1); }));
    order.sort((a, b) => (DY.apKey(b) + (deep[b.id] || 0) * 30 + (b.id === P.champ ? 1e6 : 0)) - (DY.apKey(a) + (deep[a.id] || 0) * 30 + (a.id === P.champ ? 1e6 : 0)));
    setPoll(order, 99);
  };

  /* ---------- end of season: awards, history, records ---------- */
  DY.seasonEnd = () => {
    const g = G(), ut = DY.userT();
    DY.awards();
    const P = g.post;
    const ug = DY.teamGames(ut.id).filter(x => x.res);
    let finish = 'No bowl';
    const cfpG = P.rounds.flat().filter(x => x.h === ut.id || x.a === ut.id);
    if (P.champ === ut.id) finish = 'National champions';
    else if (cfpG.length) { const lastG = cfpG[cfpG.length - 1]; finish = 'Lost ' + lastG.title.replace(/ \(CFP /, ' (').replace('CFP ', 'CFP '); }
    else { const b = P.bowls.find(x => x.h === ut.id || x.a === ut.id); if (b) finish = ((b.h === ut.id) === (b.res.h > b.res.a) ? 'Won ' : 'Lost ') + b.title; }
    const ccg = (P.games || []).find(x => x.post === 'ccg' && (x.h === ut.id || x.a === ut.id));
    const entry = { y: g.season, team: ut.name, w: ut.w, l: ut.l, cw: ut.cw, cl: ut.cl, ap: DY.apRank(ut.id), cfpSeed: P.seeds.indexOf(ut.id) + 1 || null, finish, sec: ut.champ === g.season, ccg: !!ccg,
      champ: tname(P.champ), heis: g.awards[g.season] && g.awards[g.season].heis ? g.awards[g.season].heis.n : null, recRank: g.recruit && g.recruit.classRank || null,
      games: ug.map(x => ({ w: x.wk, o: DY.T(DY.oppOf(x)).abbr, on: tname(DY.oppOf(x)), h: x.h === ut.id, n: x.neutral, us: x.h === ut.id ? x.res.h : x.res.a, th: x.h === ut.id ? x.res.a : x.res.h, t: x.title || null, ot: x.res.ot })) };
    { const o = DY.teamOvr(ut); entry.ovr = o.ovr; entry.off = o.off; entry.def = o.def; entry.aa = ((g.awards[g.season] || {}).aa1 || []).map(DY.P).filter(p => p && p.t === ut.id).map(p => p.n);
      entry.top = ut.roster.map(DY.P).filter(Boolean).sort((a, b) => b.ovr - a.ovr).slice(0, 22).map(p => ({ id: p.id, n: p.n, pos: p.pos, ovr: p.ovr, yr: p.yr, st: Object.assign({}, p.s || {}) })); }
    g.hist.push(entry);
    g.coach.w += ut.w; g.coach.l += ut.l;
    g.teams.forEach(t => t.hist.push({ y: g.season, w: t.w, l: t.l, ap: t.ap, champ: t.champ === g.season }));
    DY.coachStatsSeason();
    DY.updateRecordsSeason();
    g.phase = 'offseason';
    if (DY.startOffseason) DY.startOffseason();
  };

  /* ---------- awards ---------- */
  const fmt = (s, k) => (s && s[k]) || 0;
  DY.awardScore = (p, t) => {
    const s = p.s || {}; if ((s.gp || 0) < 6) return -1;
    const tw = t ? t.w : 6, ovr = p.ovr;
    switch (p.pos) {
      case 'QB': return fmt(s, 'py') / 22 + fmt(s, 'ptd') * 4 - fmt(s, 'pi') * 3 + fmt(s, 'ry') / 12 + fmt(s, 'rtd') * 5 + tw * 3 + ovr * 0.3;
      case 'RB': return fmt(s, 'ry') / 10 + fmt(s, 'rtd') * 6 + fmt(s, 'rcy') / 14 + tw * 1.5 + ovr * 0.3;
      case 'WR': return fmt(s, 'rcy') / 10 + fmt(s, 'rctd') * 6 + fmt(s, 'rc') * 0.6 + ovr * 0.3;
      case 'TE': return fmt(s, 'rcy') / 9 + fmt(s, 'rctd') * 6 + ovr * 0.6;
      case 'OT': case 'IOL': return ovr * 1.25 + tw * 1.5 + (s.gp || 0) * 0.6;
      case 'EDGE': case 'DT': return fmt(s, 'sck') * 6 + fmt(s, 'tfl') * 3 + fmt(s, 'tk') * 0.5 + fmt(s, 'ff') * 4 + ovr * (p.pos === 'DT' ? 0.8 : 0.5);
      case 'LB': return fmt(s, 'tk') * 0.9 + fmt(s, 'tfl') * 2.5 + fmt(s, 'sck') * 4 + fmt(s, 'int') * 6 + ovr * 0.4;
      case 'CB': case 'S': return fmt(s, 'int') * 9 + fmt(s, 'pd') * 3 + fmt(s, 'tk') * 0.5 + fmt(s, 'dtd') * 8 + ovr * 0.5;
      case 'K': return (s.fga || 0) < 8 ? -1 : fmt(s, 'fgm') * 4 - (fmt(s, 'fga') - fmt(s, 'fgm')) * 3 + fmt(s, 'fglg') / 3 + fmt(s, 'xpm') * 0.3 + ovr * 0.4;
      case 'P': return (s.pn || 0) < 15 ? -1 : (fmt(s, 'pny') / s.pn - 40) * 6 + fmt(s, 'i20') * 1.5 + ovr * 0.3;
      default: return -1;
    }
  };
  const AA_SLOTS = [['QB', 1], ['RB', 2], ['WR', 3], ['TE', 1], ['OT', 2], ['IOL', 3], ['EDGE', 2], ['DT', 2], ['LB', 3], ['CB', 2], ['S', 2], ['K', 1], ['P', 1]];
  DY.AWARD_NAME = { HEIS: 'Heisman Trophy', HEISF: 'Heisman finalist', AA1: 'All-American 1st team', AA2: 'All-American 2nd team', FRAA: 'Freshman All-American', SEC1: 'All-SEC 1st team', SEC2: 'All-SEC 2nd team',
    SECO: 'SEC Offensive Player of the Year', SECD: 'SEC Defensive Player of the Year', SECF: 'SEC Freshman of the Year', OBRIEN: 'Davey O\'Brien Award', WALKER: 'Doak Walker Award',
    BILET: 'Biletnikoff Award', MACKEY: 'Mackey Award', OUTLAND: 'Outland Trophy', BEDNARIK: 'Bednarik Award', BUTKUS: 'Butkus Award', THORPE: 'Thorpe Award', GROZA: 'Lou Groza Award', GUY: 'Ray Guy Award', JET: 'Jet Award (Returner of the Year)' };
  DY.awards = () => {
    const g = G(), y = g.season, A = g.awards[y] = { aa1: [], aa2: [], fraa: [], sec1: [], sec2: [] };
    const all = [];
    g.teams.forEach(t => t.roster.forEach(id => { const p = DY.P(id); const sc = DY.awardScore(p, t); if (sc > 0) all.push({ p, t, sc }); }));
    const give = (p, code) => { p.aw.push({ y, a: code }); };
    const team = (pool, used) => { const out = []; AA_SLOTS.forEach(([pos, n]) => { pool.filter(x => x.p.pos === pos && !used.has(x.p.id)).sort((a, b) => b.sc - a.sc).slice(0, n).forEach(x => { out.push(x.p.id); used.add(x.p.id); }); }); return out; };
    const u1 = new Set(); A.aa1 = team(all, u1); A.aa2 = team(all, u1);
    const fr = all.filter(x => x.p.yr === 1); A.fraa = team(fr, new Set());
    const sec = all.filter(x => x.t.conf === 'SEC'), us = new Set(); A.sec1 = team(sec, us); A.sec2 = team(sec, us);
    A.aa1.forEach(id => give(DY.P(id), 'AA1')); A.aa2.forEach(id => give(DY.P(id), 'AA2')); A.fraa.forEach(id => give(DY.P(id), 'FRAA'));
    A.sec1.forEach(id => give(DY.P(id), 'SEC1')); A.sec2.forEach(id => give(DY.P(id), 'SEC2'));
    // Heisman: quarterbacks and backs on winning teams, with a nod to the playoff
    const hs = all.map(x => ({ x, h: x.sc * ({ QB: 1, RB: 0.92, WR: 0.82, TE: 0.5 }[x.p.pos] || 0.4) + (x.t.ap && x.t.ap <= 4 ? 18 : x.t.ap && x.t.ap <= 12 ? 9 : 0) + (x.t.w - 8) * 5 })).sort((a, b) => b.h - a.h);
    A.heisF = hs.slice(0, 4).map(z => z.x.p.id);
    const H = hs[0].x.p; A.heis = { id: H.id, n: H.n, t: H.t, pos: H.pos };
    give(H, 'HEIS'); A.heisF.slice(1).forEach(id => give(DY.P(id), 'HEISF'));
    const best = (f, code, key) => { const z = all.filter(f).sort((a, b) => b.sc - a.sc)[0]; if (z) { A[key] = z.p.id; give(z.p, code); } };
    best(x => x.p.pos === 'QB', 'OBRIEN', 'obrien'); best(x => x.p.pos === 'RB', 'WALKER', 'walker'); best(x => x.p.pos === 'WR', 'BILET', 'bilet');
    best(x => x.p.pos === 'TE', 'MACKEY', 'mackey'); best(x => x.p.pos === 'OT' || x.p.pos === 'IOL' || x.p.pos === 'DT', 'OUTLAND', 'outland');
    best(x => DY.SIDE(x.p.pos) === 'D', 'BEDNARIK', 'bednarik'); best(x => x.p.pos === 'LB', 'BUTKUS', 'butkus'); best(x => x.p.pos === 'CB' || x.p.pos === 'S', 'THORPE', 'thorpe');
    // Jet Award: best returner in the country, on return touchdowns first, then yards and volume
    const rsc = p => { const s = p.s || {}; return (s.kr || 0) + (s.pr || 0) >= 6 ? (s.rttd || 0) * 60 + ((s.kry || 0) + (s.pry || 0)) / 8 + ((s.kr || 0) + (s.pr || 0)) * 0.5 : 0; };
    const jall = []; g.teams.filter(t => t.fbs !== false).forEach(t => t.roster.forEach(id => { const p = DY.P(id); if (p) jall.push({ p, t }); }));
    const jet = jall.map(x => ({ x, r: rsc(x.p) })).filter(z => z.r > 0).sort((a, b) => b.r - a.r)[0];
    if (jet) { A.jet = jet.x.p.id; give(jet.x.p, 'JET'); }
    best(x => x.p.pos === 'K', 'GROZA', 'groza'); best(x => x.p.pos === 'P', 'GUY', 'guy');
    best(x => x.t.conf === 'SEC' && DY.SIDE(x.p.pos) === 'O' && x.p.pos !== 'OT' && x.p.pos !== 'IOL', 'SECO', 'seco');
    best(x => x.t.conf === 'SEC' && DY.SIDE(x.p.pos) === 'D', 'SECD', 'secd');
    best(x => x.t.conf === 'SEC' && x.p.yr === 1, 'SECF', 'secf');
    const ut = DY.userT(), mine = g.teams[g.user].roster.map(DY.P).filter(p => p.aw.some(a => a.y === y));
    DY.news('awards', `${H.n} (${tname(H.t)}) wins the Heisman Trophy`, `${H.pos}. ${DY.UN()} honorees: ${mine.length ? mine.map(p => p.n + ' (' + p.aw.filter(a => a.y === y).map(a => a.a).join(', ') + ')').join('; ') : 'none'}.`, { pid: H.id });
  };

  /* ---------- program records (seeded with the real UT record book) ---------- */
  const REC_MAP = { 'Passing yards': 'py', 'Passing TDs': 'ptd', 'Rushing yards': 'ry', 'Rushing TDs': 'rtd', 'Receptions': 'rc', 'Receiving yards': 'rcy', 'Receiving TDs': 'rctd', 'Tackles': 'tk', 'Sacks': 'sck', 'Interceptions': 'int', 'Field goals': 'fgm', 'Return TDs': 'rttd' };
  DY.REC_MAP = REC_MAP;
  DY.initRecords = () => {
    const g = G(), R = root.SITE && root.SITE.footballRecords;
    g.rec = { game: {}, season: {}, career: {} };
    // another school: its record book starts blank and fills in as your players set marks
    if (!DY.isTN()) { for (const scope of ['game', 'season', 'career']) for (const name in REC_MAP) g.rec[scope][REC_MAP[name]] = { v: 0, n: '—', y: '', note: '', real: true, blank: true }; return; }
    for (const scope of ['game', 'season', 'career']) (R && R[scope] || []).forEach(r => { const k = REC_MAP[r[0]]; if (k) g.rec[scope][k] = { v: r[2], n: r[1], y: r[3], note: r[4] || '', real: true }; });
    DY.fillRecords();
  };
  // a new job mid-dynasty: the new school's book is rebuilt from everything this dynasty has recorded for it since the start (its own players, whoever coached them)
  DY.seedRecords = () => {
    const g = G(); if (!g.rec) return; DY.fillRecords();
    const ab = DY.userT().abbr, y0 = g.startSeason, players = Object.values(g.P).filter(p => p && p.car);
    for (const scope of ['game', 'season', 'career']) for (const name in REC_MAP) {
      const k = REC_MAP[name], cur = g.rec[scope][k]; let best = null;
      players.forEach(p => {
        const rows = Object.entries(p.car).filter(([y, c]) => +y >= y0 && c.t === ab && !c.real);
        if (scope === 'season') { rows.forEach(([y, c]) => { if ((c[k] || 0) > (best ? best.v : 0)) best = { v: c[k], n: p.n, y: String(y), pid: p.id }; }); if (p.s && p.t === g.user && (p.s[k] || 0) > (best ? best.v : 0)) best = { v: p.s[k], n: p.n, y: String(g.season), pid: p.id }; }
        else if (scope === 'career') { let v = 0, ys = []; rows.forEach(([y, c]) => { v += c[k] || 0; ys.push(+y); }); if (p.s && p.t === g.user) { v += p.s[k] || 0; ys.push(g.season); } if (v > (best ? best.v : 0)) best = { v, n: p.n, y: Math.min(...ys) + '–' + Math.max(...ys), pid: p.id }; }
        else (p.gl || []).forEach(x => { const l = x.l || {}; if (x.y >= y0 && !x.real && p.car[x.y] && p.car[x.y].t === ab && (l[k] || 0) > (best ? best.v : 0)) best = { v: l[k], n: p.n, y: String(x.y), pid: p.id, note: (x.h ? 'vs. ' : 'at ') + x.o }; });
      });
      if (best && (!cur || best.v > cur.v)) g.rec[scope][k] = Object.assign({ note: '' }, best);
    }
  };
  // records with no real mark (return TDs) start at zero; also upgrades older saves
  // historical dynasties: marks set before 1990 (Spiva's 547 tackles, say) can never be reached, so once a season has been played they are replaced by the best from a player in this dynasty
  DY.REC_CUT = 1990;
  DY.replaceOldRecords = () => {
    const g = G(); if (!g.rec || !g.hx || !DY.isTN() || g.season <= g.startSeason) return;
    g.fx = g.fx || {}; if (g.fx.recPre1) return; g.fx.recPre1 = 1;
    const ab = DY.userT().abbr, y0 = g.startSeason, players = Object.values(g.P).filter(p => p && p.car);
    const lastYr = r => { const m = String(r.y || '').match(/\d{4}/g); return m ? Math.max(...m.map(Number)) : null; };
    const blank = () => ({ v: 0, n: '—', y: '', note: '', real: true, blank: true });
    for (const scope of ['game', 'season', 'career']) for (const name in REC_MAP) {
      const k = REC_MAP[name], r = g.rec[scope][k]; if (!r || r.pid || r.blank) continue;
      const yr = lastYr(r); if (yr == null || yr >= DY.REC_CUT) continue;
      let best = null;
      players.forEach(p => {
        const rows = Object.entries(p.car).filter(([y, c]) => +y >= y0 && c.t === ab && !c.real);
        if (scope === 'season') { rows.forEach(([y, c]) => { if ((c[k] || 0) > (best ? best.v : 0)) best = { v: c[k], n: p.n, y: String(y), pid: p.id }; }); if (p.s && p.t === g.user && (p.s[k] || 0) > (best ? best.v : 0)) best = { v: p.s[k], n: p.n, y: String(g.season), pid: p.id }; }
        else if (scope === 'career') { let v = 0, ys = []; rows.forEach(([y, c]) => { v += c[k] || 0; ys.push(+y); }); if (p.s && p.t === g.user) { v += p.s[k] || 0; ys.push(g.season); } if (v > (best ? best.v : 0)) best = { v, n: p.n, y: Math.min(...ys) + '–' + Math.max(...ys), pid: p.id }; }
        else (p.gl || []).forEach(x => { const l = x.l || {}; if (x.y >= y0 && !x.real && (l[k] || 0) > (best ? best.v : 0)) best = { v: l[k], n: p.n, y: String(x.y), pid: p.id, note: (x.h ? 'vs. ' : 'at ') + x.o }; });
      });
      g.rec[scope][k] = best ? Object.assign({ note: '' }, best) : blank();
    }
  };
  DY.fillRecords = () => { const g = G(); if (!g.rec) return; DY.replaceOldRecords(); for (const scope of ['game', 'season', 'career']) for (const name in REC_MAP) { const k = REC_MAP[name]; if (!g.rec[scope][k]) g.rec[scope][k] = { v: 0, n: '—', y: '', note: '', real: true, blank: true }; } };
  DY.checkRecords = (GM, x) => {
    const g = G(); DY.fillRecords();
    for (const id in GM.ps) {
      const p = DY.P(+id); if (!p || p.t !== g.user) continue; const l = GM.ps[id];
      for (const name in REC_MAP) {
        const k = REC_MAP[name], sv = p.s && p.s[k], cs = g.rec.season[k];
        if (sv && cs && sv > cs.v && cs.pid !== p.id) { g.rec.season[k] = { v: sv, n: p.n, y: String(g.season), pid: p.id, prev: cs.n }; DY.news('record', `${p.n} breaks ${DY.UN()}'s season record`, `${sv} ${name.toLowerCase()} and counting, passing ${cs.n} (${cs.v}).`, { pid: p.id }); }
        else if (sv && cs && cs.pid === p.id && sv > cs.v) cs.v = sv;
        const cv = DY.careerTotal(p, k, true), cc = g.rec.career[k];
        if (cv && cc && cv > cc.v && cc.pid !== p.id) { g.rec.career[k] = { v: cv, n: p.n, y: (p.firstY || g.season) + '–' + g.season, pid: p.id, prev: cc.n }; DY.news('record', `${p.n} is ${DY.UN()}'s all-time leader in ${name.toLowerCase()}`, `${cv} career ${name.toLowerCase()}, passing ${cc.n} (${cc.v}).`, { pid: p.id }); if (!cc.blank) GM.recBroke = (GM.recBroke || []).concat(`${p.n}: ${DY.UN()}'s career ${name.toLowerCase()} record (${cv})`); }
        else if (cv && cc && cc.pid === p.id && cv > cc.v) cc.v = cv;
      }
      for (const name in REC_MAP) { const k = REC_MAP[name], cur = g.rec.game[k]; if (l[k] && cur && l[k] > cur.v) { g.rec.game[k] = { v: l[k], n: p.n, y: String(g.season), note: 'vs. ' + DY.T(DY.oppOf(x)).name, pid: p.id, prev: cur.n }; DY.news('record', `${p.n} sets a ${DY.UN()} single-game record`, `${l[k]} ${name.toLowerCase()} against ${DY.T(DY.oppOf(x)).name}, passing ${cur.n} (${cur.v}).`, { pid: p.id }); } }
    }
  };
  DY.updateRecordsSeason = () => {
    const g = G(), ut = DY.userT(); DY.fillRecords();
    DY.natSeason();
    ut.roster.map(DY.P).forEach(p => {
      for (const name in REC_MAP) {
        const k = REC_MAP[name];
        const v = p.s && p.s[k], cur = g.rec.season[k];
        if (v && cur && cur.pid === p.id) { if (v > cur.v) cur.v = v; }
        else if (v && cur && v > cur.v) { g.rec.season[k] = { v, n: p.n, y: String(g.season), pid: p.id, prev: cur.n }; DY.news('record', `${p.n} breaks a ${DY.UN()} season record`, `${v} ${name.toLowerCase()}, passing ${cur.n} (${cur.v}).`, { pid: p.id }); }
        const cv = DY.careerTotal(p, k, true), cc = g.rec.career[k];
        if (cv && cc && cc.pid === p.id) { if (cv > cc.v) { cc.v = cv; cc.y = (p.firstY || g.season) + '–' + g.season; } }
        else if (cv && cc && cv > cc.v) { g.rec.career[k] = { v: cv, n: p.n, y: (p.firstY || g.season) + '–' + g.season, pid: p.id, prev: cc.n }; }
      }
    });
  };
  /* ---------- national (FBS) record book: the real marks as of the year you are in, updated when anyone in the dynasty breaks one ---------- */
  // national records: who holds each FBS mark among every player on every team in this dynasty (game, season, career)
  const NAT_KEYS = ['py', 'pc', 'ptd', 'ry', 'rtd', 'rc', 'rcy', 'rctd', 'tk', 'tfl', 'sck', 'int', 'pd', 'ff', 'dtd', 'fgm', 'kry', 'pry', 'rttd'];
  DY.NAT_LABEL = { py: 'Passing yards', ptd: 'Passing TDs', ry: 'Rushing yards', rtd: 'Rushing TDs', rc: 'Receptions', rcy: 'Receiving yards', rctd: 'Receiving TDs', sck: 'Sacks', int: 'Interceptions', tk: 'Tackles', rttd: 'Return TDs', pc: 'Completions', tfl: 'Tackles for loss', pd: 'Passes defended', ff: 'Forced fumbles', dtd: 'Defensive TDs', fgm: 'Field goals made', kry: 'Kick return yards', pry: 'Punt return yards' };
  const teamName = (g, ab) => { const t = g.teams.find(q => q.abbr === ab); return t ? t.name : ab || ''; };
  // built from every player's season rows and game logs, then kept current as games and seasons are played
  DY.natBuild = () => {
    const g = G(), y0 = g.startSeason || g.season, N = { game: {}, season: {}, career: {}, v: 2 };
    for (const sc of ['game', 'season', 'career']) NAT_KEYS.forEach(k => { N[sc][k] = { v: 0, n: '—', t: '', y: '', note: '' }; });
    const put = (sc, k, v, p, y, t, note) => { const c = N[sc][k]; if (v > c.v) N[sc][k] = { v, n: p.n, t: teamName(g, t), y: String(y), pid: p.id, note: note || '' }; };
    Object.values(g.P || {}).forEach(p => {
      if (!p || !p.car) return;
      const tot = {}, yrs = {}, last = {};
      for (const y in p.car) { const c = p.car[y]; if (c.real || +y < y0) continue;
        NAT_KEYS.forEach(k => { const v = c[k] || 0; if (!v) return; put('season', k, v, p, y, c.t); tot[k] = (tot[k] || 0) + v; (yrs[k] = yrs[k] || []).push(+y); }); last.t = c.t; }
      if (p.s && p.t != null) NAT_KEYS.forEach(k => { const v = p.s[k] || 0; if (!v) return; put('season', k, v, p, g.season, DY.T(p.t).abbr); tot[k] = (tot[k] || 0) + v; (yrs[k] = yrs[k] || []).push(g.season); last.t = DY.T(p.t).abbr; });
      NAT_KEYS.forEach(k => { if (tot[k]) put('career', k, tot[k], p, Math.min(...yrs[k]) + '–' + Math.max(...yrs[k]), last.t); });
      (p.gl || []).forEach(x => { if (x.real || x.y < y0) return; NAT_KEYS.forEach(k => { const v = (x.l || {})[k] || 0; if (v) put('game', k, v, p, x.y, p.car[x.y] ? p.car[x.y].t : DY.userT().abbr, (x.h ? 'vs. ' : 'at ') + x.o); }); });
    });
    g.nat = N; return N;
  };
  DY.nat = () => { const g = G(); if (g.nat && g.nat.v === 2) return g.nat; return DY.natBuild(); };
  DY.checkNat = (scope, k, v, p, note, y) => {
    const g = G(), N = DY.nat(), cur = N[scope][k]; if (!cur || !(v > cur.v) || !p) return;
    const t = p.t != null && DY.T(p.t) ? DY.T(p.t).name : '';
    N[scope][k] = { v, n: p.n, t, y: String(y || g.season), pid: p.id, prev: cur.v ? cur.n : undefined, note: note || '' };
    if (cur.v) DY.news('record', `NATIONAL RECORD: ${p.n} (${t}) sets the ${scope === 'game' ? 'single-game' : scope} FBS mark in ${DY.NAT_LABEL[k].toLowerCase()}`, `${v}, passing ${cur.n} (${cur.v}, ${cur.y}).`, { pid: p.id });
  };
  // every game played, by any two teams
  DY.natGame = (GM, x) => {
    for (const id in GM.ps) { const p = DY.P(+id), l = GM.ps[id]; if (!p || +id < 0 || p.t == null) continue; const opp = DY.T(p.t === x.h ? x.a : x.h);
      NAT_KEYS.forEach(k => { if (l[k]) DY.checkNat('game', k, l[k], p, (p.t === x.h ? 'vs. ' : 'at ') + (opp ? opp.abbr : '')); }); }
  };
  DY.natSeason = () => {
    const g = G();
    g.teams.filter(t => t.fbs).forEach(t => t.roster.forEach(id => { const p = DY.P(id); if (!p) return; NAT_KEYS.forEach(k => { if (p.s && p.s[k]) DY.checkNat('season', k, p.s[k], p); const cv = DY.careerTotal(p, k, true); if (cv) DY.checkNat('career', k, cv, p, '', (p.firstY || g.season) + '–' + g.season); }); }));
  };
  DY.careerTotal = (p, k, incl) => { let v = 0; for (const y in p.car) v += p.car[y][k] || 0; if (incl && p.s) v += p.s[k] || 0; return v; };

  /* ---------- news ---------- */
  DY.news = (type, h, b, extra) => { const g = G(); if (type === 'record' && /— \(0\)|passing — /.test(b || '')) return; g.news.unshift(Object.assign({ type, h, b, y: g.season, w: g.week, ph: g.phase }, extra || {})); if (g.news.length > 160) g.news.length = 160; };
  DY.weekNews = w => {
    const g = G(), ut = DY.userT();
    // upsets of top-10 teams
    DY.weekGames(w).filter(x => x.res).forEach(x => {
      const hw = x.res.h > x.res.a, L0 = hw ? x.a : x.h, W0 = hw ? x.h : x.a;
      const lr = (g.polls.hist[g.season + '-' + (w - 1)] || g.polls.hist[g.season + '-0'] || []).indexOf(L0) + 1;
      const wr = (g.polls.hist[g.season + '-' + (w - 1)] || []).indexOf(W0) + 1;
      if (lr && lr <= 10 && (!wr || wr > lr + 8) && L0 !== g.user && W0 !== g.user) DY.news('upset', `UPSET: ${wr ? 'No. ' + wr + ' ' : ''}${tname(W0)} knocks off No. ${lr} ${tname(L0)}`, `${tname(W0)} ${Math.max(x.res.h, x.res.a)}, ${tname(L0)} ${Math.min(x.res.h, x.res.a)}.`);
    });
    const r = DY.apRank(ut.id);
    const prev = (g.polls.hist[g.season + '-' + (w - 1)] || []).indexOf(ut.id) + 1;
    if (r !== (prev || null)) DY.news('poll', r ? `${DY.UN()} ${prev ? (r < prev ? 'climbs' : 'slides') + ' to' : 'enters the poll at'} No. ${r}` : `${DY.UN()} drops out of the AP Top 25`, `AP Top 5: ${g.polls.ap.slice(0, 5).map((x, i) => (i + 1) + '. ' + tname(x.t)).join(', ')}.`);
  };

  /* ---------- coaches: real head coaches at the start, season-by-season coach stats and prestige ---------- */
  DY.REAL_COACHES = { 'Georgia': 'Kirby Smart', 'Alabama': 'Kalen DeBoer', 'Texas': 'Steve Sarkisian', 'Ohio State': 'Ryan Day', 'Oregon': 'Dan Lanning', 'Clemson': 'Dabo Swinney', 'Notre Dame': 'Marcus Freeman',
    'Michigan': 'Kyle Whittingham', 'Penn State': 'Matt Campbell', 'LSU': 'Lane Kiffin', 'Ole Miss': 'Pete Golding', 'Oklahoma': 'Brent Venables', 'Texas A&M': 'Mike Elko', 'Tennessee': 'Josh Heupel',
    'Florida': 'Jon Sumrall', 'Auburn': 'Alex Golesh', 'Miami': 'Mario Cristobal', 'USC': 'Lincoln Riley', 'Washington': 'Jedd Fisch', 'Wisconsin': 'Luke Fickell', 'Iowa': 'Kirk Ferentz', 'Nebraska': 'Matt Rhule',
    'Utah': 'Morgan Scalley', 'Arizona State': 'Kenny Dillingham', 'BYU': 'Kalani Sitake', 'Texas Tech': 'Joey McGuire', 'Kansas State': 'Collin Klein', 'Missouri': 'Eli Drinkwitz', 'Vanderbilt': 'Clark Lea',
    'South Carolina': 'Shane Beamer', 'Mississippi State': 'Jeff Lebby', 'Virginia Tech': 'James Franklin', 'Duke': 'Manny Diaz', 'NC State': 'Dave Doeren', 'Louisville': 'Jeff Brohm', 'SMU': 'Rhett Lashlee',
    'Indiana': 'Curt Cignetti', 'Illinois': 'Bret Bielema', 'Minnesota': 'PJ Fleck', 'Northwestern': 'David Braun', 'Boise State': 'Spencer Danielson', 'Kentucky': 'Will Stein', 'Florida State': 'Mike Norvell',
    'Georgia Tech': 'Brent Key', 'Pittsburgh': 'Pat Narduzzi', 'Virginia': 'Tony Elliott', 'Wake Forest': 'Jake Dickert', 'Cincinnati': 'Scott Satterfield', 'Iowa State': 'Matt Campbell', 'Baylor': 'Dave Aranda',
    'TCU': 'Sonny Dykes', 'Kansas': 'Lance Leipold', 'Oklahoma State': 'Mike Gundy', 'West Virginia': 'Rich Rodriguez', 'Colorado': 'Deion Sanders', 'Arizona': 'Brent Brennan', 'UCLA': 'Bob Chesney',
    'Michigan State': 'Jonathan Smith', 'Maryland': 'Mike Locksley', 'Rutgers': 'Greg Schiano', 'Army': 'Jeff Monken', 'Navy': 'Brian Newberry', 'Memphis': 'Ryan Silverfield', 'Tulane': 'Jon Sumrall' };
  DY.csNew = pr => ({ w: 0, l: 0, cw: 0, cl: 0, bw: 0, bl: 0, ct: 0, po: 0, pw: 0, nt: 0, c25: 0, c5: 0, aa: 0, heis: 0, yrs: 0, pr: pr == null ? 45 : pr });
  DY.cs = name => { const g = G(); g.cst = g.cst || {}; return g.cst[name] || (g.cst[name] = DY.csNew()); };
  DY.coachInit = () => {
    const g = G(); g.cst = g.cst || {};
    g.teams.forEach(t => {
      if (t.id !== g.user && !g.hx && g.season >= 2026 && DY.REAL_COACHES[t.name] && !t.coachSet) { t.coach = DY.REAL_COACHES[t.name]; }
      t.coachSet = true;
      if (t.id !== g.user && !g.cst[t.coach]) g.cst[t.coach] = DY.csNew(Math.round(Math.max(20, Math.min(80, 35 + (t.prestige || 50) * 0.5))));
    });
    if (!g.cst[g.coach.name]) {
      const c = g.cst[g.coach.name] = DY.csNew(50);       // an older save: rebuild the user's totals from the season-by-season book
      (g.hist || []).forEach(h => { c.w += h.w || 0; c.l += h.l || 0; c.cw += h.cw || 0; c.cl += h.cl || 0; c.yrs++; if (h.sec) c.ct++; if (h.cfpSeed) c.po++; if (h.finish === 'National champions') c.nt++;
        if (/^Won .*Bowl|^Won /.test(h.finish) && !/CFP|Semifinal|Championship/.test(h.finish)) c.bw++; else if (/^Lost .*Bowl/.test(h.finish) && !/CFP|Semifinal|Quarterfinal|Championship/.test(h.finish)) c.bl++;
        c.pr = Math.round(Math.max(1, Math.min(99, c.pr + ((h.w - 6.5) * 2.4 + (h.sec ? 3 : 0) + (h.cfpSeed ? 4 : 0) + (h.finish === 'National champions' ? 10 : 0)) * 0.5 - (c.pr - 50) * 0.06))); });
    }
  };
  DY.coachClass = R => {
    const g = G(); if (!R || !R.ranks) return;
    R.ranks.forEach((tid, i) => { const t = DY.T(tid); if (!t) return; const c = DY.cs(t.id === g.user ? g.coach.name : t.coach);
      if (i < 25) { c.c25++; t.c25 = (t.c25 || 0) + 1; } if (i < 5) { c.c5++; t.c5 = (t.c5 || 0) + 1; } });
  };
  DY.coachStatsSeason = () => {
    if (!G().cst) DY.coachInit();
    const g = G(), P = g.post, A = g.awards[g.season] || {};
    const aaBy = {}; (A.aa1 || []).forEach(id => { const p = DY.P(id); if (p) aaBy[p.t] = (aaBy[p.t] || 0) + 1; });
    const heisT = A.heis ? A.heis.t : null;
    const cfpW = {}, cfpIn = new Set(P.seeds || []);
    (P.rounds || []).flat().forEach(x => { if (x.res) { const w = x.res.h > x.res.a ? x.h : x.a; cfpW[w] = (cfpW[w] || 0) + 1; } });
    const bowl = {}; (P.bowls || []).forEach(x => { if (x.res) { const w = x.res.h > x.res.a ? x.h : x.a, l = w === x.h ? x.a : x.h; bowl[w] = 'W'; bowl[l] = 'L'; } });
    g.teams.forEach(t => { if (t.dorm) return;
      const name = t.id === g.user ? g.coach.name : t.coach, c = DY.cs(name);
      const natl = P.champ === t.id, conf = t.champ === g.season, pw = cfpW[t.id] || 0, ap = DY.apRank(t.id);
      const e = { y: g.season, w: t.w, l: t.l, cw: t.cw, cl: t.cl, ap, conf, natl, cfp: cfpIn.has(t.id), pw, bowl: bowl[t.id] || '', aa: aaBy[t.id] || 0, heis: heisT === t.id ? 1 : 0, coach: name };
      t.hist[t.hist.length - 1] = Object.assign(t.hist[t.hist.length - 1] || {}, e);
      c.w += t.w; c.l += t.l; c.cw += t.cw; c.cl += t.cl; c.yrs++; if (bowl[t.id] === 'W') c.bw++; else if (bowl[t.id] === 'L') c.bl++;
      if (conf) c.ct++; if (e.cfp) c.po++; c.pw += pw; if (natl) c.nt++; c.aa += e.aa; c.heis += e.heis;
      const sc = (t.w - 6.5) * 2.4 + (ap && ap <= 25 ? (26 - ap) * 0.25 : 0) + (conf ? 3 : 0) + (e.cfp ? 4 : 0) + pw * 2 + (natl ? 10 : 0);
      c.pr = Math.round(Math.max(1, Math.min(99, c.pr + sc * 0.5 - (c.pr - 50) * 0.06)));
    });
    try { DY.checkCoachRecords(); } catch (e) { }
  };
  // the real record book before 1990 (retired coaches: major-college career wins and national titles), and who breaks it in this dynasty
  // real coaches' careers (major-college wins, national titles by year). The record book is built for the year the dynasty starts: only seasons before it count
  // (wins are spread evenly over each career, so a mid-career figure is close, not exact)
  DY.COACH_REAL = [
    ['Joe Paterno', 'Penn State', 1966, 2011, 409, [], [[1965, 0], [1989, 249], [2004, 353], [2011, 409]]], ['Bobby Bowden', 'West Virginia, Florida State', 1959, 2009, 377, [1993, 1999]], ['Bear Bryant', 'Kentucky, Texas A&M, Alabama', 1945, 1982, 323, [1961, 1964, 1965, 1973, 1978, 1979]],
    ['Pop Warner', 'Pittsburgh, Stanford, Temple', 1895, 1938, 319, []], ['Amos Alonzo Stagg', 'Chicago, Pacific', 1890, 1946, 314, []], ['Brian Kelly', 'Cincinnati, Notre Dame, LSU', 1991, 2025, 297, []],
    ['Nick Saban', 'LSU, Alabama', 1990, 2023, 292, [2003, 2009, 2011, 2012, 2015, 2017, 2020]], ['Mack Brown', 'North Carolina, Texas', 1983, 2024, 288, [2005]], ['Frank Beamer', 'Virginia Tech', 1981, 2015, 280, []],
    ['Tom Osborne', 'Nebraska', 1973, 1997, 255, [1994, 1995, 1997]], ['Lou Holtz', 'Arkansas, Notre Dame, South Carolina', 1969, 2004, 249, [1988]], ['Woody Hayes', 'Ohio State', 1946, 1978, 238, [1954, 1957, 1961, 1968]],
    ['Bernie Bierman', 'Minnesota', 1932, 1950, 0, [1934, 1935, 1936, 1940, 1941]], ['Frank Leahy', 'Notre Dame', 1941, 1953, 0, [1943, 1946, 1947, 1949]], ['Bud Wilkinson', 'Oklahoma', 1947, 1963, 0, [1950, 1955, 1956]],
    ['Darrell Royal', 'Texas', 1957, 1976, 0, [1963, 1969, 1970]], ['Barry Switzer', 'Oklahoma', 1973, 1988, 0, [1974, 1975, 1985]], ['Urban Meyer', 'Florida, Ohio State', 2001, 2018, 0, [2006, 2008, 2014]],
    ['Dabo Swinney', 'Clemson', 2008, 2025, 0, [2016, 2018]], ['Kirby Smart', 'Georgia', 2016, 2025, 0, [2021, 2022]]];
  DY.coachBook = () => {
    const g = G(), Y = (g.startSeason || g.season) - 1, w = [], nt = [];
    DY.COACH_REAL.forEach(([n, t, f, l, tot, ts, an]) => {
      if (f > Y) return;
      const span = Math.min(Y, l) - f + 1, yrs = l - f + 1;
      let v = tot ? Math.round(tot * Math.min(1, span / yrs)) : 0;
      if (an && tot) { const yy = Math.min(Y, l), i = an.findIndex(a => a[0] >= yy); if (i <= 0) v = an[0][1]; else v = Math.round(an[i - 1][1] + (an[i][1] - an[i - 1][1]) * (yy - an[i - 1][0]) / (an[i][0] - an[i - 1][0])); if (i < 0) v = an[an.length - 1][1]; }
      const yr = f + '–' + (Y >= l ? l : Y);
      if (v > 0) w.push([n, t, v, yr]);
      const c = ts.filter(y => y <= Y).length; if (c > 0) nt.push([n, t, c, yr]);
    });
    return { w: w.sort((a, b) => b[2] - a[2]).slice(0, 6), nt: nt.sort((a, b) => b[2] - a[2]).slice(0, 6), through: Y };
  };
  DY.coachRecords = () => {
    const g = G(), B = DY.coachBoard(), K = DY.coachBook(), out = {};
    [['w', 'Career wins'], ['nt', 'National championships']].forEach(([k, label]) => {
      const sim = B.rows.filter(r => r[k] > 0).map(r => ({ n: r.n, t: r.t, v: r[k], sim: true, y: r.yrs + ' seasons here' }));
      const book = K[k].map(r => ({ n: r[0], t: r[1], v: r[2], y: r[3], sim: false }));
      const rows = book.concat(sim).sort((a, b) => b.v - a.v || (a.sim ? 1 : -1)).slice(0, 8), bv = book[0].v;
      out[k] = { label, rows, bookTop: book[0], broken: g.coachRec && g.coachRec[k] || null, bv, through: K.through };
    });
    return out;
  };
  DY.checkCoachRecords = () => {
    const g = G(), B = DY.coachBoard(); g.coachRec = g.coachRec || {};
    [['w', 'career wins', 'wins'], ['nt', 'national titles', 'titles']].forEach(([k, label, un]) => {
      const K = DY.coachBook()[k][0], cur = g.coachRec[k], bar = cur ? cur.v : K[2], who = cur ? cur.n : K[0];
      const top = B.rows.filter(r => r[k] > bar).sort((a, b) => b[k] - a[k])[0];
      if (top && top.n !== who) { g.coachRec[k] = { n: top.n, t: top.t, v: top[k], y: g.season, prev: who, pv: bar }; DY.news('record', `RECORD: ${top.n} (${top.t}) passes ${who} for the most ${label} in college football history`, `${top[k]} ${un}, past ${bar}.`); }
      else if (top && cur && top.n === who && top[k] > cur.v) cur.v = top[k];
    });
  };
  DY.coachLine = name => { const c = DY.cs(name); return c; };
  DY.coachBoard = () => {
    const g = G(); if (!g.cst) DY.coachInit();
    const uc = DY.cs(g.coach.name); if (uc.w < uc.cw && (g.hist || []).length) { uc.w = g.hist.reduce((a, h) => a + (h.w || 0), 0); uc.l = g.hist.reduce((a, h) => a + (h.l || 0), 0); }
    const rows = []; g.teams.forEach(t => { if (t.dorm) return; const n = t.id === g.user ? g.coach.name : t.coach, c = DY.cs(n); rows.push(Object.assign({ n, t: t.name, tid: t.id }, c)); });
    const pct = c => (c.w + c.l) ? c.w / (c.w + c.l) : 0;
    const cats = [['w', 'Wins', c => c.w, v => v, 1], ['pct', 'Win % (3+ seasons)', pct, v => (v * 100).toFixed(1) + '%', 3], ['cw', 'Conference wins', c => c.cw, v => v, 1], ['ct', 'Conference titles', c => c.ct, v => v, 1], ['nt', 'National titles', c => c.nt, v => v, 1],
      ['po', 'Playoff trips', c => c.po, v => v, 1], ['pw', 'Playoff wins', c => c.pw, v => v, 1], ['bw', 'Bowl wins', c => c.bw, v => v, 1], ['c5', 'Top-5 recruiting classes', c => c.c5, v => v, 1], ['c25', 'Top-25 recruiting classes', c => c.c25, v => v, 1],
      ['aa', 'First-team All-Americans', c => c.aa, v => v, 1], ['heis', 'Heisman winners', c => c.heis, v => v, 1], ['pr', 'Coach prestige', c => c.pr, v => v, 1]];
    return { rows, cats: cats.map(([k, label, f, fmt, min]) => ({ k, label, fmt, f, top: rows.filter(c => (c.yrs >= min || k === 'pr') && f(c) > 0).sort((a, b) => f(b) - f(a) || b.w - a.w).slice(0, 10) })) };
  };
  DY.schoolBests = () => {
    const g = G(), rows = g.teams.filter(t => !t.dorm).map(t => { const h = t.hist || []; const sum = k => h.reduce((a, x) => a + (+x[k] || 0), 0), cnt = k => h.filter(x => x[k]).length;
      return { t, natl: cnt('natl'), heis: sum('heis'), aa: sum('aa'), c5: t.c5 || 0, c25: t.c25 || 0, pw: sum('pw'), wins: sum('w'), conf: cnt('conf'), cfp: cnt('cfp') }; });
    const cats = [['natl', 'National championships'], ['heis', 'Heisman winners'], ['aa', 'First-team All-Americans'], ['c5', 'Top-5 recruiting classes'], ['pw', 'Playoff wins'], ['wins', 'Wins'], ['conf', 'Conference titles'], ['cfp', 'Playoff appearances']];
    return cats.map(([k, label]) => ({ k, label, top: rows.filter(r => r[k] > 0).sort((a, b) => b[k] - a[k] || b.wins - a.wins).slice(0, 3).map(r => ({ t: r.t.id, v: r[k] })) }));
  };
})(typeof window !== 'undefined' ? window : globalThis);
