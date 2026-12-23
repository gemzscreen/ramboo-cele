// The same pump at another speed (affinity laws), with the same efficiency.
//   N1, N2  rpm;  Q  L/s;  H  head, m;  e  efficiency, percent
// Pure function. r, speed ratio;  Q2, H2;  P1, P2, shaft power, kW;  cut, share of the power that is saved, percent.
export function pumpSpeed({ N1, N2, Q, H, e }) {
  if (!([N1, N2, Q, H, e].every((x) => Number.isFinite(x) && x > 0) && e <= 100)) throw new RangeError('inputs out of range');
  const r = N2 / N1; const P1 = (9.81 * (Q / 1000) * H) / (e / 100); const P2 = P1 * r ** 3; return { r, Q2: Q * r, H2: H * r * r, P1, P2, cut: 100 * (1 - r ** 3) };
}
