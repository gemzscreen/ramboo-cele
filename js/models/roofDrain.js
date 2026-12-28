// Rain from a roof through a gutter with one round outlet.
//   i  rain, mm/h;  A  roof, m²;  D  outlet and downspout, mm;  G  depth of the gutter, mm
//   The outlet works as a weir at small depths (coefficient 1.7) and as an orifice (0.6) at larger ones; the deeper water governs.
// Pure function. Q  L/s;  h  water over the outlet, mm;  Qmax  flow with the gutter full, L/s;  imax  rain that fills it, mm/h;  weir  the outlet works as a weir.
export function roofDrain({ i, A, D, G }) {
  if (!([i, A, D, G].every((x) => Number.isFinite(x) && x >= 0) && i > 0 && A > 0 && D > 0 && G > 0)) throw new RangeError('inputs out of range');
  const d = D / 1000; const Q = (i * A) / 3600; const a = 1.7 * Math.PI * d; const o = (0.6 * Math.PI * d * d) / 4; const hw = (Q / 1000 / a) ** (2 / 3); const ho = (Q / 1000 / o) ** 2 / 19.62; const g = G / 1000;
  const Qmax = 1000 * Math.min(a * g ** 1.5, o * Math.sqrt(19.62 * g)); return { Q, h: 1000 * Math.max(hw, ho), Qmax, imax: (3600 * Qmax) / A, weir: hw >= ho };
}
