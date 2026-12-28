// Suction side of a centrifugal pump above or below the water of a ground tank.
//   z  pump above the water (negative: below it), m;  Q  flow, L/s;  D  suction pipe, mm;  the pipe is |z| + 3 m long, with f = 0.025 and fittings of 4 velocity heads
//   Water at 30 °C (vapor pressure 4.25 kPa) under 101.3 kPa.  The pump is taken to need 1.5 + 0.05Q² m.
// Pure function. V  m/s;  hf  loss, m;  NPSHa, NPSHr  m;  p  gauge pressure at the pump inlet, kPa;  zmax  highest place of the pump, m, or null where no place serves.
export function suctionLiftPump({ z, Q, D }) {
  if (!([z, Q, D].every(Number.isFinite) && Q > 0 && D > 0)) throw new RangeError('inputs out of range');
  const V = (4000 * Q) / (Math.PI * D * D); const h = (V * V) / 19.62;
  const loss = (at) => ((0.025 * (Math.abs(at) + 3) * 1000) / D + 4) * h; const has = (at) => (101.3 - 4.25) / 9.81 - at - loss(at);
  const hf = loss(z); const NPSHr = 1.5 + 0.05 * Q * Q; let [lo, hi] = [-60, 12]; for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (has(mid) > NPSHr) lo = mid; else hi = mid; }
  return { V, h, hf, NPSHa: has(z), NPSHr, p: -9.81 * (z + hf + h), zmax: has(-60) > NPSHr ? lo : null };
}
