// HGE-FLOW-SHAFTSPILL-001 — round shaft spillway: flow over the rim, flow that the throat can take, water level at which the throat takes over.
// Situation. Original scenario and wording (ROADMAP §3).
import { shaftSpillway } from '../../../js/models/shaftSpillway.js';
import { figShaftSpill } from '../../../js/figures/barriersAndShafts.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-FLOW-SHAFTSPILL-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.orifices-weirs',
  archetype: 'Round shaft spillway: flow over the rim, flow that the throat can take, water level at which the throat takes over',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    D: { min: 4, max: 12, step: 0.5, unit: 'm' },
    h: { min: 0.3, max: 1.2, step: 0.05, unit: 'm' },
    C: { min: 1.8, max: 2.1, step: 0.05, unit: '' },
    d: { min: 1, max: 3, step: 0.1, unit: 'm' },
    z: { min: 5, max: 20, step: 0.5, unit: 'm' },
    k: { min: 0.7, max: 0.9, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'the rim decides at this level', test: (v) => { let r; try { r = shaftSpillway(v); } catch { return false; } return r.T >= 1.08 * r.Q && r.T <= 2.5 * r.Q; } },
    { rule: 'a level at which the rim still works as a weir', test: (v) => { let r; try { r = shaftSpillway(v); } catch { return false; } return r.x <= 0.225 * v.D; } },
    { rule: 'a rim much wider than the throat', test: (v) => v.D >= 2.2 * v.d },
  ],

  stem: 'A reservoir spills through a round shaft. The rim of the shaft has a diameter of {D} m, and the water flows over the whole rim as over a weir: Q = CLh^1.5 with C = {C} and L = length of the rim. The shaft narrows to a throat {d} m in diameter, {z} m below the rim. Below the throat a tunnel carries the water away at the pressure of the air.',

  figure: figShaftSpill,
  model: shaftSpillway,
  live: null,

  items: [
    {
      ask: 'The water stands {h} m above the rim. How much flows over the rim?',
      pick: 'Q', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'diameterForLength', value: (v, r) => v.C * v.D * v.h ** 1.5 },
        { name: 'radiusForDiameter', value: (v, r) => 2 * r.Q },
        { name: 'powerLeftOut', value: (v, r) => v.C * Math.PI * v.D * v.h },
        { name: 'squareRoot', value: (v, r) => v.C * Math.PI * v.D * Math.sqrt(v.h) },
        { name: 'squared', value: (v, r) => v.C * Math.PI * v.D * v.h * v.h },
        { name: 'half', value: (v, r) => r.Q / 2 },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.Q },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.Q) >= 0.03 * r.Q,
    },
    {
      ask: 'How much could the throat take at this water level? Its discharge coefficient is {k}.',
      pick: 'T', unit: 'm³/s', sig: 3,
      distractors: [
        { name: 'noCoefficient', value: (v, r) => r.T / v.k },
        { name: 'rimLeftOut', value: (v, r) => v.k * ((Math.PI * v.d * v.d) / 4) * Math.sqrt(19.62 * v.z) },
        { name: 'headAboveRimOnly', value: (v, r) => v.k * ((Math.PI * v.d * v.d) / 4) * Math.sqrt(19.62 * v.h) },
        { name: 'radiusForDiameter', value: (v, r) => 4 * r.T },
        { name: 'twoLeftOut', value: (v, r) => r.T / Math.SQRT2 },
        { name: 'coefficientTwice', value: (v, r) => v.k * r.T },
        { name: 'half', value: (v, r) => r.T / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.T) >= 0.03 * r.T,
    },
    {
      ask: 'How high above the rim must the water stand until the rim passes as much as this throat flow?',
      pick: 'x', unit: 'm', sig: 3,
      distractors: [
        { name: 'inProportion', value: (v, r) => (v.h * r.T) / r.Q },
        { name: 'squareRoot', value: (v, r) => v.h * Math.sqrt(r.T / r.Q) },
        { name: 'powerTurned', value: (v, r) => v.h * (r.T / r.Q) ** 1.5 },
        { name: 'lessWater', value: (v, r) => v.h * (r.Q / r.T) ** (2 / 3) },
        { name: 'double', value: (v, r) => 2 * r.x },
        { name: 'halfAgain', value: (v, r) => 1.5 * r.x },
        { name: 'half', value: (v, r) => r.x / 2 },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.x) >= 0.03 * r.x,
    },
  ],

  solution: (v, r) => [
    `The rim is π(${v.D}) = ${g(Math.PI * v.D)} m long. Q = ${v.C}(${g(Math.PI * v.D)})(${v.h})<sup>1.5</sup> = ${say(r.Q)} m³/s.`,
    `The throat works like a hole under a head of ${v.z} + ${v.h} = ${g(v.z + v.h)} m. T = ${v.k}[π(${v.d})²/4]√[2(9.81)(${g(v.z + v.h)})] = ${say(r.T)} m³/s. The rim passes less, so the rim decides the flow now.`,
    `${g(r.T)} = ${v.C}(${g(Math.PI * v.D)})x<sup>1.5</sup>, so x = (${g(r.T / (v.C * Math.PI * v.D))})<sup>2/3</sup> = ${say(r.x)} m. Above this level the shaft fills up, and the throat decides. Then the flow grows very little when the reservoir rises further. This is why a shaft spillway needs a good reserve for large floods.`,
  ],

  refs: ['Hydraulics: weirs and orifices'],

  // Hand-solved: 1.9(18.84956)(0.464758) = 16.6449; 0.8(2.010619)(12.98969) = 20.8939; 0.583399^(2/3) = 0.69817.
  reference_instance: { vars: { D: 6, h: 0.6, C: 1.9, d: 1.6, z: 8, k: 0.8 }, answers: ['16.6', '20.9', '0.698'] },

  status: 'verified',
  bank_version: null,
};
