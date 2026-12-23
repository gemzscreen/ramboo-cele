// HGE-SOIL-SPT-001 — penetration test in sand: corrected blow count and friction angle.
// Situation. Original scenario and wording (ROADMAP §3).
import { sptCorrected } from '../../../js/models/sptCorrected.js';
import { figBlowCount } from '../../../js/figures/raftsAndNozzles.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-SOIL-SPT-001',
  subject: 'HGE',
  topic: 'Soil Strength and Tests',
  topic_id: 'hge.soil-strength-and-tests',
  subtopic_id: 'hge.soil-strength-and-tests.field-tests',
  archetype: 'Penetration test in sand: corrected blow count and friction angle',
  format: 'situation',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    N: { min: 10, max: 30, step: 1, unit: 'blows' },
    ER: { min: 50, max: 80, step: 5, unit: '%' },
    Cr: { min: 0.85, max: 0.95, step: 0.05, unit: '' },
    z: { min: 5, max: 12, step: 0.5, unit: 'm' },
    zw: { min: 1, max: 4, step: 0.5, unit: 'm' },
    yt: { min: 16, max: 18, step: 0.5, unit: 'kN/m³' },
    ys: { min: 19, max: 20.5, step: 0.5, unit: 'kN/m³' },
  },
  constraints: [
    { rule: 'the energy ratio is not 60%', test: (v) => v.ER !== 60 },
    { rule: 'the water table is above the test', test: (v) => v.z >= v.zw + 1.5 },
    { rule: 'the overburden correction shows', test: (v) => { let r; try { r = sptCorrected(v); } catch { return false; } return Math.abs(r.Cn - 1) >= 0.04; } },
    { rule: 'the friction angle is 30 to 42°', test: (v) => { let r; try { r = sptCorrected(v); } catch { return false; } return r.phi >= 30 && r.phi <= 42; } },
  ],

  stem: 'A standard penetration test in clean sand at a depth of {z} m gives N = {N} blows. The hammer delivers {ER}% of its free-fall energy, and the factor for the length of the rods is {Cr}. The water table is {zw} m deep. The sand weighs {yt} kN/m³ above it and {ys} kN/m³, saturated, below it. Correct to 60% energy, and for the overburden with C<sub>N</sub> = √(100/σ′<sub>v</sub>), where σ′<sub>v</sub> is in kPa. All other factors are 1.0. Water weighs 9.81 kN/m³.',

  figure: figBlowCount,
  model: sptCorrected,
  live: null,

  items: [
    {
      ask: 'Determine the blow count corrected for energy and rod length, N<sub>60</sub>.',
      pick: 'N60', unit: 'blows', sig: 3,
      distractors: [
        { name: 'leftOutRodFactor', value: (v, r) => r.N60 / v.Cr },
        { name: 'leftOutEnergy', value: (v, r) => v.N * v.Cr },
        { name: 'invertedEnergy', value: (v, r) => (v.N * v.Cr * 60) / v.ER },
        { name: 'dividedByRodFactor', value: (v, r) => (v.N * v.ER) / 60 / v.Cr },
        { name: 'usedFullEnergy', value: (v, r) => (v.N * v.Cr * v.ER) / 100 },
      ],
    },
    {
      ask: 'Determine the blow count corrected for the overburden as well.',
      pick: 'N1', unit: 'blows', sig: 3,
      distractors: [
        { name: 'usedTotalStress', value: (v, r) => r.N60 * Math.sqrt(100 / (v.yt * v.zw + v.ys * (v.z - v.zw))) },
        { name: 'leftOutRoot', value: (v, r) => (100 * r.N60) / r.s },
        { name: 'invertedFactor', value: (v, r) => r.N60 / r.Cn },
        { name: 'correctedFieldCount', value: (v, r) => r.Cn * v.N },
        { name: 'ignoredWaterTable', value: (v, r) => r.N60 * Math.sqrt(100 / (v.yt * v.z)) },
        { name: 'usedWaterToSurface', value: (v, r) => r.N60 * Math.sqrt(100 / ((v.ys - 9.81) * v.z)) },
      ],
    },
    {
      ask: 'Estimate the friction angle of the sand with φ = 20° + √[15.4(N<sub>1</sub>)<sub>60</sub>], in degrees.',
      pick: 'phi', unit: '°', sig: 3,
      distractors: [
        { name: 'usedFieldCount', value: (v, r) => 20 + Math.sqrt(15.4 * v.N) },
        { name: 'leftOutTwenty', value: (v, r) => Math.sqrt(15.4 * r.N1) },
        { name: 'movedTwentyInside', value: (v, r) => Math.sqrt(15.4 * r.N1 + 400) },
        { name: 'tookRootOfCountOnly', value: (v, r) => 20 + Math.sqrt(r.N1) },
        { name: 'usedEnergyCount', value: (v, r) => 20 + Math.sqrt(15.4 * r.N60) },
        { name: 'usedOriginalCoefficient', value: (v, r) => 20 + Math.sqrt(20 * r.N1) },
      ],
    },
  ],

  solution: (v, r) => [
    `Energy and rods: N<sub>60</sub> = ${v.N}(${v.ER}/60)(${v.Cr}) = ${say(r.N60)}.`,
    `Effective overburden pressure: ${v.yt}(${v.zw}) + (${v.ys} − 9.81)(${g(v.z - v.zw)}) = ${g(r.s)} kPa.`,
    `C<sub>N</sub> = √(100/${g(r.s)}) = ${g(r.Cn)}.`,
    `(N<sub>1</sub>)<sub>60</sub> = ${g(r.Cn)}(${g(r.N60)}) = ${say(r.N1)}.`,
    `φ = 20 + √[15.4(${g(r.N1)})] = ${say(r.phi)}°.`,
  ],

  refs: ['Soil exploration: energy and overburden corrections of the standard penetration test', 'Friction angle of sand from the corrected blow count, after Hatanaka and Uchida (1996), in the form for 60% energy'],

  // Hand-solved: N60 = 20(70/60)(0.9) = 21; σ′ = 32 + 10.19(4) = 72.76; C_N = 1.1723; 24.6; 20 + 19.47 = 39.5.
  reference_instance: { vars: { N: 20, ER: 70, Cr: 0.9, z: 6, zw: 2, yt: 16, ys: 20 }, answers: ['21.0', '24.6', '39.5'] },

  status: 'verified',
  bank_version: null,
};
