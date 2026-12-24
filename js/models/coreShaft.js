// Steel tube shrunk on a core of another metal, twisted as one shaft.
//   D  tube, d  core, mm;  G  steel, Gc  core, GPa;  T  torque, kN m;  L  length, m
// Pure function. s, part of the torque in the core;  Tc, in the core, Tt, in the tube, N m;  q, largest shear stress in the tube, qc, in the core, MPa;  a, twist, degrees.
export function coreShaft({ D, d, G, Gc, T, L }) {
  if (!([D, d, G, Gc, T, L].every((x) => Number.isFinite(x) && x > 0) && d < D)) throw new RangeError('inputs out of range');
  const Jc = (Math.PI * d ** 4) / 32; const Jt = (Math.PI * (D ** 4 - d ** 4)) / 32; const K = G * Jt + Gc * Jc; const s = (Gc * Jc) / K; const t = (1000 * T) / K; return { Jc, Jt, s, Tc: 1000 * T * s, Tt: 1000 * T * (1 - s), q: (1000 * t * G * D) / 2, qc: (1000 * t * Gc * d) / 2, a: (1000 * t * 1000 * L * 180) / Math.PI / 1000 };
}
