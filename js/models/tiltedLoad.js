// Strip footing on sand under a load that leans (Meyerhof): iq = (1 - a/90)^2, ig = (1 - a/phi)^2, no depth factors.
//   B, D  m;  g  kN/m^3;  q  friction angle, al  lean of the load, degrees
// Pure function. ig;  qu, vertical part of the ultimate pressure, kPa;  P, leaning load per metre with a safety of 3, kN/m.
export function tiltedLoad({ B, D, g, q, al }) {
  if (!([B, D, g, q, al].every((x) => Number.isFinite(x) && x > 0) && al < q)) throw new RangeError('inputs out of range');
  const s = (q * Math.PI) / 180; const Nq = Math.exp(Math.PI * Math.tan(s)) * Math.tan(Math.PI / 4 + s / 2) ** 2; const Ng = (Nq - 1) * Math.tan(1.4 * s); const iq = (1 - al / 90) ** 2; const ig = (1 - al / q) ** 2; const A = g * D * Nq; const C = 0.5 * g * B * Ng; const qu = A * iq + C * ig;
  return { Nq, Ng, iq, ig, A, C, qu, P: (qu * B) / (3 * Math.cos((al * Math.PI) / 180)) };
}
