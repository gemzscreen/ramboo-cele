// Round steel pipe filled with concrete as a column (composite, compact wall).
//   D  outside, t  wall, mm;  Fy, fc  MPa;  KL  m
// Pure function. Po, squash load, Pe, elastic buckling load with EI = Es Is + C3 Ec Ic, C3 = 0.6 + 2As/(Ac + As) <= 0.9, Ec = 4700 sqrt fc, Pn, F = 0.75 Pn, kN.
export function filledPipe({ D, t, Fy, fc, KL }) {
  if (!([D, t, Fy, fc, KL].every((x) => Number.isFinite(x) && x > 0) && 2 * t < D)) throw new RangeError('inputs out of range');
  const i = D - 2 * t; const Ac = (Math.PI * i * i) / 4; const As = (Math.PI * D * D) / 4 - Ac; const Ic = (Math.PI * i ** 4) / 64; const Is = (Math.PI * D ** 4) / 64 - Ic; const Po = (Fy * As + 0.95 * fc * Ac) / 1000; const C3 = Math.min(0.9, 0.6 + (2 * As) / (Ac + As)); const Ec = 4700 * Math.sqrt(fc);
  const EI = 200000 * Is + C3 * Ec * Ic; const Pe = (Math.PI ** 2 * EI) / (KL * KL * 1e9); const Pn = Po <= 2.25 * Pe ? Po * 0.658 ** (Po / Pe) : 0.877 * Pe; return { i, Ac, As, Ic, Is, C3, Ec, EI, Po, Pe, Pn, F: 0.75 * Pn };
}
