// Square-cut end of a timber strut in a notch of a level timber: bearing at an angle to the grain (Hankinson).
//   Fc, Fp  allowable stress along and across the grain, MPa;  q  angle of the strut to the grain, degrees;  b  width, d  depth of the strut, mm;  N  push, kN
// Pure function. Fq, allowable at the angle, MPa;  Nm, largest push, kN;  dm, least depth for N, mm.
export function strutOnTimber({ Fc, Fp, q, b, d, N }) {
  if (!([Fc, Fp, q, b, d, N].every((x) => Number.isFinite(x) && x > 0) && Fp < Fc && q < 90)) throw new RangeError('inputs out of range');
  const a = (q * Math.PI) / 180; const S = Math.sin(a) ** 2; const D = Fc * S + Fp * (1 - S); const Fq = (Fc * Fp) / D; return { S, D, Fq, Nm: (Fq * b * d) / 1000, dm: (1000 * N) / (Fq * b) };
}
