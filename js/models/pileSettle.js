// Settlement of one round pile under its working load (Vesic): shaft, point and friction.
//   D  diameter, L  length, m;  Qp  load at the point, Qs  load on the shaft, kN;  E  GPa;  qp  ultimate resistance of the point, kPa;  C  coefficient
// Pure function. s1, shortening of the pile with even friction, s2, from the point, s3, from the friction, s, total, mm.
export function pileSettle({ D, L, Qp, Qs, E, qp, C }) {
  if (!([D, L, Qp, Qs, E, qp, C].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const A = (Math.PI * D * D) / 4; const s1 = ((Qp + Qs / 2) * L) / (A * E * 1000); const s2 = (1000 * Qp * C) / (D * qp); const Cs = (0.93 + 0.16 * Math.sqrt(L / D)) * C; const s3 = (1000 * Qs * Cs) / (L * qp); return { A, s1, s2, Cs, s3, s: s1 + s2 + s3 };
}
