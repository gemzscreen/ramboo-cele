// Bars in tension placed close enough to keep cracks fine (NSCP 2015 Table 424.3.2), with a lever arm of 0.9d.
//   Ms  service moment, kN.m;  As  mm^2;  d  mm;  cc  clear cover to the bars, mm;  s0  spacing in place, mm
// Pure function. fs, MPa;  s1, s2, the two limits, s, smaller, mm;  f0, stress allowed by the spacing in place, MPa;  M0, kN.m.
export function crackSpacing({ Ms, As, d, cc, s0 }) {
  if (!([Ms, As, d, cc, s0].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const z = (0.9 * As * d) / 1e6; const fs = Ms / z; const s1 = (380 * 280) / fs - 2.5 * cc; const s2 = (300 * 280) / fs; const f0 = Math.min((380 * 280) / (s0 + 2.5 * cc), (300 * 280) / s0); return { fs, s1, s2, s: Math.min(s1, s2), f0, M0: f0 * z };
}
