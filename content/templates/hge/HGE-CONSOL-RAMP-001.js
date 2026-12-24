// HGE-CONSOL-RAMP-001 — fill that is raised slowly on clay: consolidation, settlement still to come, time to 90%.
// Situation. Original scenario and wording (ROADMAP §3).
import { rampedFill } from '../../../js/models/rampedFill.js';
import { figRampedFill } from '../../../js/figures/stripsAndSprinklers.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-CONSOL-RAMP-001',
  subject: 'HGE',
  topic: 'Consolidation and Settlement',
  topic_id: 'hge.consolidation-and-settlement',
  subtopic_id: 'hge.consolidation-and-settlement.consolidation-rate',
  archetype: 'Fill that is raised slowly on clay: consolidation, settlement still to come, time to 90%',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    S: { min: 300, max: 900, step: 20, unit: 'mm' },
    H: { min: 3, max: 6, step: 0.5, unit: 'm' },
    cv: { min: 1.5, max: 4, step: 0.1, unit: 'm²/year' },
    tc: { min: 4, max: 10, step: 2, unit: 'months' },
    t: { min: 12, max: 24, step: 1, unit: 'months' },
  },
  constraints: [
    { rule: 'the clay is 25 to 58% done', test: (v) => { let r; try { r = rampedFill(v); } catch { return false; } return r.U >= 25 && r.U <= 58; } },
  ],

  stem: 'A road fill is raised evenly during {tc} months on a layer of clay with sand above and below it. It is {H} m from the middle of the clay to the sand on either side, and c<sub>v</sub> = {cv} m²/year. The final settlement will be {S} mm. Take the whole load as if it came at once in the middle of the building time. Use T<sub>v</sub> = (π/4)U² up to 60% and T<sub>v</sub> = 0.848 for 90%.',

  figure: figRampedFill,
  model: rampedFill,
  live: null,

  items: [
    {
      ask: 'What average degree of consolidation has the clay reached {t} months after the start of the work?',
      pick: 'U', unit: '%', sig: 3,
      distractors: [
        { name: 'fromStart', value: (v, r) => 200 * Math.sqrt((v.cv * v.t) / 12 / (v.H * v.H) / Math.PI) },
        { name: 'fromEnd', value: (v, r) => 200 * Math.sqrt((v.cv * (v.t - v.tc)) / 12 / (v.H * v.H) / Math.PI) },
        { name: 'wholeThickness', value: (v, r) => r.U / 2 },
        { name: 'timeFactor', value: (v, r) => 100 * r.Tv },
        { name: 'leftOutRoot', value: (v, r) => (400 * r.Tv) / Math.PI },
        { name: 'leftToGo', value: (v, r) => 100 - r.U },
      ],
      valid: (x, v, r) => x > 0 && x < 100 && Math.abs(x - r.U) >= 0.03 * r.U,
    },
    {
      ask: 'How much settlement is still to come then?',
      pick: 'd', unit: 'mm', sig: 3,
      distractors: [
        { name: 'alreadyDone', value: (v, r) => v.S - r.d },
        { name: 'fromStart', value: (v, r) => v.S * (1 - 2 * Math.sqrt((v.cv * v.t) / 12 / (v.H * v.H) / Math.PI)) },
        { name: 'fromEnd', value: (v, r) => v.S * (1 - 2 * Math.sqrt((v.cv * (v.t - v.tc)) / 12 / (v.H * v.H) / Math.PI)) },
        { name: 'byTimeFactor', value: (v, r) => v.S * (1 - r.Tv) },
        { name: 'wholeThickness', value: (v, r) => v.S * (1 - r.U / 200) },
        { name: 'ofNinety', value: (v, r) => 0.9 * v.S * (1 - r.U / 100) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.d) >= 0.03 * r.d,
    },
    {
      ask: 'How many months after the start of the work does the clay reach 90%?',
      pick: 't90', unit: 'months', sig: 3,
      distractors: [
        { name: 'leftOutStart', value: (v, r) => r.t90 - v.tc / 2 },
        { name: 'wholeBuildingTime', value: (v, r) => r.t90 + v.tc / 2 },
        { name: 'wholeThickness', value: (v, r) => 4 * (r.t90 - v.tc / 2) + v.tc / 2 },
        { name: 'usedSmallFormula', value: (v, r) => (12 * Math.PI * 0.81 * v.H * v.H) / 4 / v.cv + v.tc / 2 },
        { name: 'scaledUp', value: (v, r) => (90 / r.U) * v.t },
        { name: 'inYears', value: (v, r) => (r.t90 - v.tc / 2) / 12 + v.tc / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.t90) >= 0.8,
    },
  ],

  solution: (v, r) => [
    `Count the time from the middle of the building time: ${v.t} − ${v.tc}/2 = ${v.t - v.tc / 2} months. Water leaves at the top and the bottom, so H = ${v.H} m. T<sub>v</sub> = ${v.cv}(${v.t - v.tc / 2}/12)/${v.H}² = ${g(r.Tv)}. U = √(4T<sub>v</sub>/π) = ${say(r.U)}%.`,
    `${v.S}(1 − ${g(r.U / 100)}) = ${say(r.d)} mm.`,
    `0.848(${v.H})²/${v.cv} = ${g((0.848 * v.H * v.H) / v.cv)} years = ${g(r.t90 - v.tc / 2)} months after the middle of the building time. From the start of the work: ${say(r.t90)} months. If the road must open sooner, drains or extra fill are needed.`,
  ],

  refs: ['Geotechnical: rate of consolidation, load that grows with time'],

  // Hand-solved: 39.9; 301; 84.4.
  reference_instance: { vars: { S: 500, H: 4, cv: 2, tc: 6, t: 15 }, answers: ['39.9', '301', '84.4'] },

  status: 'verified',
  bank_version: null,
};
