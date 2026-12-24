// Stage 3 checks for js/models/tChance.js.
import { tChance } from '../../js/models/tChance.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  // Values from the t table: 5 percent for 2.228 (10), 2.042 (30) and 1 percent for 3.169 (10); one degree of freedom: t = 1 gives one half.
  near(tChance({ t: 2.2281, df: 10 }).P, 0.05, 'table', 1e-4); near(tChance({ t: 2.0423, df: 30 }).P, 0.05, 'table', 1e-4); near(tChance({ t: 3.1693, df: 10 }).P, 0.01, 'table', 1e-4); near(tChance({ t: 1, df: 1 }).P, 0.5, 'one degree');
  for (let i = 0; i < runs; i++) {
    const t = rng() * 6; near(tChance({ t, df: 2 }).P, 1 - t / Math.sqrt(2 + t * t), 'two degrees'); near(tChance({ t, df: 1 }).P, 1 - (2 / Math.PI) * Math.atan(t), 'one degree');
    const q = Math.atan(t / 2); near(tChance({ t, df: 4 }).P, 1 - Math.sin(q) * (1 + Math.cos(q) ** 2 / 2), 'four degrees');
  }
  for (const bad of [{ t: -1, df: 3 }, { t: 1, df: 0 }]) { let threw = false; try { tChance(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
