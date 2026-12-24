// Slender web of a plate girder in shear, elastic buckling, no tension field: Cv = 1.51 kv E/[(h/tw)^2 Fy], kv = 5 + 5/(a/h)^2.
//   h  clear web, tw, tf  thicknesses of web and flange, a  distance of the stiffeners, mm;  Fy  MPa;  V  factored shear, kN
// Pure function. F0, design strength without stiffeners (kv = 5), Fa, with them, kN;  am, largest distance of the stiffeners for V, mm.
export function girderWeb({ h, tw, tf, a, Fy, V }) {
  if (!([h, tw, tf, a, Fy, V].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const s = h / tw; const Aw = (h + 2 * tf) * tw; const kv = 5 + 5 / (a / h) ** 2; const one = (0.9 * 0.6 * 1.51 * 200000 * Aw) / (s * s * 1000); const k = V / one; if (k <= 5 || s <= 1.37 * Math.sqrt((Math.max(kv, k) * 200000) / Fy)) throw new RangeError('not in the elastic range, or no stiffeners needed');
  return { s, Aw, kv, C0: (1.51 * 5 * 200000) / (s * s * Fy), Ca: (1.51 * kv * 200000) / (s * s * Fy), F0: 5 * one, Fa: kv * one, k, am: h * Math.sqrt(5 / (k - 5)) };
}
