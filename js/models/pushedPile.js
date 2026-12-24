// Short stiff pile with a free head in dry sand under a given push (Broms).
//   D  width, L  depth, e  height of the push, m;  g  kN/m^3;  q  degrees;  P  push, kN
// Pure function. H, push that makes the sand fail, kN;  FS, safety;  f, depth of the largest moment, m;  M, this moment, kN m;  Ln, depth of the pile for a safety of 3, m.
export function pushedPile({ D, L, e, g, q, P }) {
  if (!([D, L, e, g, q, P].every((x) => Number.isFinite(x) && x > 0) && q < 60)) throw new RangeError('inputs out of range');
  const Kp = Math.tan(((45 + q / 2) * Math.PI) / 180) ** 2; const H = (d) => (g * D * d ** 3 * Kp) / (2 * (e + d)); const f = Math.min(L, Math.sqrt(P / (1.5 * g * D * Kp))); let [a, b] = [0, 100]; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (H(m) < 3 * P) a = m; else b = m; }
  return { Kp, H: H(L), FS: H(L) / P, f, M: P * (e + (2 * f) / 3), Ln: b };
}
