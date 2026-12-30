// Stage 3 checks for js/models/pipeToChoose.js.
import { pipeToChoose } from '../../js/models/pipeToChoose.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 L/s, 1000 m, 10 m, 0.02, 250 mm: (0.4/968.215)^0.2 = 0.210477 m; sqrt(2.4525) = 1.56605 m/s; 76.8732; 1.01859^2(4.07747) = 4.23049
  const h = pipeToChoose({ Q: 50, L: 1000, h: 10, f: 0.02, B: 250 });
  near(h.D, 210.4835925498668, 'D', 1e-05); near(h.q, 76.87310210066973, 'q', 1e-05); near(h.n, 4.23049508867498, 'n', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(5, 200), L: u(200, 4000), h: u(2, 40), f: u(0.015, 0.03), B: u(100, 500) }; let r; try { r = pipeToChoose(v); } catch { continue; }
    near(pipeToChoose({ ...v, B: r.D }).q, v.Q, 'the least pipe gives the flow'); near(v.h * (v.Q / r.q) ** 2, r.n, 'head as the square of the flow');
  }
  for (const bad of [{ Q: 50, L: 0, h: 10, f: 0.02, B: 250 }]) { let threw = false; try { pipeToChoose(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
