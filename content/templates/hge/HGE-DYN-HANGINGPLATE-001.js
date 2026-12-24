// HGE-DYN-HANGINGPLATE-001 — plate that hangs from a hinge in a jet: force of the jet, force that holds it upright, angle at rest.
// Situation. Original scenario and wording (ROADMAP §3).
import { hangingPlate } from '../../../js/models/hangingPlate.js';
import { figJetPlate } from '../../../js/figures/bendsAndLiners.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-DYN-HANGINGPLATE-001',
  subject: 'HGE',
  topic: 'Hydrodynamics',
  topic_id: 'hge.hydrodynamics',
  subtopic_id: 'hge.hydrodynamics.momentum-jets',
  archetype: 'Plate that hangs from a hinge in a jet: force of the jet, force that holds it upright, angle at rest',
  format: 'situation',
  board_frequency: '3/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    d: { min: 20, max: 50, step: 5, unit: 'mm' },
    V: { min: 5, max: 14, step: 0.5, unit: 'm/s' },
    W: { min: 100, max: 900, step: 20, unit: 'N' },
    L: { min: 0.8, max: 1.6, step: 0.1, unit: 'm' },
    y: { min: 0.4, max: 1.2, step: 0.1, unit: 'm' },
  },
  constraints: [
    { rule: 'the jet hits the lower part of the plate', test: (v) => v.y >= 0.4 * v.L && v.y <= 0.7 * v.L && v.y !== v.L / 2 },
    { rule: 'the plate rests at 12 to 40 degrees', test: (v) => { let r; try { r = hangingPlate(v); } catch { return false; } return r.q >= 12 && r.q <= 40; } },
    { rule: 'a common plate', test: (v) => v.W <= 600 * v.L },
  ],

  stem: 'A flat plate {L} m long and {W} N in weight hangs from a frictionless hinge at its upper edge. A level jet of water {d} mm in diameter strikes it at {V} m/s, {y} m below the hinge. The water leaves along the plate on all sides, without friction. The weight acts in the middle of the plate. Neglect the weight of the water. The density of water is 1000 kg/m³.',

  figure: figJetPlate,
  model: hangingPlate,
  live: null,

  items: [
    {
      ask: 'The plate is first held upright. What force does the jet exert on it?',
      pick: 'F', unit: 'N', sig: 3,
      distractors: [
        { name: 'halfOfIt', value: (v, r) => r.F / 2 },
        { name: 'returnedJet', value: (v, r) => 2 * r.F },
        { name: 'usedRadius', value: (v, r) => 4 * r.F },
        { name: 'withoutPi', value: (v, r) => (r.F * 4) / Math.PI },
        { name: 'notSquared', value: (v, r) => r.F / v.V },
        { name: 'withG', value: (v, r) => (9.81 * r.F) / v.V },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.F) >= 0.03 * r.F,
    },
    {
      ask: 'What level force at the lower edge of the plate keeps it upright?',
      pick: 'P', unit: 'N', sig: 3,
      distractors: [
        { name: 'fullForce', value: (v, r) => r.F },
        { name: 'otherPart', value: (v, r) => (r.F * (v.L - v.y)) / v.L },
        { name: 'inverted', value: (v, r) => (r.F * v.L) / v.y },
        { name: 'atMiddle', value: (v, r) => r.F / 2 },
        { name: 'aboutMiddle', value: (v, r) => (2 * r.F * v.y) / v.L },
        { name: 'halfForce', value: (v, r) => (r.F * v.y) / (2 * v.L) },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.P) >= 0.03 * r.P,
    },
    {
      ask: 'The plate is then let go. At what angle from the vertical does it come to rest? The jet still strikes at the same level.',
      pick: 'q', unit: '°', sig: 3,
      distractors: [
        { name: 'usedTangent', value: (v, r) => (Math.atan(r.s) * 180) / Math.PI },
        { name: 'weightAtEdge', value: (v, r) => (Math.asin(r.s / 2) * 180) / Math.PI },
        { name: 'ratioOfForces', value: (v, r) => (Math.atan(r.F / v.W) * 180) / Math.PI },
        { name: 'jetAtEdge', value: (v, r) => (Math.asin(Math.min(1, (2 * r.F) / v.W)) * 180) / Math.PI },
        { name: 'fromLevel', value: (v, r) => 90 - r.q },
        { name: 'jetAtMiddle', value: (v, r) => (Math.asin(r.F / v.W) * 180) / Math.PI },
      ],
      valid: (x, v, r) => x > 0 && Math.abs(x - r.q) >= 0.03 * r.q,
    },
  ],

  solution: (v, r) => [
    `A = π(${v.d / 1000})²/4 = ${g(r.A)} m². The jet loses all of its level speed, so F = ρAV² = 1000(${g(r.A)})(${v.V})² = ${say(r.F)} N.`,
    `Moments about the hinge: P(${v.L}) = ${g(r.F)}(${v.y}), so P = ${say(r.P)} N.`,
    `At an angle θ the force on the plate is ρAV² cos θ, at right angles to it, and it acts y/cos θ from the hinge. Its moment stays ρAV²y = ${g(r.F * v.y)} N·m. The weight gives W(L/2) sin θ, so sin θ = ${g(r.F * v.y)}/[${v.W}(${g(v.L / 2)})] = ${g(r.s)} and θ = ${say(r.q)}°.`,
  ],

  refs: ['Hydraulics: impulse and momentum, jet on an inclined plate'],

  // Hand-solved: 30 mm, 10 m/s: 70.686 N; 0.7/1: 49.48; sin = 2(49.48)/260 = 0.38062.
  reference_instance: { vars: { d: 30, V: 10, W: 260, L: 1, y: 0.7 }, answers: ['70.7', '49.5', '22.4'] },

  status: 'verified',
  bank_version: null,
};
