// PSAD-STEEL-WEB-001 — web of a rolled beam: shear strength and web yielding at a support and under a load.
// Situation. Original scenario and wording (ROADMAP §3).
import { webOfBeam } from '../../../js/models/webOfBeam.js';
import { figBeamWeb } from '../../../js/figures/loadsAndSections.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-WEB-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.steel-beams',
  archetype: 'Web of a rolled beam: shear strength and web yielding at a support and under a load',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    d: { min: 350, max: 600, step: 10, unit: 'mm' },
    tw: { min: 8, max: 14, step: 1, unit: 'mm' },
    k: { min: 24, max: 40, step: 2, unit: 'mm' },
    N: { min: 80, max: 200, step: 10, unit: 'mm' },
  },
  constraints: [
    { rule: 'the web is stocky', test: (v) => (v.d - 2 * v.k) / v.tw <= 60 && (v.d - 2 * v.k) / v.tw >= 25 },
  ],

  stem: 'A rolled steel beam is {d} mm deep with a web {tw} mm thick. The distance from the outer face of a flange to the end of the fillet on the web is k = {k} mm. The end of the beam rests on a bearing plate, and far from the ends another plate brings a concentrated load to the top flange. Each plate is {N} mm long along the beam. The steel has F<sub>y</sub> = 248 MPa. Use LRFD, with resistance factors of 1.00 for shear in this stocky web and for local yielding of the web. Leave out crippling and buckling of the web.',

  figure: figBeamWeb,
  model: webOfBeam,
  live: null,

  items: [
    {
      ask: 'Determine the design shear strength of the web.',
      pick: 'V', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutSixTenths', value: (v, r) => r.V / 0.6 },
        { name: 'usedNineTenths', value: (v, r) => 0.9 * r.V },
        { name: 'usedClearDepth', value: (v, r) => 0.6 * 0.248 * v.tw * (v.d - 2 * v.k) },
        { name: 'usedAllowable', value: (v, r) => r.V / 1.5 },
        { name: 'usedTwoThirds', value: (v, r) => (2 * r.V) / 3 / 0.6 },
      ],
    },
    {
      ask: 'Determine the design strength of the web for local yielding at the support.',
      pick: 'end', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedInnerFormula', value: (v, r) => r.inner },
        { name: 'leftOutSpread', value: (v, r) => 0.248 * v.tw * v.N },
        { name: 'usedOneK', value: (v, r) => 0.248 * v.tw * (v.k + v.N) },
        { name: 'appliedSixTenths', value: (v, r) => 0.6 * r.end },
        { name: 'usedNineTenths', value: (v, r) => 0.9 * r.end },
      ],
    },
    {
      ask: 'Determine the design strength of the web for local yielding under the concentrated load.',
      pick: 'inner', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedEndFormula', value: (v, r) => r.end },
        { name: 'leftOutSpread', value: (v, r) => 0.248 * v.tw * v.N },
        { name: 'usedTwoK', value: (v, r) => 0.248 * v.tw * (2 * v.k + v.N) },
        { name: 'appliedSixTenths', value: (v, r) => 0.6 * r.inner },
        { name: 'doubledEnd', value: (v, r) => 2 * r.end },
      ],
    },
  ],

  solution: (v, r) => [
    `The web is stocky: (d − 2k)/t<sub>w</sub> = ${g(r.slender)}, below 2.24√(E/F<sub>y</sub>) = 63.6, so φ = 1.00 for shear.`,
    `Shear acts on the whole depth times the web thickness: φV<sub>n</sub> = 1.00(0.6)(248)(${v.d})(${v.tw})/1000 = ${say(r.V)} kN.`,
    `A concentrated force spreads through the flange and fillet at 2.5 to 1. At the end of the beam it can spread to one side only, so the length is 2.5k + N = 2.5(${v.k}) + ${v.N} = ${g(2.5 * v.k + v.N)} mm.`,
    `φR<sub>n</sub> = 1.00(248)(${v.tw})(${g(2.5 * v.k + v.N)})/1000 = ${say(r.end)} kN.`,
    `Farther than the depth of the beam from the end, it spreads to both sides: 5(${v.k}) + ${v.N} = ${g(5 * v.k + v.N)} mm, and φR<sub>n</sub> = 1.00(248)(${v.tw})(${g(5 * v.k + v.N)})/1000 = ${say(r.inner)} kN.`,
  ],

  refs: ['NSCP 2015 Section 507.2 — shear strength of webs', 'NSCP 2015 Section 510.10 — flanges and webs with concentrated forces'],

  // Hand-solved: 0.6(248)(4500)/1000 = 669.6; 2.48(175) = 434; 2.48(250) = 620.
  reference_instance: { vars: { d: 450, tw: 10, k: 30, N: 100 }, answers: ['670', '434', '620'] },

  status: 'verified',
  bank_version: null,
};
