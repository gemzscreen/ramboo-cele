// HGE-LEP-CANTWALL-001 — concrete cantilever wall with a load on the backfill: push, overturning, sliding.
// Situation. Original scenario and wording (ROADMAP §3).
import { cantileverWall } from '../../../js/models/cantileverWall.js';
import { figCantileverWall } from '../../../js/figures/cutsAndChannels.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-LEP-CANTWALL-001',
  subject: 'HGE',
  topic: 'Lateral Earth Pressures',
  topic_id: 'hge.lateral-earth-pressures',
  subtopic_id: 'hge.lateral-earth-pressures.retaining-walls',
  archetype: 'Concrete cantilever wall with a load on the backfill: push, overturning, sliding',
  format: 'situation',
  board_frequency: '1/7 sittings', // the topic's count in content/frequency.json
  difficulty: 3,

  vars: {
    H: { min: 4, max: 6, step: 0.5, unit: 'm' },
    B: { min: 2.4, max: 4.2, step: 0.2, unit: 'm' },
    a: { min: 0.5, max: 1, step: 0.1, unit: 'm' },
    g: { min: 16, max: 19, step: 1, unit: 'kN/m³' },
    phi: { min: 28, max: 36, step: 2, unit: '°' },
    q: { min: 8, max: 16, step: 2, unit: 'kPa' },
    mu: { min: 0.45, max: 0.6, step: 0.05, unit: '' },
  },
  constraints: [
    { rule: 'the base is half to 0.75 of the height wide', test: (v) => v.B >= 0.5 * v.H && v.B <= 0.75 * v.H },
    { rule: 'the toe is a fifth to a third of the base', test: (v) => v.a >= 0.18 * v.B && v.a <= 0.34 * v.B },
    { rule: 'safety of 1.5 to 4 against overturning and 1.1 to 2.2 against sliding', test: (v) => { let r; try { r = cantileverWall(v); } catch { return false; } return r.FSo >= 1.5 && r.FSo <= 4 && r.FSs >= 1.1 && r.FSs <= 2.2; } },
    { rule: 'the resultant stays in the middle third of the base', test: (v) => { let r; try { r = cantileverWall(v); } catch { return false; } return v.B / 2 - (r.RM - r.OM) / r.W <= v.B / 6; } },
  ],

  stem: 'A concrete cantilever wall is {H} m high from the bottom of its base to the top of its stem. The base is {B} m wide and 0.5 m thick. The stem is 0.4 m thick, with its front face {a} m behind the toe. Dry soil fills the space above the heel up to the top of the stem. It weighs {g} kN/m³, has a friction angle of {phi}° and carries a uniform load of {q} kPa behind the plane through the back edge of the heel. Concrete weighs 24 kN/m³. Use Rankine’s theory on that plane, neglect the soil in front of the wall, and work with 1 m of wall. The coefficient of friction under the base is {mu}.',

  figure: figCantileverWall,
  model: cantileverWall,
  live: null,

  items: [
    {
      ask: 'Determine the total horizontal push on the plane through the back edge of the heel.',
      pick: 'Pa', unit: 'kN', sig: 3,
      distractors: [
        { name: 'leftOutLoad', value: (v, r) => r.P1 },
        { name: 'usedAtRest', value: (v, r) => (r.Pa * (1 - Math.sin((v.phi * Math.PI) / 180))) / r.Ka },
        { name: 'tookTriangleForLoad', value: (v, r) => r.P1 + r.P2 / 2 },
        { name: 'leftOutHalf', value: (v, r) => 2 * r.P1 + r.P2 },
        { name: 'usedHeightOfStem', value: (v, r) => (r.Ka * v.g * (v.H - 0.5) ** 2) / 2 + r.Ka * v.q * (v.H - 0.5) },
      ],
    },
    {
      ask: 'Determine the factor of safety against overturning about the toe.',
      pick: 'FSo', unit: '', sig: 3,
      distractors: [
        { name: 'putAllAtThird', value: (v, r) => r.RM / ((r.Pa * v.H) / 3) },
        { name: 'putAllAtMiddle', value: (v, r) => r.RM / ((r.Pa * v.H) / 2) },
        { name: 'leftOutSoilOnHeel', value: (v, r) => (r.RM - r.We * (v.B - r.heel / 2)) / r.OM },
        { name: 'leftOutLoad', value: (v, r) => (3 * r.RM) / (r.P1 * v.H) },
        { name: 'leftOutConcrete', value: (v, r) => (r.We * (v.B - r.heel / 2)) / r.OM },
      ],
    },
    {
      ask: 'Determine the factor of safety against sliding.',
      pick: 'FSs', unit: '', sig: 3,
      distractors: [
        { name: 'leftOutFriction', value: (v, r) => r.W / r.Pa },
        { name: 'leftOutConcrete', value: (v, r) => (v.mu * r.We) / r.Pa },
        { name: 'leftOutLoad', value: (v, r) => (v.mu * r.W) / r.P1 },
        { name: 'usedSoilFriction', value: (v, r) => (Math.tan((v.phi * Math.PI) / 180) * r.W) / r.Pa },
        { name: 'leftOutBase', value: (v, r) => (v.mu * (r.W - r.Wb)) / r.Pa },
      ],
    },
  ],

  solution: (v, r) => [
    `K<sub>a</sub> = tan²(45° − ${v.phi}°/2) = ${g(r.Ka)}.`,
    `Push of the soil: ${g(r.Ka)}(${v.g})(${v.H})²/2 = ${g(r.P1)} kN at H/3. Push from the load: ${g(r.Ka)}(${v.q})(${v.H}) = ${g(r.P2)} kN at H/2. Total: ${say(r.Pa)} kN.`,
    `Overturning moment: ${g(r.P1)}(${g(v.H / 3)}) + ${g(r.P2)}(${v.H / 2}) = ${g(r.OM)} kN·m.`,
    `Weights and arms from the toe: stem ${g(r.Ws)} kN at ${g(v.a + 0.2)} m, base ${g(r.Wb)} kN at ${g(v.B / 2)} m, soil on the heel ${g(r.We)} kN at ${g(v.B - r.heel / 2)} m. Righting moment: ${g(r.RM)} kN·m.`,
    `Against overturning: ${g(r.RM)}/${g(r.OM)} = ${say(r.FSo)}.`,
    `Total weight: ${g(r.Ws)} + ${g(r.Wb)} + ${g(r.We)} = ${g(r.W)} kN. The load on the backfill starts behind the heel, so it adds no weight.`,
    `Against sliding: ${v.mu}(${g(r.W)})/${g(r.Pa)} = ${say(r.FSs)}.`,
  ],

  refs: ['Retaining walls: Rankine pressure and stability'],

  // Hand-solved: 75 + 20 = 95; 461.04/175 = 2.63; 0.5(243.6)/95 = 1.28.
  reference_instance: { vars: { H: 5, B: 3.2, a: 0.8, g: 18, phi: 30, q: 12, mu: 0.5 }, answers: ['95.0', '2.63', '1.28'] },

  status: 'verified',
  bank_version: null,
};
