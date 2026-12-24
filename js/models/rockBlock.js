// Block of rock on a plane, with water pressure under it and bolts square to the plane.
//   W  weight, kN;  q  slope of the plane, degrees;  A  contact, m^2;  c  kPa, f  degrees, strength on the plane;  u  mean water pressure, kPa;  F0  wanted safety
// Pure function. S, down the plane, N, square to it, kN;  F1, safety dry, F2, with water;  T, bolt force for F0 with water, kN.
export function rockBlock({ W, q, A, c, f, u, F0 }) {
  if (!([W, q, A, c, f, u, F0].every((x) => Number.isFinite(x) && x > 0) && q < 90 && f < 60)) throw new RangeError('inputs out of range');
  const a = (q * Math.PI) / 180; const t = Math.tan((f * Math.PI) / 180); const S = W * Math.sin(a); const N = W * Math.cos(a); const F1 = (c * A + N * t) / S; const F2 = (c * A + (N - u * A) * t) / S; return { S, N, t, U: u * A, F1, F2, T: ((F0 - F2) * S) / t };
}
