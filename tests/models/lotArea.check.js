// Stage 3 checks for js/models/lotArea.js.
import { lotArea } from '../../js/models/lotArea.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: (0,0), (80,15), (95,70), (20,60): (5600 + 5700 - 1425 - 1400)/2 = 4237.5.
  near(lotArea({ x2: 80, y2: 15, x3: 95, y3: 70, x4: 20, y4: 60 }).area, 4237.5, 'area');
  for (let i = 0; i < runs; i++) { const v = { x2: u(50, 100), y2: u(5, 20), x3: u(60, 110), y3: u(50, 90), x4: u(5, 30), y4: u(40, 80) }; const heron = (a, b, c) => { const s = (a + b + c) / 2; return Math.sqrt(s * (s - a) * (s - b) * (s - c)); };
    const d = Math.hypot(v.x3, v.y3); near(lotArea(v).area, heron(Math.hypot(v.x2, v.y2), Math.hypot(v.x3 - v.x2, v.y3 - v.y2), d) + heron(d, Math.hypot(v.x4 - v.x3, v.y4 - v.y3), Math.hypot(v.x4, v.y4)), 'two triangles'); }
  for (const bad of [{ x2: 20, y2: 60, x3: 95, y3: 70, x4: 80, y4: 15 }]) { let threw = false; try { lotArea(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
