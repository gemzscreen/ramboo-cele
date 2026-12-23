// What the Live Figures page asks of any figure, from its sliders and results alone: read a result as a number,
// follow it over the range of a slider, set a challenge that can be met, and ask what a change will do.
// Pure functions; chance comes in as rng.

const decimals = (step) => (String(step).split('.')[1] || '').length;

// Rounds to the slider's step and keeps every value inside its limits.
export function settle(def, vars) {
  const fit = (v) => Object.fromEntries(Object.entries(def.vars).map(([k, { min, max, step }]) => [k, Number(Math.min(max, Math.max(min, min + Math.round((v[k] - min) / step) * step)).toFixed(decimals(step)))]));
  const once = fit({ ...def.start, ...vars });
  return def.tidy ? def.tidy(once) : once;
}

// The number in a result such as "−60.0 kN", "₱12,002" or "11.1 MPa C"; null for words and pairs.
// Tension marked T counts as negative beside compression marked C.
export function resultNumber(text) {
  const m = /^₱?([−-]?)([\d,]+(?:\.\d+)?)(.*)$/.exec(text.trim());
  if (!m || / (to|and) /.test(m[3])) return null;
  const size = Number(m[2].replace(/,/g, ''));
  return (m[1] ? -1 : 1) * (/ T$/.test(m[3]) ? -1 : 1) * size;
}

export const numbersOf = (def, vars) => def.stats(vars, def.solve(vars)).map(([, text]) => resultNumber(text));

// The results that are numbers now and move with at least one slider.
export function movingResults(def, vars) {
  const now = numbersOf(def, vars);
  const ends = Object.entries(def.vars).flatMap(([k, { min, max }]) => [min, max].map((x) => numbersOf(def, settle(def, { ...vars, [k]: x }))));
  return now.map((x, i) => i).filter((i) => now[i] !== null && ends.some((e) => e[i] !== null && e[i] !== now[i]));
}

// One result over the whole range of one slider, the others held: [x, y] pairs, y null where it is not a number.
export function sweep(def, vars, key, stat, points = 48) {
  const { min, max } = def.vars[key]; const out = [];
  for (let i = 0; i <= points; i++) {
    const v = settle(def, { ...vars, [key]: min + (i * (max - min)) / points });
    if (!out.length || v[key] > out[out.length - 1][0]) out.push([v[key], numbersOf(def, v)[stat]]);
  }
  return out;
}

const pick = (list, rng) => list[Math.floor(rng() * list.length)];
export const TOLERANCE = 0.02;
export const meets = (value, target) => value !== null && Math.abs(value - target) <= TOLERANCE * Math.abs(target) + 1e-9;

// A result to reach. It comes from real slider values (answer), so it can always be met.
export function makeChallenge(def, vars, rng) {
  const now = numbersOf(def, vars);
  for (let i = 0; i < 80; i++) {
    const answer = settle(def, Object.fromEntries(Object.entries(def.vars).map(([k, { min, max }]) => [k, min + rng() * (max - min)])));
    const stats = def.stats(answer, def.solve(answer)); const stat = pick(stats.map((s, j) => j), rng); const target = resultNumber(stats[stat][1]);
    if (target === null || target === 0 || now[stat] === null || Math.abs(target - now[stat]) < 0.12 * Math.max(Math.abs(target), Math.abs(now[stat]))) continue;
    return { stat, label: stats[stat][0], text: stats[stat][1], target, answer };
  }
  return null;
}

// "Raise this, hold the rest: what happens to that?" Sizes are compared, so a sign never decides the answer.
export function makePrediction(def, vars, rng) {
  const now = numbersOf(def, vars); const keys = Object.keys(def.vars);
  for (let i = 0; i < 80; i++) {
    const key = pick(keys, rng); const { min, max } = def.vars[key]; const up = vars[key] + 0.3 * (max - min) <= max && (vars[key] - 0.3 * (max - min) < min || rng() < 0.5);
    const after = settle(def, { ...vars, [key]: vars[key] + (up ? 0.3 : -0.3) * (max - min) });
    if (after[key] === vars[key] || keys.some((k) => k !== key && after[k] !== vars[k])) continue;
    const stat = pick([0, 1, 2, 3], rng); const then = numbersOf(def, after)[stat]; const was = now[stat];
    if (was === null || then === null || was * then < 0) continue;
    const change = Math.abs(then) - Math.abs(was); const size = Math.max(Math.abs(was), Math.abs(then));
    if (change !== 0 && Math.abs(change) < 0.03 * size) continue; // too close to call
    return { key, up, after, stat, label: def.stats(vars, def.solve(vars))[stat][0], before: def.stats(vars, def.solve(vars))[stat][1], later: def.stats(after, def.solve(after))[stat][1], answer: change > 0 ? 'more' : change < 0 ? 'less' : 'same' };
  }
  return null;
}
