// Triangular truss with a rod in the middle: two top chords, a tie of two halves and the rod, load at the lower middle joint. E = 200 GPa.
//   a  half span, h  height, m;  e  extra length of each top chord, mm;  P  load, kN;  At, Ab  area of the top chords, and of the tie and the rod, mm^2
// Pure function. c, length of a chord, m;  N, chord force, kN;  u, rise from the longer chords, y, deflection from the load, mm.
export function camberTruss({ a, h, e, P, At, Ab }) {
  if (!([a, h, e, P, At, Ab].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const c = Math.hypot(a, h); const kc = c / (2 * h); const kt = a / (2 * h); return { c, kc, kt, N: P * kc, H: P * kt, u: 2 * kc * e, y: 5 * P * ((2 * kc * kc * c) / At + (2 * kt * kt * a) / Ab + h / Ab) };
}
