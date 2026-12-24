// Ring footing with a central load and a moment, pressed on its whole area.
//   Do, Di  diameters, m;  P  load with the tank full, Pe  empty, kN;  M  moment, kN m
// Pure function. q, largest pressure when full, qe, smallest pressure when empty, kPa;  Mm, largest moment without lifting when empty, kN m.
export function ringFooting({ Do, Di, P, Pe, M }) {
  if (!([Do, Di, P, Pe, M].every((x) => Number.isFinite(x) && x > 0) && Di < Do && Pe < P)) throw new RangeError('inputs out of range');
  const A = (Math.PI * (Do * Do - Di * Di)) / 4; const S = (Math.PI * (Do ** 4 - Di ** 4)) / (32 * Do); const Mm = (Pe * S) / A; if (M >= Mm) throw new RangeError('the footing would lift'); return { A, S, q: P / A + M / S, qe: Pe / A - M / S, Mm };
}
