// PSAD-PSC-BURST-001 — end of a post-tensioned beam: splitting force behind the anchor, its place, stirrups.
// Situation. Original scenario and wording (ROADMAP §3).
import { burstingForce } from '../../../js/models/burstingForce.js';
import { figBurst } from '../../../js/figures/hooksAndLacing.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-PSC-BURST-001',
  subject: 'PSAD',
  topic: 'Prestressed Concrete Beams',
  topic_id: 'psad.prestressed-concrete-beams',
  subtopic_id: 'psad.prestressed-concrete-beams.service-stresses',
  archetype: 'End of a post-tensioned beam: splitting force behind the anchor, its place, stirrups',
  format: 'situation',
  board_frequency: '9/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    Pj: { min: 1500, max: 5000, step: 50, unit: 'kN' },
    H: { min: 900, max: 1800, step: 50, unit: 'mm' },
    ha: { min: 200, max: 400, step: 10, unit: 'mm' },
    e: { min: 50, max: 250, step: 10, unit: 'mm' },
    fy: { min: 414, max: 415, step: 1, unit: 'MPa' },
  },
  constraints: [
    { rule: 'one grade of steel', test: (v) => v.fy === 414 },
    { rule: 'the plate fits the force and the beam', test: (v) => v.ha >= 0.18 * v.H && v.H / 2 - v.e >= 1.5 * v.ha && v.e <= v.H / 6 && v.e >= 0.05 * v.H && v.Pj >= 8 * v.ha && v.Pj <= 14 * v.ha },
  ],

  stem: 'A post-tensioned beam has a solid rectangular end block {H} mm deep. One level tendon is anchored there with a plate {ha} mm high, {e} mm below the centroid of the section. The largest jacking force is {Pj} kN, and its load factor is 1.2. Behind the plate the force spreads over the depth of the beam and tends to split the concrete. The simplified equations for anchorage zones give T<sub>burst</sub> = 0.25P<sub>pu</sub>(1 − h<sub>anc</sub>/h) and d<sub>burst</sub> = 0.5(h − 2e<sub>anc</sub>).',

  figure: figBurst,
  model: burstingForce,
  live: null,

  items: [
    {
      ask: 'Determine the factored bursting (splitting) force T<sub>burst</sub>.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'noFactor', value: (v, r) => r.T / 1.2 },
        { name: 'noPlate', value: (v, r) => 0.25 * r.Pu },
        { name: 'plateOnly', value: (v, r) => (0.25 * r.Pu * v.ha) / v.H },
        { name: 'halfForce', value: (v, r) => 2 * r.T },
        { name: 'withPhi', value: (v, r) => 0.85 * r.T },
        { name: 'eccentric', value: (v, r) => 0.25 * r.Pu * (1 - v.ha / (v.H - 2 * v.e)) },
        { name: 'liveFactor', value: (v, r) => (1.6 * r.T) / 1.2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'How far from the plate does the center of this force lie?',
      pick: 'd', unit: 'mm', sig: 3,
      distractors: [
        { name: 'middleOfDepth', value: (v, r) => v.H / 2 },
        { name: 'oneE', value: (v, r) => 0.5 * (v.H - v.e) },
        { name: 'added', value: (v, r) => 0.5 * (v.H + 2 * v.e) },
        { name: 'wholeDepth', value: (v, r) => v.H },
        { name: 'afterPlate', value: (v, r) => 0.5 * (v.H - v.ha) },
        { name: 'quarter', value: (v, r) => 0.25 * (v.H - 2 * v.e) },
        { name: 'noHalf', value: (v, r) => v.H - 2 * v.e },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.03 * r.d,
    },
    {
      ask: 'What area of closed stirrups with f<sub>y</sub> = {fy} MPa must be placed around this point? Use φ = 0.85 for anchorage zones.',
      pick: 'As', unit: 'mm²', sig: 3,
      distractors: [
        { name: 'noPhi', value: (v, r) => (1000 * r.T) / v.fy },
        { name: 'shearPhi', value: (v, r) => (1000 * r.T) / (0.75 * v.fy) },
        { name: 'tensionPhi', value: (v, r) => (1000 * r.T) / (0.9 * v.fy) },
        { name: 'noFactor', value: (v, r) => r.As / 1.2 },
        { name: 'multiplied', value: (v, r) => (850 * r.T) / v.fy },
        { name: 'serviceStress', value: (v, r) => (1000 * r.T) / (0.6 * v.fy) },
        { name: 'noPlate', value: (v, r) => (250 * r.Pu) / (0.85 * v.fy) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.As) >= 0.03 * r.As,
    },
  ],

  solution: (v, r) => [
    `P<sub>pu</sub> = 1.2(${v.Pj}) = ${g(r.Pu)} kN. T<sub>burst</sub> = 0.25(${g(r.Pu)})(1 − ${v.ha}/${v.H}) = ${say(r.T)} kN. A higher plate spreads the force from the start and splits the concrete less. The simplified equations apply because the edge of the beam is at least 1.5 plate heights away from the tendon.`,
    `d<sub>burst</sub> = 0.5[${v.H} − 2(${v.e})] = ${say(r.d)} mm. The force spreads over a depth of h − 2e that is centered on the tendon.`,
    `A<sub>s</sub> = T<sub>burst</sub>/(φf<sub>y</sub>) = ${g(1000 * r.T)}/[0.85(${v.fy})] = ${say(r.As)} mm². Both legs of a stirrup count. The stirrups are spread along the beam around the point found above. The small zone right behind the plate needs its own spiral.`,
  ],

  refs: ['NSCP 2015, Section 425.9: post-tensioned anchorage zones'],

  // Hand-solved: 3600; 0.25(3600)(1 - 300/1250) = 684; 0.5(1250 - 200) = 525; 684 000/351.9 = 1943.73.
  reference_instance: { vars: { Pj: 3000, H: 1250, ha: 300, e: 100, fy: 414 }, answers: ['684', '525', '1940'] },

  status: 'verified',
  bank_version: null,
};
