// Pressure tank with an air bag (Boyle), air at 101.3 kPa outside.
//   V  tank, L;  p0  pressure of the empty tank, p1  start, p2  stop of the pump, kPa above the air;  W  water wanted between stop and start, L
// Pure function. Va, air when the pump stops, dV, water drawn between stop and start, Vn, tank for W, L.
export function pressureTank({ V, p0, p1, p2, W }) {
  if (!([V, p0, p1, p2, W].every((x) => Number.isFinite(x) && x > 0) && p0 <= p1 && p1 < p2)) throw new RangeError('inputs out of range');
  const [a, b, c] = [p0, p1, p2].map((p) => p + 101.3); const Va = (V * a) / c; const Vb = (V * a) / b; const f = a / b - a / c; return { a, b, c, Va, Vb, f, dV: Vb - Va, Vn: W / f };
}
