// Concrete beam with a trapezoidal section, narrow at the pressed top. f'c = 28 MPa, fy = 415 MPa. NSCP 2015 Section 422.2.
//   t  width at the top, b  at the bottom, h  depth, d  effective depth, mm;  A  steel, mm^2
// Pure function. a, depth of the stress block, z, its center below the top, mm;  e, net tensile strain, thousandths;  M, design moment, kN m (0.90, for a strain of 0.005 or more).
export function trapBeam({ t, b, h, d, A }) {
  if (!([t, b, h, d, A].every((x) => Number.isFinite(x) && x > 0) && t < b && d < h)) throw new RangeError('inputs out of range');
  const k = (b - t) / h; const Q = (A * 415) / (0.85 * 28); const a = (Math.sqrt(t * t + 2 * k * Q) - t) / k; const w = t + k * a; const z = (a * (t + 2 * w)) / (3 * (t + w)); const c = a / 0.85; const e = (3 * (d - c)) / c; if (e < 5) throw new RangeError('not tension-controlled'); return { k, Q, a, w, z, c, e, M: (0.9 * A * 415 * (d - z)) / 1e6 };
}
