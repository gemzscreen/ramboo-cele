// PSAD-SOM-CHANNELTWIST-001 — channel used as a cantilever: force in the flanges, shear center, stress from twisting.
// Situation. Original scenario and wording (ROADMAP §3).
import { channelTwist } from '../../../js/models/channelTwist.js';
import { figChannelTwist } from '../../../js/figures/propsAndAnchors.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-SOM-CHANNELTWIST-001',
  subject: 'PSAD',
  topic: 'Strength of Materials',
  topic_id: 'psad.strength-of-materials',
  subtopic_id: 'psad.strength-of-materials.beam-stresses',
  archetype: 'Channel used as a cantilever: force in the flanges, shear center, stress from twisting',
  format: 'situation',
  board_frequency: '12/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    b: { min: 60, max: 110, step: 5, unit: 'mm' },
    h: { min: 140, max: 300, step: 10, unit: 'mm' },
    tf: { min: 9, max: 14, step: 1, unit: 'mm' },
    tw: { min: 5, max: 9, step: 1, unit: 'mm' },
    V: { min: 3, max: 20, step: 1, unit: 'kN' },
  },
  constraints: [
    { rule: 'the web is thinner than the flanges', test: (v) => v.tw < v.tf },
    { rule: 'the stress from twisting is 30 to 110 MPa', test: (v) => { let r; try { r = channelTwist(v); } catch { return false; } return r.q >= 30 && r.q <= 110; } },
  ],

  stem: 'A steel channel with a level top and bottom flange is a cantilever. The flanges are {b} mm wide, measured from the middle of the web, and {tf} mm thick. The web is {tw} mm thick, and the middles of the flanges are {h} mm apart. A vertical load of {V} kN hangs from the free end. Treat the walls as thin, and use I = t<sub>w</sub>h³/12 + bt<sub>f</sub>h²/2.',

  figure: figChannelTwist,
  model: channelTwist,
  live: null,

  items: [
    {
      ask: 'When the channel bends without twisting, what force do the shear stresses give along each flange?',
      pick: 'H', unit: 'kN', sig: 3,
      distractors: [
        { name: 'fullTriangle', value: (v, r) => 2 * r.H },
        { name: 'likeWeb', value: (v, r) => (v.V * v.b) / v.h },
        { name: 'halfTriangle', value: (v, r) => r.H / 2 },
        { name: 'flangesOnly', value: (v, r) => (v.V * v.b) / (2 * v.h) },
        { name: 'byArea', value: (v, r) => (v.V * v.b * v.tf) / (2 * v.b * v.tf + v.h * v.tw) },
        { name: 'wholeLoad', value: (v, r) => v.V },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.H) >= 0.03 * r.H,
    },
    {
      ask: 'How far from the middle of the web must the load act, so that the channel does not twist?',
      pick: 'e', unit: 'mm', sig: 3,
      distractors: [
        { name: 'centroid', value: (v, r) => (v.b * v.b * v.tf) / (2 * v.b * v.tf + v.h * v.tw) },
        { name: 'halfFlange', value: (v, r) => v.b / 2 },
        { name: 'doubled', value: (v, r) => 2 * r.e },
        { name: 'halfOnly', value: (v, r) => r.e / 2 },
        { name: 'leftOutThree', value: (v, r) => (v.b * v.b * v.tf) / (6 * v.b * v.tf + v.h * v.tw) },
        { name: 'noWeb', value: (v, r) => (3 * v.b) / 7 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.e) >= 0.03 * r.e,
    },
    {
      ask: 'The load hangs in the line of the web instead. What largest shear stress does the twisting alone cause? Use uniform torsion, which leaves out the restraint at the fixed end.',
      pick: 'q', unit: 'MPa', sig: 3,
      distractors: [
        { name: 'webThickness', value: (v, r) => (1000 * r.T * v.tw) / (1000 * r.J) },
        { name: 'leftOutThird', value: (v, r) => r.q / 3 },
        { name: 'oneFlange', value: (v, r) => (1000 * r.T * v.tf * 3) / (v.b * v.tf ** 3 + v.h * v.tw ** 3) },
        { name: 'halfThickness', value: (v, r) => r.q / 2 },
        { name: 'plainShear', value: (v, r) => (1000 * v.V) / (v.h * v.tw) },
        { name: 'asClosed', value: (v, r) => (1000 * r.T) / (2 * v.b * v.h * v.tw) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
  ],

  solution: (v, r) => [
    `I = ${g(r.I)} × 10⁶ mm⁴. In a flange the shear flow grows evenly from zero at the tip to Vbt<sub>f</sub>h/(2I) at the web. Its sum is H = Vb²t<sub>f</sub>h/(4I) = ${v.V}(${v.b})²(${v.tf})(${v.h})/[4(${g(r.I)} × 10⁶)] = ${say(r.H)} kN.`,
    `The two flange forces form a couple of ${g(r.H)}(${v.h}) = ${g(r.H * v.h)} kN·mm. The load balances it when it acts at e = ${g(r.H * v.h)}/${v.V} = ${say(r.e)} mm from the middle of the web, on the side away from the flanges. This point is the shear center.`,
    `T = ${v.V}(${g(r.e)}) = ${g(r.T)} N·m. For an open section J = Σbt³/3 = ${g(r.J)} × 10³ mm⁴. τ = Tt<sub>f</sub>/J = ${say(r.q)} MPa. The average shear stress in the web from the load itself is only about ${Number(((1000 * v.V) / (v.h * v.tw)).toPrecision(2))} MPa, so a channel should be held against twisting.`,
  ],

  refs: ['Strength of materials: shear flow, shear center, torsion of open sections'],

  // Hand-solved: 3; 42.9; 80.
  reference_instance: { vars: { b: 100, h: 200, tf: 10, tw: 5, V: 14 }, answers: ['3.00', '42.9', '80.0'] },

  status: 'verified',
  bank_version: null,
};
