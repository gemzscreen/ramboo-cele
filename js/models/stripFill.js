// All strips of a fill held by a thin facing, at equal steps, the first one half a step below the top. The lowest strip also holds what is left of the wall below it.
//   H  wall, L  strips, sv  step up, sh  step along, m;  g  kN/m^3;  q  friction angle, a  between fill and strip, degrees;  w  width, t  thickness left after rust, mm;  fy  MPa
// Pure function. k, tangent that gives the wedge;  rows, for each strip z, le, m, T, kN, Fp, Fb, safeties;  Fp, Fb, the least ones.
export function stripFill({ H, L, sv, sh, g, q, a, w, t, fy }) {
  if (!([H, L, sv, sh, g, q, a, w, t, fy].every((x) => Number.isFinite(x) && x > 0) && sv < H && q < 60)) throw new RangeError('inputs out of range');
  const k = Math.tan(((45 - q / 2) * Math.PI) / 180); const n = Math.floor(H / sv + 0.5 + 1e-9); const f = Math.tan((a * Math.PI) / 180);
  const rows = [...Array(n)].map((_, i) => { const z = Math.min((i + 0.5) * sv, H); const [up, low] = [i * sv, i === n - 1 ? H : (i + 1) * sv]; const T = (k * k * g * (low * low - up * up) * sh) / 2; const le = Math.max(0, L - (H - z) * k); return { z, le, T, Fp: (2 * w * le * g * z * f) / 1000 / T, Fb: (w * t * fy) / 1000 / T }; });
  return { k, Ka: k * k, n, rows, Fp: Math.min(...rows.map((o) => o.Fp)), Fb: Math.min(...rows.map((o) => o.Fb)), T: Math.max(...rows.map((o) => o.T)) };
}
