// Short steel pipe filled with concrete, loaded through a rigid plate.
//   D  outside diameter (mm)   t  wall (mm)   L  length (m)   P  load (kN)   Ec  modulus of the concrete (GPa); steel 200 GPa
// Pure function. Both materials shorten by the same amount.
export function filledPipeColumn({ D, t, L, P, Ec }) {
  if (![D, t, L, P, Ec].every((x) => Number.isFinite(x) && x > 0) || 2 * t >= D) throw new RangeError('invalid column input');
  const n = 200 / Ec; const Di = D - 2 * t; const Ac = (Math.PI / 4) * Di * Di; const As = (Math.PI / 4) * (D * D - Di * Di);
  const fc = (P * 1000) / (Ac + n * As); const fs = n * fc;
  return { n, Di, Ac, As, fc, fs, delta: (fs * L * 1000) / 200000 };
}
