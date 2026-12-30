// PSAD-STEEL-ANGLEWELD-001 — balanced welds of an angle: total length, weld along the heel, effect of an end weld.
// Situation. Original scenario and wording (ROADMAP §3).
import { balancedWelds } from '../../../js/models/balancedWelds.js';
import { figAngleWelds } from '../../../js/figures/membersAndJoints.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-ANGLEWELD-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.welded-connections',
  archetype: 'Balanced welds of an angle: total length, weld along the heel, effect of an end weld',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    b: { min: 90, max: 150, step: 10, unit: 'mm' },
    y: { min: 24, max: 44, step: 1, unit: 'mm' },
    T: { min: 250, max: 700, step: 25, unit: 'kN' },
    w: { min: 6, max: 8, step: 1, unit: 'mm' },
  },
  constraints: [
    { rule: 'the centroid is 0.26 to 0.31 of the leg from the heel', test: (v) => v.y >= 0.26 * v.b && v.y <= 0.31 * v.b },
    { rule: 'the weld along the toe is at least 40 mm with the end weld', test: (v) => { let r; try { r = balancedWelds(v); } catch { return false; } return r.L2e >= 40; } },
    { rule: 'the angle, with equal legs, is thick enough for the weld and can carry the force with Fy = 248 MPa', test: (v) => { const p = v.b + 2 * v.y; const t = (p - Math.sqrt(p * p - 4 * (4 * v.b * v.y - v.b * v.b))) / 2; return t >= v.w + 2 && v.T <= (0.9 * 248 * t * (2 * v.b - t)) / 1000; } },
    { rule: 'no weld is longer than 400 mm', test: (v) => { let r; try { r = balancedWelds(v); } catch { return false; } return r.L1 <= 400; } },
  ],

  stem: 'A tie is a single steel angle whose {b} mm leg is welded flat against a gusset plate. The centroid of the angle is {y} mm from its heel. The factored tension is {T} kN and acts along the centroid of the angle. Fillet welds with {w} mm legs and E70 electrodes (F<sub>EXX</sub> = 482 MPa) run along the heel and along the toe, parallel to the force, with lengths that make their resultant pass through the centroid. Use LRFD with φ = 0.75, a nominal stress of 0.60F<sub>EXX</sub> on the throat for every weld, and neglect the eccentricity out of the plane of the plate.',

  figure: figAngleWelds,
  model: balancedWelds,
  live: null,

  items: [
    {
      ask: 'Determine the total length of weld needed.',
      pick: 'total', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedLegForThroat', value: (v, r) => 0.707 * r.total },
        { name: 'leftOutPhi', value: (v, r) => 0.75 * r.total },
        { name: 'leftOutShearFactor', value: (v, r) => 0.6 * r.total },
        { name: 'usedHalfThroat', value: (v, r) => (r.total * 0.707) / 0.5 },
      ],
    },
    {
      ask: 'Determine the length of the weld along the heel, with no other welds than these two.',
      pick: 'L1', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveToeWeld', value: (v, r) => r.L2 },
        { name: 'splitEqually', value: (v, r) => r.total / 2 },
        { name: 'usedRatioOfDistances', value: (v, r) => (r.total * v.y) / (v.b - v.y) },
        { name: 'gaveTotal', value: (v, r) => r.total },
      ],
    },
    {
      ask: 'A third weld of the same size is now added across the end of the angle, over the whole width of the leg. The force is the same, every weld is used to its full strength, and their resultant still passes through the centroid. Determine the new length of the weld along the heel.',
      pick: 'L1e', unit: 'mm', sig: 3,
      distractors: [
        { name: 'tookWholeEndWeld', value: (v, r) => r.L1 - v.b },
        { name: 'keptLength', value: (v, r) => r.L1 },
        { name: 'splitByCentroid', value: (v, r) => ((r.total - v.b) * (v.b - v.y)) / v.b },
        { name: 'splitEqually', value: (v, r) => (r.total - v.b) / 2 },
        { name: 'gaveToeWeld', value: (v, r) => r.L2e },
      ],
    },
  ],

  solution: (v, r) => [
    `Strength of the weld: 0.75(0.60)(482)(0.707)(${v.w})/1000 = ${g(r.q)} kN/mm.`,
    `Total length: ${v.T}/${g(r.q)} = ${say(r.total)} mm.`,
    `Moments about the toe, with the force ${v.b - v.y} mm from it: L<sub>1</sub>(${v.b}) = ${g(r.total)}(${v.b - v.y}), so L<sub>1</sub> = ${say(r.L1)} mm along the heel. The toe takes the other ${g(r.L2)} mm.`,
    `The end weld is ${v.b} mm long and its middle is ${v.b / 2} mm from the toe. Moments about the toe again: L<sub>1</sub>(${v.b}) + ${v.b}(${v.b / 2}) = ${g(r.total)}(${v.b - v.y}).`,
    `L<sub>1</sub> = ${g(r.L1)} − ${v.b / 2} = ${say(r.L1e)} mm. The toe also loses half of the end weld and needs ${g(r.L2e)} mm.`,
  ],

  refs: ['NSCP 2015 Section 510.2: fillet welds, nominal stress 0.60F<sub>EXX</sub> on the effective throat', 'Statics: resultant of the welds on the centroid of the member'],

  // Hand-solved: 0.92009; 350/0.92009 = 380.4; 0.71 of it = 270.1; − 50 = 220.1.
  reference_instance: { vars: { b: 100, y: 29, T: 350, w: 6 }, answers: ['380', '270', '220'] },

  status: 'verified',
  bank_version: null,
};
