// Inner column of a building on the ground floor, axial load only: square bays, the same load on every floor and the roof. Live load reduced by NSCP 2015, Section 205.6 (reducedLiveLoad.js); strength of a tied column, Section 422.4.2 (rcColumnTied.js).
//   n  floors above, the roof counted;  s  bay each way, m;  c  side of the square column, mm;  p  steel, percent of the section.  Dead load 7.0 kPa with beams, partitions and columns, live load 2.4 kPa, concrete 28 MPa, steel 420 MPa.
// Pure function. floor, area for one floor, m²;  Pu, factored load, strength, kN;  used, Pu over the strength;  cut, share of the live load that is counted.
import { reducedLiveLoad } from './reducedLiveLoad.js';
import { rcColumnTied } from './rcColumnTied.js';

export function buildingColumn({ n, s, c, p }) {
  const load = reducedLiveLoad({ s1: s, s2: s, n, D: 7, Lo: 2.4 }); const col = rcColumnTied({ b: c, h: c, Ast: (p / 100) * c * c, fc: 28, fy: 420 });
  return { floor: load.floor, Pu: load.Pu, strength: col.phiPn, used: load.Pu / col.phiPn, cut: load.factor, Ast: (p / 100) * c * c };
}
