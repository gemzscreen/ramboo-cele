// Stage 3 checks for js/models/columnDowels.js.
import { columnDowels } from '../../js/models/columnDowels.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 mm, 28 and 415: 376.45 against 356.9; 589.3; 376.45 + 80 + 32 + 75 = 563.45
  const h = columnDowels({ db: 20, fc: 28, fy: 415, dm: 16, cc: 75 });
  near(h.ldc, 376.45261511719025, 'ldc', 1e-05); near(h.lap, 589.3, 'lap', 1e-05); near(h.T, 563.4526151171902, 'T', 1e-05);
  near(columnDowels({ db: 32, fc: 28, fy: 415, dm: 16, cc: 75 }).T, (0.24 * 415 * 32) / Math.sqrt(28) + 160 + 32 + 75, 'bend of a 32 mm bar');
  for (let i = 0; i < runs; i++) {
    const v = { db: u(16, 32), fc: u(21, 50), fy: u(275, 420), dm: u(12, 20), cc: 75 }; let r; try { r = columnDowels(v); } catch { continue; }
    const root = Math.sqrt(v.fc); if (root < 0.24 / 0.043) near(r.ldc, Math.max(200, r.a), 'the first formula governs in weaker concrete'); else near(r.ldc, Math.max(200, r.b), 'the second governs in stronger concrete');
  }
  for (const bad of [{ db: 20, fc: 28, fy: 500, dm: 16, cc: 75 }]) { let threw = false; try { columnDowels(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
