/* Case Files: case registry and drawing helpers. Each file in cases/ calls CF.add(case).
   Text can be bilingual two ways: L('English', 'العربية') in place, or an `ar` object that mirrors
   the case's shape (arrays merge by position; null keeps the English entry). */
(function () {
  // A bilingual string.
  const L = (en, ar) => ({ _L: 1, en, ar });
  // Height strip painted on a door frame: 20 units per metre, from 1.5 m to 2.0 m.
  const strip = (x, g) => {
    const a = [['r', x - 1, g - 42, 3.4, 42, '#e9e2c9']];
    for (let cm = 150; cm <= 200; cm += 10) {
      const y = g - (cm / 100) * 20;
      a.push(['l', x - 1, y, x + 2.4, y, '#1b1b1b', 0.5], ['t', x + 3, y + 0.7, (cm / 100).toFixed(1), 1.9, '#e9e2c9']);
    }
    for (let cm = 155; cm <= 195; cm += 10) { const y = g - (cm / 100) * 20; a.push(['l', x - 1, y, x + 0.6, y, '#1b1b1b', 0.3]); }
    return a;
  };
  // A figure swaying on the spot between two times.
  const sway = (x, y, t0, t1, amp, per) => {
    const p = [];
    for (let t = t0, i = 0; t <= t1; t += per, i++) p.push([t, x + (i % 2 ? amp : -amp), y]);
    return p;
  };
  // A figure walking through a list of [time, x] stops on one floor line.
  const walk = (y, stops) => stops.map(s => [s[0], s[1], s[2] == null ? y : s[2]]);

  const pick = (v, lang) => {
    if (Array.isArray(v)) return v.map(x => pick(x, lang));
    if (v && typeof v === 'object') {
      if (v._L) return v[lang] != null ? v[lang] : v.en;
      const o = {};
      for (const k of Object.keys(v)) if (k !== 'ar') o[k] = pick(v[k], lang);
      return o;
    }
    return v;
  };
  const merge = (a, b) => {
    if (b === undefined || b === null) return a;
    if (Array.isArray(a) && Array.isArray(b)) return a.map((x, i) => merge(x, b[i]));
    if (a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(b)) { const o = Object.assign({}, a); for (const k of Object.keys(b)) o[k] = merge(a[k], b[k]); return o; }
    return b;
  };
  const resolve = (c, lang) => {
    let out = pick(c, lang);
    if (lang === 'ar' && c.ar) out = merge(out, pick(c.ar, 'ar'));
    return out;
  };

  const CASES = [];
  const add = c => {
    // Choice answers are checked by position, so a translated option can never break a puzzle.
    const en = pick(c, 'en');
    (c.puzzles || []).forEach((p, i) => {
      if (p.kind === 'spot') { p.ai = p.a; return; }
      if (p.kind !== 'choice') return;
      const e = en.puzzles[i];
      p.ai = typeof p.a === 'number' ? p.a : e.opts.indexOf(e.ans[0]);
      if (p.ai < 0) console.warn('Case ' + c.id + ': answer of ' + p.id + ' is not one of its options');
    });
    CASES.push(c);
  };
  // Attach an Arabic overlay to a case added earlier.
  const ar = (id, o) => { const c = CASES.find(x => x.id === id); if (c) c.ar = o; else console.warn('No case ' + id); };
  window.CF = { L, strip, sway, walk, add, ar, resolve, CASES };
})();
