// Water squeezed by pressure: loss of volume, new density and the speed of sound.
//   rho  density at the surface, kg/m^3;  E  bulk modulus, GPa;  p  rise of pressure, MPa
// Pure function. lost, liters from each cubic meter; density in kg/m^3; speed in m/s. E is taken as constant.
export function bulkWater({ rho, E, p }) {
  if (!([rho, E, p].every((x) => Number.isFinite(x) && x > 0) && p < 1000 * E)) throw new RangeError('inputs out of range');
  const strain = p / (1000 * E);
  return { strain, lost: 1000 * strain, dense: rho / (1 - strain), speed: Math.sqrt((E * 1e9) / rho) };
}
