// HGE-FP-CAPIL-001 — surface tension: capillary rise in a tube, least tube for a given error, pressure in a drop.
// Situation. Original scenario and wording (ROADMAP §3).
import { capillaryRise } from '../../../js/models/capillaryRise.js';
import { figCapillaryTube } from '../../../js/figures/groundWorks.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-FP-CAPIL-001',
  subject: 'HGE',
  topic: 'Fluid Properties',
  topic_id: 'hge.fluid-properties',
  subtopic_id: 'hge.fluid-properties.surface-tension',
  archetype: 'Surface tension: capillary rise in a tube, least tube for a given error, pressure in a drop',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 1,

  vars: {
    d: { min: 0.8, max: 2, step: 0.1, unit: 'mm' },
    s: { min: 70, max: 75, step: 0.5, unit: 'mN/m' },
    theta: { min: 10, max: 40, step: 5, unit: '°' },
    lim: { min: 5.5, max: 10, step: 0.5, unit: 'mm' },
    D: { min: 0.4, max: 2, step: 0.2, unit: 'mm' },
  },
  constraints: [
    { rule: 'the allowed rise is at most 60% of the rise in this tube', test: (v) => v.lim <= 0.6 * capillaryRise(v).rise },
  ],

  stem: 'Water with a surface tension of {s} mN/m and a unit weight of 9.81 kN/m³ stands in an open tank. A glass tube with an inside diameter of {d} mm is dipped into it to read the level. Take the tube as narrow, and neglect the water in the curved surface. The water meets the glass at a contact angle of {theta}°. In a second tube, the capillary rise must not be more than {lim} mm. A drop of the same water, {D} mm in diameter, falls through the air.',

  figure: figCapillaryTube,
  model: capillaryRise,
  live: null,

  items: [
    {
      ask: 'How high does the water rise in the first tube by capillarity?',
      pick: 'rise', unit: 'mm', sig: 3,
      distractors: [
        { name: 'leftOutContactAngle', value: (v, r) => r.rise / Math.cos((v.theta * Math.PI) / 180) },
        { name: 'usedSineOfAngle', value: (v, r) => r.rise * Math.tan((v.theta * Math.PI) / 180) },
        { name: 'usedDiameterAsRadius', value: (v, r) => r.rise / 2 },
        { name: 'usedRadiusAsDiameter', value: (v, r) => 2 * r.rise },
      ],
    },
    {
      ask: 'What is the least inside diameter of the second tube, for the same contact angle?',
      pick: 'dmin', unit: 'mm', sig: 3,
      distractors: [
        { name: 'gaveTheRadius', value: (v, r) => r.dmin / 2 },
        { name: 'leftOutContactAngle', value: (v, r) => r.dmin / Math.cos((v.theta * Math.PI) / 180) },
        { name: 'invertedTheRatio', value: (v, r) => (v.d * v.lim) / r.rise },
        { name: 'usedSquareRoot', value: (v, r) => v.d * Math.sqrt(r.rise / v.lim) },
        { name: 'doubledTheDiameter', value: (v, r) => 2 * r.dmin },
      ],
    },
    {
      ask: 'By how much is the pressure inside the drop greater than the pressure outside?',
      pick: 'p', unit: 'Pa', sig: 3,
      distractors: [
        { name: 'usedSoapBubble', value: (v, r) => 2 * r.p },
        { name: 'usedLiquidJet', value: (v, r) => r.p / 2 },
        { name: 'usedContactAngle', value: (v, r) => r.p * Math.cos((v.theta * Math.PI) / 180) },
        { name: 'usedOneOverDiameter', value: (v, r) => r.p / 4 },
      ],
    },
  ],

  solution: (v, r) => [
    `The pull of the surface around the tube carries the raised water: σ(πd)cos θ = γ(πd²/4)h, so h = 4σ cos θ/(γd).`,
    `h = 4(${v.s}×10⁻³)(cos ${v.theta}°)/[9810(${v.d}×10⁻³)] = ${g(r.rise / 1000)} m = ${f(r.rise)} mm.`,
    `The rise varies inversely with the diameter, so for ${v.lim} mm: d = ${v.d}(${g(r.rise)}/${v.lim}) = ${f(r.dmin)} mm.`,
    `Cut the drop in half. The pressure on the circle balances the pull around its edge: p(πD²/4) = σ(πD), so p = 4σ/D = 4(${v.s}×10⁻³)/(${v.D}×10⁻³) = ${f(r.p)} Pa.`,
  ],

  refs: ['Surface tension: h = 4σ cos θ/(γd) for a tube; p = 4σ/D for a drop'],

  // Hand-solved: h = 4(0.073)(0.93969)/(9810 × 0.002) = 13.99 mm; d = 2(13.985)/6 = 4.66 mm; p = 0.292/0.0004 = 730 Pa.
  reference_instance: { vars: { d: 2, s: 73, theta: 20, lim: 6, D: 0.4 }, answers: ['14.0', '4.66', '730'] },

  status: 'verified',
  bank_version: null,
};
