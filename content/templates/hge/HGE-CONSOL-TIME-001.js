// HGE-CONSOL-TIME-001 — clay between two sand layers: settlement after a time, time for 90%, time for a given settlement.
// Situation. Original scenario and wording (ROADMAP §3).
import { claySettleTime } from '../../../js/models/claySettleTime.js';
import { figClayTime } from '../../../js/figures/liquidAndSoil.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'HGE-CONSOL-TIME-001',
  subject: 'HGE',
  topic: 'Consolidation and Settlement',
  topic_id: 'hge.consolidation-and-settlement',
  subtopic_id: 'hge.consolidation-and-settlement.consolidation-rate',
  archetype: 'Clay between two sand layers: settlement after a time, time for 90%, time for a given settlement',
  format: 'situation',
  board_frequency: '6/7 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    H: { min: 4, max: 10, step: 0.5, unit: 'm' },
    cv: { min: 1, max: 5, step: 0.5, unit: 'm²/year' },
    Sc: { min: 120, max: 400, step: 10, unit: 'mm' },
    t: { min: 0.5, max: 2, step: 0.25, unit: 'years' },
    s: { min: 40, max: 200, step: 10, unit: 'mm' },
  },
  constraints: [
    { rule: 'the time is not a single year', test: (v) => v.t !== 1 },
    { rule: '25 to 58% is over at the given time', test: (v) => { let r; try { r = claySettleTime(v); } catch { return false; } return r.U >= 25 && r.U <= 58; } },
    { rule: 'the settlement to wait for is 0.2 to 0.55 of the final one and not the one at the given time', test: (v) => { let r; try { r = claySettleTime(v); } catch { return false; } return v.s >= 0.2 * v.Sc && v.s <= 0.55 * v.Sc && Math.abs(v.s - r.St) >= 0.1 * r.St; } },
  ],

  stem: 'A wide fill is placed quickly over a layer of clay {H} m thick that lies between two layers of sand. The clay has a coefficient of consolidation of {cv} m² a year, and its final primary settlement will be {Sc} mm. Up to 60% consolidation use T<sub>v</sub> = (π/4)U², and for 90% use T<sub>v</sub> = 0.848.',

  figure: figClayTime,
  model: claySettleTime,
  live: null,

  items: [
    {
      ask: 'Determine the settlement {t} years after the fill is placed.',
      pick: 'St', unit: 'mm', sig: 3,
      distractors: [
        { name: 'usedOneDrainingSide', value: (v, r) => r.St / 2 },
        { name: 'tookStraightTime', value: (v, r) => (v.Sc * 0.9 * v.t) / r.t90 },
        { name: 'usedTimeFactor', value: (v, r) => v.Sc * r.Tv },
        { name: 'leftOutPi', value: (v, r) => v.Sc * Math.sqrt(r.Tv) },
        { name: 'gaveSettlementLeft', value: (v, r) => v.Sc - r.St },
      ],
    },
    {
      ask: 'How long does 90% of the consolidation take?',
      pick: 't90', unit: 'years', sig: 3,
      distractors: [
        { name: 'usedOneDrainingSide', value: (v, r) => 4 * r.t90 },
        { name: 'usedSettlementFormula', value: (v, r) => ((Math.PI / 4) * 0.81 * r.d ** 2) / v.cv },
        { name: 'leftOutSquare', value: (v, r) => (0.848 * r.d) / v.cv },
        { name: 'usedHalfFactor', value: (v, r) => (0.197 * r.d ** 2) / v.cv },
      ],
    },
    {
      ask: 'When does the settlement reach {s} mm?',
      pick: 'ts', unit: 'years', sig: 3,
      distractors: [
        { name: 'usedOneDrainingSide', value: (v, r) => 4 * r.ts },
        { name: 'tookStraightShare', value: (v, r) => (v.t * v.s) / r.St },
        { name: 'usedShareOfNinety', value: (v, r) => (r.t90 * v.s) / (0.9 * v.Sc) },
        { name: 'leftOutPi', value: (v, r) => (((v.s / v.Sc) ** 2) * r.d ** 2) / v.cv },
      ],
    },
  ],

  solution: (v, r) => [
    `Water leaves on both sides, so the longest way out is H/2 = ${g(r.d)} m.`,
    `T<sub>v</sub> = c<sub>v</sub>t/d² = ${v.cv}(${v.t})/${g(r.d)}² = ${g(r.Tv)}. U = √(4T<sub>v</sub>/π) = ${g(r.U / 100)}, which is under 0.60.`,
    `Settlement: ${g(r.U / 100)}(${v.Sc}) = ${say(r.St)} mm.`,
    `For 90%: t = 0.848(${g(r.d)})²/${v.cv} = ${say(r.t90)} years.`,
    `For ${v.s} mm: U = ${v.s}/${v.Sc} = ${g(v.s / v.Sc)} and T<sub>v</sub> = (π/4)U² = ${g(r.Ts)}. t = ${g(r.Ts)}(${g(r.d)})²/${v.cv} = ${say(r.ts)} years.`,
  ],

  refs: ['Terzaghi one-dimensional consolidation: T<sub>v</sub> = c<sub>v</sub>t/d²'],

  // Hand-solved: 1.5/9 = 0.16667, U 0.46066, 92.1; 0.848(9) = 7.63; 0.070686(9) = 0.636.
  reference_instance: { vars: { H: 6, cv: 1, Sc: 200, t: 1.5, s: 60 }, answers: ['92.1', '7.63', '0.636'] },

  status: 'verified',
  bank_version: null,
};
