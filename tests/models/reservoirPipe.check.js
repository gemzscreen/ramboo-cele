// Pipe between reservoirs, against the energy equation.
import { reservoirPipe } from '../../js/models/reservoirPipe.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: H = 5, D = 200, L = 100, f = 0.02: fL/D = 10, velocity head 5/11.5 = 0.434783 m, V = 2.920686 m/s, Q = 91.756 L/s.
  const h = reservoirPipe({ H: 5, D: 200, L: 100, f: 0.02 });
  near(h.velocityHead, 0.4347826, 'velocity head'); near(h.V, 2.920686, 'V', 1e-5); near(h.Q, 91.756, 'Q', 1e-4);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(0.5, 20), D: u(80, 600), L: u(10, 800), f: u(0.01, 0.04) }; const r = reservoirPipe(v); const d = v.D / 1000;
    const V = r.Q / 1000 / (Math.PI * (d / 2) ** 2); near(V, r.V, 'V from Q');
    near(((v.f * v.L) / d + 0.5 + 1) * (V * V) / 19.62, v.H, 'sum of the losses'); near(r.entrance + r.hf + r.exit, v.H, 'parts of the losses');
  }
  return failures;
}
