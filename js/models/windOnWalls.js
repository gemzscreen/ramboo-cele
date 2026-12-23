// Wind on the two walls of a closed rectangular building, one velocity pressure over the whole height.
//   V  basic wind speed, km/h;  Kz  exposure coefficient;  Kd  directionality factor, G  gust factor (both 0.85)
//   B  width of the wall facing the wind, m;  H  height, m
// External pressure coefficients 0.8 (windward) and 0.5 suction (leeward), topographic factor 1.0.
// NSCP 2015 Section 207: q = 0.613 Kz Kzt Kd V^2, V in m/s, q in Pa.
// Pure function. Pressures in kPa, force in kN, moment about the base in kN.m.
export function windOnWalls({ V, Kz, B, H, Kd = 0.85, G = 0.85 }) {
  if (![V, Kz, Kd, G, B, H].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const q = (0.613 * Kz * Kd * (V / 3.6) ** 2) / 1000; const net = q * G * 1.3;
  return { Vms: V / 3.6, q, net, F: net * B * H, M: (net * B * H * H) / 2 };
}
