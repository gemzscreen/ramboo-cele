// Live Figures of structures: concrete section, truss and steel column.
// The format of a definition is in figures.js.
import { rcBeamSingly, beta1 } from '../models/rcBeamSingly.js';
import { prattTrussMoving } from '../models/prattTrussMoving.js';
import { steelColumnAxial } from '../models/steelColumnAxial.js';
import { figLiveSection, barDepth, figLiveTruss, deckX, figLiveColumn, slenderFrom } from '../figures/liveStructures.js';
import { n3, range } from './parts.js';

const FY = 420;
export const section = {
  id: 'section', name: 'Concrete beam section', subject: 'PSAD', topic: 'psad.reinforced-concrete-beams-and-columns',
  hint: 'Drag the bars up or down to change the effective depth.',
  vars: { d: range('Effective depth d', 300, 650, 10, 'mm'), As: range('Steel area', 600, 5000, 100, 'mm²'), b: range('Width b', 200, 400, 10, 'mm'), fc: range('Concrete f′c', 21, 42, 1, 'MPa') },
  start: { d: 500, As: 2000, b: 300, fc: 28 },
  // The formulas need steel that yields: the strain at fy = 420 MPa is 0.0021.
  tidy: (v) => ({ ...v, As: Math.min(v.As, Math.floor((0.85 * v.fc * v.b * beta1(v.fc) * v.d * (0.003 / 0.0052)) / FY / 100) * 100) }),
  solve: (v) => rcBeamSingly({ ...v, fy: FY }), figure: figLiveSection,
  drag: { bars: (x, y) => ({ d: barDepth(y) }) },
  stats: (v, r) => [['Stress block a', `${n3(r.a)} mm`, 'moment'], ['Steel strain', r.epsT.toFixed(4), 'shear'], ['Strength factor φ', r.phi.toFixed(3)], ['Design moment φMn', `${n3(r.phiMn)} kN·m`, 'moment']],
  // Least steel in a beam: NSCP 2015 Section 409.6.1.2.
  look: (v, r) => (v.As < (Math.max(0.25 * Math.sqrt(v.fc), 1.4) * v.b * v.d) / FY ? 'This is less steel than the minimum of NSCP 2015 for a beam, so the section could fail suddenly when the concrete cracks.'
    : r.epsT >= 0.005 ? 'The steel strain is above 0.005, so the section is tension-controlled and φ = 0.90. More steel lowers the neutral axis and the strain. Steel yields at 420 MPa here.'
    : r.epsT >= 0.004 ? 'The steel strain is between 0.004 and 0.005: still allowed in a beam, but φ drops below 0.90.' : 'The steel strain is below 0.004, the least that NSCP 2015 allows in a beam. Use less steel or a deeper section.'),
};

export const truss = {
  id: 'truss', name: 'Truss with a moving truck', subject: 'PSAD', topic: 'psad.theory-of-structures',
  hint: 'Drag the front wheel. The rear wheel follows 4.3 m behind it.',
  vars: { x: range('Front wheel at', 0, 24.3, 0.1, 'm'), P1: range('Front wheel load', 10, 150, 1, 'kN'), P2: range('Rear wheel load', 10, 150, 1, 'kN'), s: range('Panel length', 4, 5, 0.1, 'm'), h: range('Height', 4, 6, 0.1, 'm') },
  start: { x: 12.3, P1: 18, P2: 71, s: 4, h: 4 },
  tidy: (v) => ({ ...v, x: Math.min(v.x, Number((4 * v.s + 4.3).toFixed(1))) }),
  solve: prattTrussMoving, figure: figLiveTruss,
  drag: { load: (x, y, v) => ({ x: deckX(x, v) }) },
  stats: (v, r) => [['Left reaction', `${n3(r.RA)} kN`], ['Right reaction', `${n3(r.RB)} kN`], ['Top chord', `${n3(r.members.U1U2)} kN`, 'moment'], ['Left diagonal', `${n3(r.members.U1L2)} kN`, r.members.U1L2 < 0 ? 'moment' : 'shear']],
  look: (v, r) => `Blue is tension, red is compression. ${v.x < r.d ? 'Only the front wheel is on the bridge.' : v.x > 4 * v.s ? 'The front wheel has left the bridge, and only the rear one counts.' : r.members.U1L2 * r.members.U3L2 < -1e-6 ? 'One diagonal is now in compression: a moving truck can reverse the force in a web member.' : 'The bottom chord is in tension and the top chord in compression wherever the truck is.'} The wheels stay 4.3 m apart, the usual spacing of a design truck. At the start they are 18 and 71 kN, one side of a truck with axles of 36 and 142 kN.`,
};

export const column = {
  id: 'column', name: 'Steel column curve', subject: 'PSAD', topic: 'psad.steel-beams-columns-and-connections',
  hint: 'Drag the point along the curve to change the length.',
  vars: { L: range('Length L', 1, 12, 0.1, 'm'), K: range('Factor K', 0.5, 2, 0.05, ''), r: range('Radius of gyration', 30, 90, 1, 'mm'), A: range('Area', 4000, 20000, 500, 'mm²'), Fy: range('Yield stress', 248, 345, 97, 'MPa') },
  start: { L: 4, K: 1, r: 50, A: 9000, Fy: 248 },
  tidy: (v) => ({ ...v, L: Math.min(v.L, Math.floor((200 * v.r) / v.K / 100 + 1e-9) / 10) }),
  solve: (v) => steelColumnAxial({ A: v.A, rx: v.r, ry: v.r, Lx: v.L, Ly: v.L, Kx: v.K, Ky: v.K, Fy: v.Fy }), figure: figLiveColumn,
  drag: { point: (x, y, v) => ({ L: (slenderFrom(x) * v.r) / v.K / 1000 }) },
  stats: (v, r) => [['Slenderness KL/r', n3(r.sl)], ['Critical stress', `${n3(r.Fcr)} MPa`, 'moment'], ['Design strength φPn', `${n3(r.phiPn)} kN`], ['Allowable Pn/1.67', `${n3(r.Pallow)} kN`]],
  look: (v, r) => (r.inelastic ? 'This column is short enough for part of the steel to yield before it buckles, so a higher yield stress still helps.' : 'This column buckles while still elastic. A higher yield stress adds nothing here. A shorter length, better end restraint or a larger radius of gyration raises the critical stress, and more area raises the strength in proportion.'),
};
