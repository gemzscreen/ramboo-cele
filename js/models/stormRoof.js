// Wind that lifts a metal roofing sheet of a low house, NSCP 2015 Section 207 for cladding: q = 0.613 Kz Kd V², Kz = 0.85 (open country, up to 4.6 m), Kd = 0.85; gable roof between 7 and 27 degrees, small areas.
//   V  basic wind speed, km/h;  zone  1 middle, 2 edge, 3 corner of the roof;  open  0 closed house, 1 a window is broken (partially enclosed);  s  purlins apart, m;  g  screws apart along a purlin, mm.  Sheet 0.05 kPa.
// Pure function. q, kPa;  out, into, coefficients over and under the sheet;  up, net uplift with 0.9 of the sheet, kPa;  pull, on one screw, kN;  used, against 1.2 kN taken for a screw;  limit, wind at which it lets go, km/h.
export function stormRoof({ V, zone, open, s, g }) {
  if (!([V, s, g].every((x) => Number.isFinite(x) && x > 0) && [1, 2, 3].includes(zone) && [0, 1].includes(open))) throw new RangeError('inputs out of range');
  const k = (0.613 * 0.85 * 0.85) / 1000; const q = k * (V / 3.6) ** 2; const out = [0.9, 1.7, 2.6][zone - 1]; const into = open ? 0.55 : 0.18; const up = q * (out + into) - 0.045; const each = (s * g) / 1000;
  return { q, out, into, up, pull: Math.max(0, up * each), used: Math.max(0, up * each) / 1.2, limit: 3.6 * Math.sqrt((1.2 / each + 0.045) / (k * (out + into))) };
}
