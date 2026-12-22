// Tension plate with four bolts in two rows of two, single shear, LRFD.
//   db  bolt diameter (mm)   t  plate thickness (mm)   s  pitch along the load (mm)
//   Le  end distance (mm)    gage  distance between the two bolt lines (mm)
//   Fy, Fu  plate (MPa)      Fnv  nominal bolt shear stress (MPa)
// Pure function. Holes db + 2 mm; 2 mm more for net areas. phi = 0.75, NSCP 2015 Section 510.3 and 510.4.3.
export function boltedLap({ db, t, s, Le, gage, Fy, Fu, Fnv }) {
  if (![db, t, s, Le, gage, Fy, Fu, Fnv].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const hole = db + 2; const net = db + 4;
  const lcEnd = Le - hole / 2; const lcIn = s - hole;
  if (lcEnd <= 0 || lcIn <= 0 || gage <= net) throw new RangeError('holes overlap or break the edge');
  const Ab = (Math.PI / 4) * db * db; const shear = (0.75 * Fnv * Ab * 4) / 1000;
  const cap = (2.4 * db * t * Fu) / 1000;
  const rEnd = Math.min((1.2 * lcEnd * t * Fu) / 1000, cap); const rIn = Math.min((1.2 * lcIn * t * Fu) / 1000, cap);
  const bearing = 0.75 * 2 * (rEnd + rIn);
  const Agv = 2 * (Le + s) * t; const Anv = 2 * (Le + s - 1.5 * net) * t; const Ant = (gage - net) * t;
  const rupture = (0.6 * Fu * Anv) / 1000; const yielding = (0.6 * Fy * Agv) / 1000; const tension = (Fu * Ant) / 1000;
  return { hole, net, lcEnd, lcIn, Ab, shear, cap, rEnd, rIn, bearing, Agv, Anv, Ant, rupture, yielding, tension, block: 0.75 * (Math.min(rupture, yielding) + tension) };
}
