// MSTE-CM-CRANE-001 — mobile crane: greatest working radius against tipping.
// Standalone item, no figure. Original scenario and wording (ROADMAP §3).
import { craneReach } from '../../../js/models/craneReach.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'MSTE-CM-CRANE-001',
  subject: 'MSTE',
  topic: 'Construction Management Principles and Methods',
  topic_id: 'mste.construction-management-principles-and-methods',
  subtopic_id: 'mste.construction-management-principles-and-methods.construction-methods',
  archetype: 'Mobile crane: greatest working radius against tipping',
  format: 'single',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    W: { min: 250, max: 600, step: 25, unit: 'kN' },
    a: { min: 2, max: 3.4, step: 0.2, unit: 'm' },
    P: { min: 40, max: 120, step: 5, unit: 'kN' },
    e: { min: 1.6, max: 2.8, step: 0.2, unit: 'm' },
  },
  constraints: [
    { rule: 'the working radius is 5 to 20 m', test: (v) => { let r; try { r = craneReach(v); } catch { return false; } return r.R >= 5 && r.R <= 20; } },
  ],

  stem: 'A mobile crane with its boom weighs {W} kN. With the boom in its working position, the weight acts {a} m behind the edge about which the crane would tip. This edge is {e} m from the center of rotation, on the side of the load. The crane must lift a load of {P} kN, hook and sling included, and the load may be at most 75% of the load that would tip the crane. Take the {a} m as constant.',

  figure: null,
  model: craneReach,
  live: null,

  items: [
    {
      ask: 'Determine the greatest radius at which the crane may lift the load, measured from the center of rotation.',
      pick: 'R', unit: 'm', sig: 3,
      distractors: [
        { name: 'gaveFromEdge', value: (v, r) => r.safe },
        { name: 'leftOutSafety', value: (v, r) => r.tip + v.e },
        { name: 'subtractedEdge', value: (v, r) => r.safe - v.e },
        { name: 'gaveTippingFromEdge', value: (v, r) => r.tip },
        { name: 'appliedToWholeRadius', value: (v, r) => 0.75 * (r.tip + v.e) },
        { name: 'usedCenterForWeight', value: (v, r) => (0.75 * v.W * (v.a + v.e)) / v.P },
      ],
    },
  ],

  solution: (v, r) => [
    `The crane is about to tip when the moments about the edge are equal: ${v.W}(${v.a}) = P<sub>t</sub>x.`,
    `The load may be 75% of P<sub>t</sub>, so P<sub>t</sub> = ${v.P}/0.75 = ${g(v.P / 0.75)} kN.`,
    `x = ${g(v.W * v.a)}/${g(v.P / 0.75)} = ${g(r.safe)} m from the edge.`,
    `From the center of rotation: ${g(r.safe)} + ${v.e} = ${say(r.R)} m.`,
  ],

  refs: ['Construction equipment: stability of mobile cranes'],

  // Hand-solved: 720/80 = 9; + 2 = 11.0.
  reference_instance: { vars: { W: 300, a: 2.4, P: 60, e: 2 }, answers: ['11.0'] },

  status: 'verified',
  bank_version: null,
};
