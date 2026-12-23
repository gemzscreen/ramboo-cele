// Square driven pile in dry sand; the overburden pressure counts only down to a critical depth.
//   b  side, L  length, zc  critical depth, m;  y  kN/m^3;  K  side pressure factor;  dl  wall friction, degrees;  Nq
// Pure function. s, limiting overburden pressure, kPa;  Qs, skin friction, Qp, tip, Qa with a safety factor of 3, kN.
export function pileInSand({ b, L, zc, y, K, dl, Nq }) {
  if (!([b, L, zc, y, K, dl, Nq].every((x) => Number.isFinite(x) && x > 0) && L >= zc && dl < 45)) throw new RangeError('inputs out of range');
  const s = y * zc; const Qs = K * Math.tan((dl * Math.PI) / 180) * 4 * b * ((s * zc) / 2 + s * (L - zc)); const Qp = s * Nq * b * b; return { s, Qs, Qp, Qa: (Qs + Qp) / 3 };
}
