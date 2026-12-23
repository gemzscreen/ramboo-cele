// HGE-PERM-BOIL-001 — upward flow through sand: submerged unit weight, effective stress, head at boiling.
// Situation. Original scenario and wording (ROADMAP §3).
import { upwardSeepage } from '../../../js/models/upwardSeepage.js';
import { figUpwardSeepage } from '../../../js/figures/waterAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-PERM-BOIL-001',
  subject: 'HGE',
  topic: 'Fluid Flow through Soil Mass',
  topic_id: 'hge.fluid-flow-through-soil-mass',
  subtopic_id: 'hge.fluid-flow-through-soil-mass.seepage-stress',
  archetype: 'Upward flow through sand: submerged unit weight, effective stress, head at boiling',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    z: { min: 1.5, max: 4, step: 0.25, unit: 'm' },
    h: { min: 0.4, max: 2.5, step: 0.1, unit: 'm' },
    Gs: { min: 2.64, max: 2.7, step: 0.01, unit: '' },
    e: { min: 0.5, max: 0.85, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'the head is 25% to 75% of what makes the sand boil', test: (v) => { const b = ((v.Gs - 1) / (1 + v.e)) * v.z; return v.h >= 0.25 * b && v.h <= 0.75 * b; } },
    { rule: 'the head at boiling differs from the thickness by 4% or more', test: (v) => Math.abs((v.Gs - 1) / (1 + v.e) - 1) >= 0.04 },
  ],

  stem: 'A tank holds a layer of sand {z} m thick, with water over it that spills at a fixed level. A pipe feeds water to the bottom of the sand from a reservoir whose surface is {h} m above the spill level, so water flows up through the sand. The sand has a specific gravity of {Gs} and a void ratio of {e}. Neglect losses in the pipe.',

  figure: figUpwardSeepage,
  model: upwardSeepage,
  live: null,

  items: [
    {
      ask: 'Determine the submerged unit weight of the sand.',
      pick: 'sub', unit: 'kN/m³', sig: 3,
      distractors: [
        { name: 'gaveSaturatedUnitWeight', value: (v, r) => r.sub + 9.81 },
        { name: 'gaveDryUnitWeight', value: (v, r) => (9.81 * v.Gs) / (1 + v.e) },
        { name: 'leftOutVoids', value: (v, r) => 9.81 * (v.Gs - 1) },
        { name: 'usedPorosity', value: (v, r) => (9.81 * (v.Gs - 1)) / (1 + v.e / (1 + v.e)) },
        { name: 'subtractedVoidRatio', value: (v, r) => (9.81 * (v.Gs - v.e)) / (1 + v.e) },
        { name: 'subtractedWaterFromDry', value: (v, r) => (9.81 * (v.Gs - 1 - v.e)) / (1 + v.e) },
      ],
    },
    {
      ask: 'Determine the effective stress at the middle of the sand layer while the water flows.',
      pick: 'eff', unit: 'kPa', sig: 3,
      distractors: [
        { name: 'leftOutSeepage', value: (v, r) => r.still },
        { name: 'assumedDownwardFlow', value: (v, r) => (v.z / 2) * (r.sub + 9.81 * r.i) },
        { name: 'usedWholeHead', value: (v, r) => Math.abs(r.still - 9.81 * v.h) },
        { name: 'gaveStressAtBottom', value: (v, r) => 2 * r.eff },
        { name: 'gaveSeepagePressure', value: (v, r) => (9.81 * v.h) / 2 },
      ],
    },
    {
      ask: 'Determine the height of the reservoir above the spill level at which the sand would boil.',
      pick: 'boil', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedThicknessOfSand', value: (v, r) => v.z },
        { name: 'usedSaturatedUnitWeight', value: (v, r) => ((r.sub + 9.81) / 9.81) * v.z },
        { name: 'usedMiddleOfLayer', value: (v, r) => r.boil / 2 },
        { name: 'gaveExtraHead', value: (v, r) => r.boil - v.h },
        { name: 'leftOutVoids', value: (v, r) => (v.Gs - 1) * v.z },
      ],
    },
  ],

  solution: (v, r) => [
    `Submerged unit weight: γ′ = γ<sub>w</sub>(G<sub>s</sub> − 1)/(1 + e) = 9.81(${v.Gs} − 1)/(1 + ${v.e}) = ${say(r.sub)} kN/m³.`,
    `Hydraulic gradient: ${v.h}/${v.z} = ${g(r.i)}. Each meter of sand loses ${g(r.i)}(9.81) = ${g(9.81 * r.i)} kPa of effective stress to the upward flow.`,
    `At ${g(v.z / 2)} m into the sand: ${g(v.z / 2)}(${g(r.sub)} − ${g(9.81 * r.i)}) = ${say(r.eff)} kPa.`,
    `The sand boils when iγ<sub>w</sub> = γ′: h = ${v.z}(${g(r.sub)}/9.81) = ${say(r.boil)} m.`,
  ],

  refs: ['Effective stress with upward seepage: σ′ = z(γ′ − iγw)', 'Critical gradient: (Gs − 1)/(1 + e)'],

  // Hand-solved: 9.81(1.65)/1.5 = 10.791; i = 0.4; 1.5(10.791 - 3.924) = 10.30; 3(1.1) = 3.30.
  reference_instance: { vars: { z: 3, h: 1.2, Gs: 2.65, e: 0.5 }, answers: ['10.8', '10.3', '3.30'] },

  status: 'verified',
  bank_version: null,
};
