// PSAD-CODE-ANCHOR-001 — headed bolt cast near an edge: basic breakout strength, design strength, depth for the same strength far from edges.
// Situation. Original scenario and wording (ROADMAP §3).
import { headedAnchor } from '../../../js/models/headedAnchor.js';
import { figHeadedAnchor } from '../../../js/figures/leavesAndLids.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-ANCHOR-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.concrete-steel-provisions',
  archetype: 'Headed bolt cast near an edge: basic breakout strength, design strength, depth for the same strength far from edges',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    hef: { min: 150, max: 350, step: 10, unit: 'mm' },
    ca: { min: 100, max: 400, step: 10, unit: 'mm' },
    fc: { min: 21, max: 35, step: 1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'the edge is near', test: (v) => v.ca >= 0.5 * v.hef && v.ca <= 1.25 * v.hef },
  ],

  stem: 'A single headed bolt is cast into the top of a concrete foundation and is pulled straight up. The effective depth of its head is {hef} mm. One edge of the foundation is {ca} mm from the bolt, and the other edges are far away. f\'<sub>c</sub> = {fc} MPa. The concrete has normal weight and may be cracked, and there is no extra steel around the bolt. The failure is a cone of concrete that breaks out, with sides that reach 1.5h<sub>ef</sub> from the bolt.',

  figure: figHeadedAnchor,
  model: headedAnchor,
  live: null,

  items: [
    {
      ask: 'Determine the basic breakout strength far from edges, N<sub>b</sub> = 10√f\'<sub>c</sub> h<sub>ef</sub><sup>1.5</sup>.',
      pick: 'Nb', unit: 'kN', sig: 3,
      distractors: [
        { name: 'postInstalled', value: (v, r) => 0.7 * r.Nb },
        { name: 'steelPhi', value: (v, r) => 0.75 * r.Nb },
        { name: 'uncracked', value: (v, r) => 1.25 * r.Nb },
        { name: 'cylinder', value: (v, r) => (10 * Math.sqrt(v.fc) * v.hef ** 2) / 1e4 },
        { name: 'withEdge', value: (v, r) => (r.ratio) * r.Nb },
        { name: 'edgeFactorToo', value: (v, r) => r.ed * r.Nb },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Nb) >= 0.03 * r.Nb,
    },
    {
      ask: 'Determine the design breakout strength of this bolt with φ = 0.70. Use A<sub>Nc</sub>/A<sub>Nco</sub> and the edge factor ψ<sub>ed</sub> = 0.7 + 0.3c<sub>a</sub>/(1.5h<sub>ef</sub>).',
      pick: 'Nd', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noEdgeFactor', value: (v, r) => r.Nd / r.ed },
        { name: 'noAreaRatio', value: (v, r) => 0.7 * r.ed * r.Nb },
        { name: 'farFromEdge', value: (v, r) => 0.7 * r.Nb },
        { name: 'noPhi', value: (v, r) => r.Nd / 0.7 },
        { name: 'uncracked', value: (v, r) => 1.25 * r.Nd },
        { name: 'edgeOnly', value: (v, r) => 0.7 * (v.ca / (1.5 * v.hef)) * r.ed * r.Nb },
        { name: 'squaredRatio', value: (v, r) => r.Nd * r.ratio },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Nd) >= 0.03 * r.Nd,
    },
    {
      ask: 'What effective depth would a bolt far from all edges need for the same design strength?',
      pick: 'he', unit: 'mm', sig: 3,
      distractors: [
        { name: 'proportional', value: (v, r) => v.hef * r.ratio * r.ed },
        { name: 'squareRoot', value: (v, r) => v.hef * Math.sqrt(r.ratio * r.ed) },
        { name: 'ratioOnly', value: (v, r) => v.hef * r.ratio ** (2 / 3) },
        { name: 'power', value: (v, r) => v.hef * (r.ratio * r.ed) ** 1.5 },
        { name: 'edgeOnly', value: (v, r) => v.hef * r.ed ** (2 / 3) },
        { name: 'withPhi', value: (v, r) => v.hef * (0.7 * r.ratio * r.ed) ** (2 / 3) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.he) >= 0.02 * r.he,
    },
  ],

  solution: (v, r) => [
    `N<sub>b</sub> = 10√${v.fc}(${v.hef})<sup>1.5</sup> = ${g(1000 * r.Nb)} N = ${say(r.Nb)} kN.`,
    `The code takes the base of the cone as a square. Far from edges it would cover (3h<sub>ef</sub>)² = 9(${v.hef})² = ${r.A0} mm² at the surface. The edge cuts it: A<sub>Nc</sub> = (${v.ca} + ${g(1.5 * v.hef)})(${3 * v.hef}) = ${g(r.A)} mm². The ratio is ${g(r.ratio)}. ψ<sub>ed</sub> = 0.7 + 0.3(${v.ca})/${g(1.5 * v.hef)} = ${g(r.ed)}. φN<sub>cb</sub> = 0.70(${g(r.ratio)})(${g(r.ed)})(${g(r.Nb)}) = ${say(r.Nd)} kN.`,
    `The strength grows with h<sub>ef</sub><sup>1.5</sup>. So h = ${v.hef}[${g(r.ratio)}(${g(r.ed)})]<sup>2/3</sup> = ${say(r.he)} mm. The strength of the steel bolt and the pullout of its head must be checked too, and the smallest of these strengths governs.`,
  ],

  refs: ['NSCP 2015, Section 417.4.2: concrete breakout strength of anchors in tension'],

  // Hand-solved: 250 mm, 28 MPa: 52.915(3952.85) = 209.165; edge 180: 555/750 = 0.74; 0.7 + 54/375 = 0.844; 0.7(0.62456); 250(0.62456)^(2/3).
  reference_instance: { vars: { hef: 250, ca: 180, fc: 28 }, answers: ['209', '91.4', '183'] },

  status: 'verified',
  bank_version: null,
};
