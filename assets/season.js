/* The Vol Index: finished seasons. A finished sport shows its record, final ranking and how far it got.
   window.seasonFinal(key) returns { record, sec, rank, poll, finish } or null while the season is still going.
   A sport's data file can spell it out in "final": { finish, record, sec, rank, poll } (hand-written wins).
   Without one, it is worked out from the schedule once nothing is left to play. */
(function () {
  'use strict';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
  const days = (a, b) => (Date.parse(b + 'T12:00:00Z') - Date.parse(a + 'T12:00:00Z')) / 864e5;
  // NCAA tournament window for each sport (month-day), and the round reached by number of NCAA wins
  const NCAA = {
    volleyball: ['12-01', '12-22', ['NCAA first round', 'NCAA second round', 'NCAA Sweet 16', 'NCAA Elite Eight', 'NCAA Final Four', 'National runner-up', 'National champions']],
    soccer: ['11-10', '12-10', ['NCAA first round', 'NCAA second round', 'NCAA round of 16', 'NCAA quarterfinals', 'College Cup semifinals', 'National runner-up', 'National champions']],
    mbb: ['03-16', '04-10', ['NCAA first round', 'NCAA second round', 'NCAA Sweet 16', 'NCAA Elite Eight', 'NCAA Final Four', 'National runner-up', 'National champions']],
    wbb: ['03-17', '04-10', ['NCAA first round', 'NCAA second round', 'NCAA Sweet 16', 'NCAA Elite Eight', 'NCAA Final Four', 'National runner-up', 'National champions']],
    baseball: ['05-28', '06-30'],
    softball: ['05-14', '06-12'],
  };
  function derive(k, D) {
    const N = NCAA[k]; if (!N || !D.inSeason) return null;
    const t = today(), real = (D.schedule || []).filter(g => g.kind !== 'exh' && g.kind !== 'event');
    if (real.some(g => !g.result && g.date >= t)) return null;
    const played = real.filter(g => g.result); if (!played.length) return null;
    const last = played[played.length - 1], yr = last.date.slice(0, 4), from = `${yr}-${N[0]}`, to = `${yr}-${N[1]}`;
    if (t < from) return null;                                   // conference tournament done, bracket not out yet
    const post = played.filter(g => g.date >= from && g.date <= to);
    // still alive: the last NCAA result was a win and the next game may not be on the schedule yet
    if (t <= to && (!post.length || last.result === 'W' || days(last.date, t) < 4)) return null;
    let finish = 'Did not make the NCAA Tournament';
    if (post.length) {
      const w = post.filter(g => g.result === 'W').length, l = post.filter(g => g.result === 'L').length, end = post[post.length - 1].date.slice(5);
      if (N[2]) finish = N[2][Math.min(w, N[2].length - 1)];
      else if (k === 'baseball') finish = `${end >= '06-11' ? 'College World Series' : end >= '06-04' ? 'NCAA Super Regional' : 'NCAA Regional'} (${w}-${l} in the NCAA Tournament)`;
      else finish = `${end >= '05-27' ? "Women's College World Series" : end >= '05-20' ? 'NCAA Super Regional' : 'NCAA Regional'} (${w}-${l} in the NCAA Tournament)`;
    }
    return { finish };
  }
  window.seasonFinal = function (k) {
    const S = window.SITE || {};
    if (k === 'football') {
      const F = window.fbData ? window.fbData() : S.football;
      if (!F || !F.final) return null;
      const isFinal = /final/i.test(F.team.pollWeek || '');
      return Object.assign({ record: F.team.record, sec: F.team.sec, rank: F.team.ap || 'NR', poll: isFinal ? 'Final AP Top 25' : 'AP Top 25 (final poll due in January)' }, F.final);
    }
    const D = window.sportData ? window.sportData(k) : S[k];
    if (!D) return null;
    const hand = D.final;
    const got = hand || derive(k, D); if (!got) return null;
    const rec = window.sportRecord && window.sportRecord(k), P = D.pollCur;
    return Object.assign({ record: rec ? rec.rec : '', sec: rec ? rec.sec : '', rank: P && P.rank != null ? P.rank : 'NR', poll: P ? P.poll : 'Final poll' }, got);
  };
  // compact: team page headers already show record and ranking, so only say the season is over and how it ended
  window.seasonWrapHtml = function (k, compact) {
    const f = window.seasonFinal(k); if (!f) return '';
    if (compact) return `<div class="seasonwrap sw-line"><b class="sw-tag">Season complete</b> <span>${esc(f.finish)}</span></div>`;
    const rank = typeof f.rank === 'number' ? 'No. ' + f.rank : 'Unranked';
    return `<div class="seasonwrap"><b class="sw-tag">Season complete</b>
      <dl><div><dt>Record</dt><dd>${esc(f.record)}${f.sec ? ` <small>${esc(f.sec)} SEC</small>` : ''}</dd></div>
      <div><dt>Ranking</dt><dd>${rank} <small>${esc(f.poll)}</small></dd></div>
      <div class="sw-wide"><dt>Postseason</dt><dd>${esc(f.finish)}</dd></div></dl></div>`;
  };
})();
