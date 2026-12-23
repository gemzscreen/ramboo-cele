// HGE-SLOPE-INF-001 — stability of an infinite slope, dry and after heavy rain.
// Situation. Original scenario and wording (ROADMAP §3).
import { infiniteSlope } from '../../../js/models/infiniteSlope.js';
import { figInfiniteSlope } from '../../../js/figures/earthworks.js';
import { formatSig } from '../../../js/engine/format.js';

const f = (x) => formatSig(x, 3);
const g = (x) => formatSig(x, 5);

export default {
  id: 'HGE-SLOPE-INF-001',
  subject: 'HGE',
  topic: 'Slope Stability',
  topic_id: 'hge.slope-stability',
  subtopic_id: 'hge.slope-stability.infinite-slopes',
  archetype: 'Infinite slope in c-φ soil: factor of safety, critical thickness, effect of seepage',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 2, max: 5, step: 0.5, unit: 'm' },
    beta: { min: 20, max: 30, step: 1, unit: '°' },
    c: { min: 8, max: 20, step: 1, unit: 'kPa' },
    phi: { min: 15, max: 25, step: 1, unit: '°' },
    gamma: { min: 17, max: 18.5, step: 0.5, unit: 'kN/m³' },
    gsat: { min: 19.5, max: 21, step: 0.5, unit: 'kN/m³' },
  },
  constraints: [
    { rule: 'the slope is at least 3° steeper than the friction angle', test: (v) => v.beta >= v.phi + 3 },
    { rule: 'factor of safety between 1.15 and 2 when dry', test: (v) => { const F = infiniteSlope(v).FS; return F >= 1.15 && F <= 2; } },
    { rule: 'critical thickness not over 15 m', test: (v) => infiniteSlope(v).Hcr <= 15 },
  ],

  stem: 'A long natural slope inclined at {beta}° has a layer of soil {H} m thick, measured vertically, over a rock surface parallel to the ground. The soil has an effective cohesion c′ of {c} kPa and an effective friction angle φ′ of {phi}°, which also apply along the rock surface. '
    + 'Its unit weight is {gamma} kN/m³ above the water table and {gsat} kN/m³ when saturated. Treat it as an infinite slope that would slide along the rock surface. In the dry season the water table is below the rock surface, so there is no pore water pressure in the soil. Take the unit weight of water as 9.81 kN/m³.',

  figure: figInfiniteSlope,
  model: infiniteSlope,
  live: null,

  items: [
    {
      ask: 'Determine the factor of safety against sliding in the dry season.',
      pick: 'FS', unit: '', sig: 3,
      distractors: [
        { name: 'frictionOnly', value: (v, r) => r.tp / r.tb },
        { name: 'cohesionOnly', value: (v, r) => v.c / r.tau },
        { name: 'usedVerticalStress', value: (v, r) => (v.c + v.gamma * v.H * r.tp) / r.tau },
        { name: 'usedSineOnlyForShear', value: (v, r) => (v.c + v.gamma * v.H * r.cb * r.tp) / (v.gamma * v.H * r.tb * r.cb) },
        { name: 'gaveSeepageValue', value: (v, r) => r.FSw },
      ],
    },
    {
      ask: 'What vertical thickness of soil would bring the slope to the point of sliding in the dry season?',
      pick: 'Hcr', unit: 'm', sig: 3,
      distractors: [
        { name: 'multipliedThicknessByFS', value: (v, r) => v.H * r.FS },
        { name: 'forgotCosineSquared', value: (v, r) => r.Hcr * r.cb * r.cb },
        { name: 'usedCosineOnce', value: (v, r) => r.Hcr * r.cb },
        { name: 'ignoredFriction', value: (v, r) => v.c / (v.gamma * r.cb * r.cb * r.tb) },
        { name: 'usedSaturatedWeight', value: (v, r) => (r.Hcr * v.gamma) / v.gsat },
        { name: 'usedSubmergedWeight', value: (v, r) => (r.Hcr * v.gamma) / (v.gsat - 9.81) },
      ],
    },
    {
      ask: 'Long rains then raise the water table to ground level, with seepage parallel to the slope. Determine the factor of safety in that condition.',
      pick: 'FSw', unit: '', sig: 3,
      distractors: [
        { name: 'ignoredPorePressure', value: (v, r) => (v.c + v.gsat * v.H * r.cb * r.cb * r.tp) / r.tauW },
        { name: 'usedBuoyantWeightForShear', value: (v, r) => (r.strengthW * v.gsat) / ((v.gsat - 9.81) * r.tauW) },
        { name: 'frictionOnly', value: (v, r) => (r.sigmaW * r.tp) / r.tauW },
        { name: 'usedMoistWeightForShear', value: (v, r) => r.strengthW / r.tau },
        { name: 'halvedTheDryValue', value: (v, r) => r.FS / 2 },
      ],
    },
  ],

  solution: (v, r) => [
    `On the rock surface, dry season: σ = γH cos²β = ${v.gamma}(${v.H}) cos² ${v.beta}° = ${g(r.sigma)} kPa and τ = γH sin β cos β = ${g(r.tau)} kPa.`,
    `Available strength: c′ + σ tan φ′ = ${v.c} + ${g(r.sigma)} tan ${v.phi}° = ${g(r.strength)} kPa. FS = ${g(r.strength)}/${g(r.tau)} = ${f(r.FS)}.`,
    `Critical vertical thickness (FS = 1): H<sub>cr</sub> = c′/[γ cos²β(tan β − tan φ′)] = ${v.c}/[${v.gamma}(${g(r.cb * r.cb)})(${g(r.tb)} − ${g(r.tp)})] = ${f(r.Hcr)} m.`,
    `With seepage the whole saturated weight pushes the soil down the slope, but only the effective stress gives friction: τ = ${v.gsat}(${v.H}) sin β cos β = ${g(r.tauW)} kPa and σ′ = (${v.gsat} − 9.81)(${v.H}) cos²β = ${g(r.sigmaW)} kPa.`,
    `FS = (${v.c} + ${g(r.sigmaW)} tan ${v.phi}°)/${g(r.tauW)} = ${f(r.FSw)}. ${r.FSw < 1 ? 'This is below 1, so the slope would slide.' : 'The slope still stands, with a smaller margin.'}`,
  ],

  refs: ['Infinite slope: FS = c′/(γH sin β cos β) + tan φ′/tan β', 'Seepage parallel to the slope: pore pressure u = γw H cos²β on the failure plane'],

  // Hand-solved: sigma = 54(0.821394) = 44.355; tau = 54(0.383022) = 20.683; FS = (12 + 16.144)/20.683 = 1.3607;
  // Hcr = 12/[18(0.821394)(0.466308 - 0.363970)] = 7.931; sigma' = 10.19(3)(0.821394) = 25.110; tau = 22.981; FS = (12 + 9.139)/22.981 = 0.9198.
  reference_instance: { vars: { H: 3, beta: 25, c: 12, phi: 20, gamma: 18, gsat: 20 }, answers: ['1.36', '7.93', '0.920'] },

  status: 'verified',
  bank_version: null,
};
