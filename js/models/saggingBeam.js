// Simple steel beam (E = 200 GPa) with one load anywhere: how far it bends down.
//   L  span, a  load from the left support, m;  P  kN;  I  10^6 mm^4
// Pure function. b, m;  y(x), deflection x m from the left support, max, the largest, mid, at midspan, under, at the load, mm;  at, place of the largest, m;  limit, span over 360, mm;  M, largest moment, kN.m;  need, I for that limit, 10^6 mm^4.
export function saggingBeam({ L, a, P, I }) {
  if (!([L, a, P, I].every((x) => Number.isFinite(x) && x > 0) && a < L)) throw new RangeError('inputs out of range');
  const b = L - a; const k = (1000 * P) / (6 * 200 * I * L); const y = (x) => (x <= a ? k * b * x * (L * L - b * b - x * x) : k * a * (L - x) * (L * L - a * a - (L - x) ** 2)); const far = Math.max(a, b); const near = L - far; const u = Math.sqrt((L * L - near * near) / 3); const at = a >= b ? u : L - u; const max = y(at); const limit = (1000 * L) / 360; return { b, y, at, max, mid: y(L / 2), under: y(a), limit, M: (P * a * b) / L, need: (I * max) / limit };
}
