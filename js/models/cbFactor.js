// Unbraced span with a uniform load and a hogging moment at the left end: moment gradient factor.
//   L  span, m;  w  factored load, kN/m;  M  end moment, kN m;  Q  design moment for Cb = 1, P  design plastic moment, kN m
// Pure function. R, left reaction, kN;  S, largest sagging moment, X, largest moment, a, b, c, moments at the quarter points without sign, kN m;  C, Cb;  D, design moment, kN m.
export function cbFactor({ L, w, M, Q, P }) {
  if (!([L, w, M, Q, P].every((x) => Number.isFinite(x) && x > 0) && Q <= P)) throw new RangeError('inputs out of range');
  const R = (w * L) / 2 + M / L; const at = (x) => R * x - M - (w * x * x) / 2; const x0 = R / w; if (x0 >= L) throw new RangeError('end moment too large'); const S = at(x0); const X = Math.max(S, M); const [a, b, c] = [L / 4, L / 2, (3 * L) / 4].map((x) => Math.abs(at(x))); const C = (12.5 * X) / (2.5 * X + 3 * a + 4 * b + 3 * c); return { R, x0, S, X, a, b, c, C, D: Math.min(C * Q, P) };
}
