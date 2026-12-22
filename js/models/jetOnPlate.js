// Water jet striking a flat plate at right angles.
//   d  jet diameter (mm)   V  jet velocity (m/s)   u  plate velocity in the same direction (m/s)
// Pure function. Water at 1000 kg/m3; single plate, water leaves along the plate.
export function jetOnPlate({ d, V, u }) {
  if (![d, V].every((x) => Number.isFinite(x) && x > 0) || !(Number.isFinite(u) && u >= 0 && u < V)) throw new RangeError('invalid jet input');
  const area = (Math.PI / 4) * (d / 1000) ** 2;
  const Q = area * V; const fixed = 1000 * Q * V;
  const Qr = area * (V - u); const moving = 1000 * Qr * (V - u);
  return { area, Q, fixed, Qr, moving, power: (moving * u) / 1000, jetPower: (0.5 * 1000 * Q * V * V) / 1000 };
}
