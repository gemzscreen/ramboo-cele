// PSAD-STEEL-GIRDERWEB-001 — slender web of a plate girder: shear strength without and with stiffeners, largest distance of the stiffeners.
// Situation. Original scenario and wording (ROADMAP §3).
import { girderWeb } from '../../../js/models/girderWeb.js';
import { figGirderWeb } from '../../../js/figures/spansAndStrips.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-STEEL-GIRDERWEB-001',
  subject: 'PSAD',
  topic: 'Steel Beams, Columns and Connections',
  topic_id: 'psad.steel-beams-columns-and-connections',
  subtopic_id: 'psad.steel-beams-columns-and-connections.steel-beams',
  archetype: 'Slender web of a plate girder: shear strength without and with stiffeners, largest distance of the stiffeners',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    h: { min: 1200, max: 1800, step: 50, unit: 'mm' },
    tw: { min: 6, max: 10, step: 1, unit: 'mm' },
    tf: { min: 20, max: 30, step: 5, unit: 'mm' },
    a: { min: 1000, max: 3000, step: 100, unit: 'mm' },
    Fy: { min: 248, max: 345, step: 97, unit: 'MPa' },
    V: { min: 200, max: 1200, step: 10, unit: 'kN' },
  },
  constraints: [
    { rule: 'a slender web', test: (v) => v.h / v.tw >= 150 && v.h / v.tw <= 230 },
    { rule: 'the stiffeners are 0.8 to 1.8 times the web apart', test: (v) => v.a >= 0.8 * v.h && v.a <= 1.8 * v.h && v.a !== v.h },
    { rule: 'both distances stay within a/h = [260/(h/tw)]^2, beyond which kv = 5', test: (v) => { let r; try { r = girderWeb(v); } catch { return false; } return v.a / v.h <= (260 / r.s) ** 2 && r.am / v.h <= (260 / r.s) ** 2; } },
    { rule: 'the shear lies between the two strengths', test: (v) => { let r; try { r = girderWeb(v); } catch { return false; } return v.V >= 1.25 * r.F0 && v.V <= 1.9 * r.F0 && Math.abs(r.am - v.a) >= 0.06 * v.a && 1.37 * Math.sqrt((Math.max(r.kv, r.k) * 200000) / v.Fy) <= 0.97 * r.s; } },
  ],

  stem: 'The web of a welded plate girder is {h} mm high between the flanges and {tw} mm thick. Each flange is {tf} mm thick. F<sub>y</sub> = {Fy} MPa and E = 200 000 MPa. The web is so slender that it buckles in the elastic range: V<sub>n</sub> = 0.6F<sub>y</sub>A<sub>w</sub>C<sub>v</sub> with C<sub>v</sub> = 1.51k<sub>v</sub>E/[(h/t<sub>w</sub>)²F<sub>y</sub>]. A<sub>w</sub> is the full depth of the girder times t<sub>w</sub>. Use φ = 0.90. k<sub>v</sub> = 5 without stiffeners, and k<sub>v</sub> = 5 + 5/(a/h)² with stiffeners a clear distance a apart. Neglect tension field action.',

  figure: figGirderWeb,
  model: girderWeb,
  live: null,

  items: [
    {
      ask: 'Determine the design shear strength without stiffeners.',
      pick: 'F0', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => r.F0 / 0.9 },
        { name: 'noBuckling', value: (v, r) => (0.54 * v.Fy * r.Aw) / 1000 },
        { name: 'kvOne', value: (v, r) => r.F0 / 5 },
        { name: 'noShearFactor', value: (v, r) => r.F0 / 0.6 },
        { name: 'notSquared', value: (v, r) => (0.54 * v.Fy * r.Aw * Math.sqrt((5 * 200000) / v.Fy) * 1.1) / (1000 * r.s) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F0) >= 0.03 * r.F0,
    },
    {
      ask: 'Determine the design shear strength with stiffeners {a} mm apart.',
      pick: 'Fa', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutPhi', value: (v, r) => r.Fa / 0.9 },
        { name: 'noStiffeners', value: (v, r) => r.F0 },
        { name: 'inverted', value: (v, r) => (r.F0 * (5 + 5 * (v.a / v.h) ** 2)) / 5 },
        { name: 'notSquared', value: (v, r) => (r.F0 * (5 + (5 * v.h) / v.a)) / 5 },
        { name: 'leftOutFive', value: (v, r) => (r.F0 * v.h ** 2) / v.a ** 2 },
        { name: 'noBuckling', value: (v, r) => (0.54 * v.Fy * r.Aw) / 1000 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Fa) >= 0.03 * r.Fa,
    },
    {
      ask: 'Near a support the factored shear is {V} kN. What is the largest distance between the stiffeners there?',
      pick: 'am', unit: 'mm', sig: 3,
      distractors: [
        { name: 'inverted', value: (v, r) => v.h * Math.sqrt((r.k - 5) / 5) },
        { name: 'noRoot', value: (v, r) => (5 * v.h) / (r.k - 5) },
        { name: 'noRootInverted', value: (v, r) => (v.h * (r.k - 5)) / 5 },
        { name: 'leftOutFive', value: (v, r) => v.h * Math.sqrt(5 / r.k) },
        { name: 'leftOutPhi', value: (v, r) => v.h * Math.sqrt(5 / (0.9 * r.k - 5)) },
        { name: 'webHeight', value: (v, r) => v.h },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.am) >= 0.03 * r.am,
    },
  ],

  solution: (v, r) => [
    `h/t<sub>w</sub> = ${v.h}/${v.tw} = ${g(r.s)}. A<sub>w</sub> = (${v.h} + 2(${v.tf}))(${v.tw}) = ${r.Aw} mm². C<sub>v</sub> = 1.51(5)(200 000)/[${g(r.s)}²(${v.Fy})] = ${g(r.C0)}. φV<sub>n</sub> = 0.9(0.6)(${v.Fy})(${r.Aw})(${g(r.C0)})/1000 = ${say(r.F0)} kN.`,
    `k<sub>v</sub> = 5 + 5/(${v.a}/${v.h})² = ${g(r.kv)}. The strength grows in the same proportion: ${g(r.F0)}(${g(r.kv)}/5) = ${say(r.Fa)} kN. Stiffeners divide the web into shorter panels, which buckle at a higher load.`,
    `The shear needs k<sub>v</sub> = 5(${v.V}/${g(r.F0)}) = ${g(r.k)}. From 5 + 5/(a/h)² = ${g(r.k)}, a = h√[5/(${g(r.k)} − 5)] = ${say(r.am)} mm. The yield stress has no effect here, because the web buckles before it yields.`,
  ],

  refs: ['NSCP 2015, Section 507: shear strength of webs without tension field action'],

  // Hand-solved: h/tw = 187.5, Aw = 12 400; 163 080(12 400)/(35 156.25 x 1000) = 57.5198 per unit of kv; 5: 287.6; a/h = 1.2: 8.4722: 487.3; 400 kN: 6.95413: 1500 sqrt(5/1.95413).
  reference_instance: { vars: { h: 1500, tw: 8, tf: 25, a: 1800, Fy: 248, V: 400 }, answers: ['288', '487', '2400'] },

  status: 'verified',
  bank_version: null,
};
