// PSAD-CODE-SERVICE-001 — allowable stress combinations: largest service load, side of the footing, net uplift.
// Situation. Original scenario and wording (ROADMAP §3).
import { serviceCombos } from '../../../js/models/serviceCombos.js';
import { figPostInWind } from '../../../js/figures/boardsAndCores.js';
import { formatSig, say } from '../../../js/engine/format.js';

const g = (x) => formatSig(x, 5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');

export default {
  id: 'PSAD-CODE-SERVICE-001',
  subject: 'PSAD',
  topic: 'Application of the Governing Codes of Practice',
  topic_id: 'psad.application-of-governing-codes',
  subtopic_id: 'psad.application-of-governing-codes.load-combinations',
  archetype: 'Allowable stress combinations: largest service load, side of the footing, net uplift',
  format: 'situation',
  board_frequency: '3/12 sittings', // the topic's count in content/frequency.json
  difficulty: 2,

  vars: {
    D: { min: 60, max: 200, step: 5, unit: 'kN' },
    L: { min: 30, max: 160, step: 5, unit: 'kN' },
    Lr: { min: 20, max: 120, step: 5, unit: 'kN' },
    W: { min: 150, max: 480, step: 10, unit: 'kN' },
    q: { min: 100, max: 250, step: 10, unit: 'kPa' },
  },
  constraints: [
    { rule: 'the two leading combinations differ by 4% or more', test: (v) => Math.abs(v.D + v.L - (v.D + 0.75 * (v.L + v.Lr))) >= 0.04 * v.D },
    { rule: 'the net uplift is 30 to 180 kN', test: (v) => { let r; try { r = serviceCombos(v); } catch { return false; } return r.T >= 30 && r.T <= 180; } },
    { rule: 'the wind uplift is at most 5 times the roof live load', test: (v) => v.W <= 5 * v.Lr },
    { rule: 'the live loads are at most 1.5 times the dead load', test: (v) => v.L + v.Lr <= 1.5 * v.D },
  ],

  stem: 'A steel column of an open warehouse with a mezzanine carries these unfactored axial loads: dead load {D} kN, floor live load {L} kN and roof live load {Lr} kN, all in compression. A strong wind lifts the roof and pulls the column up with W = {W} kN. For allowable stress design, check D + L, D + L<sub>r</sub>, D + 0.75(L + L<sub>r</sub>) and 0.6D + 0.6W, with the sign of each load. The column stands on a square footing with a net allowable soil pressure of {q} kPa.',

  figure: figPostInWind,
  model: serviceCombos,
  live: null,

  items: [
    {
      ask: 'Determine the largest compression in the column.',
      pick: 'P', unit: 'kN', sig: 3,
      distractors: [
        { name: 'addedAllLoads', value: (v, r) => v.D + v.L + v.Lr },
        { name: 'usedFloorLiveOnly', value: (v, r) => r.c1 },
        { name: 'usedRoofLiveOnly', value: (v, r) => r.c2 },
        { name: 'usedReducedLive', value: (v, r) => r.c3 },
        { name: 'usedStrengthFactors', value: (v, r) => 1.2 * v.D + 1.6 * v.L + 0.5 * v.Lr },
        { name: 'reducedDeadLoadToo', value: (v, r) => 0.75 * (v.D + v.L + v.Lr) },
        { name: 'gaveDeadAndHalfLive', value: (v, r) => v.D + 0.5 * (v.L + v.Lr) },
      ],
    },
    {
      ask: 'Determine the least side of the footing for this load.',
      pick: 'side', unit: 'm', sig: 3,
      distractors: [
        { name: 'usedAllLoads', value: (v, r) => Math.sqrt((v.D + v.L + v.Lr) / v.q) },
        { name: 'usedDeadLoadOnly', value: (v, r) => Math.sqrt(v.D / v.q) },
        { name: 'usedStrengthLoad', value: (v, r) => Math.sqrt((1.2 * v.D + 1.6 * v.L + 0.5 * v.Lr) / v.q) },
        { name: 'usedRoundFooting', value: (v, r) => Math.sqrt((4 * r.P) / (Math.PI * v.q)) },
        { name: 'gaveArea', value: (v, r) => r.P / v.q },
        { name: 'usedUplift', value: (v, r) => Math.sqrt(r.T / v.q) },
      ],
    },
    {
      ask: 'Determine the net uplift that the anchor bolts and the footing must hold.',
      pick: 'T', unit: 'kN', sig: 3,
      distractors: [
        { name: 'usedWholeDeadLoad', value: (v, r) => 0.6 * v.W - v.D },
        { name: 'usedWholeLoads', value: (v, r) => v.W - v.D },
        { name: 'leftOutDeadLoad', value: (v, r) => 0.6 * v.W },
        { name: 'usedStrengthFactors', value: (v, r) => v.W - 0.9 * v.D },
        { name: 'usedWholeWind', value: (v, r) => v.W - 0.6 * v.D },
        { name: 'addedLiveLoad', value: (v, r) => 0.6 * v.W - 0.6 * (v.D + v.L) },
        { name: 'usedDeadLoadOnly', value: (v, r) => 0.6 * v.D },
      ],
      valid: (x) => x >= 10,
    },
  ],

  solution: (v, r) => [
    `D + L = ${g(r.c1)} kN; D + L<sub>r</sub> = ${g(r.c2)} kN; D + 0.75(L + L<sub>r</sub>) = ${v.D} + 0.75(${v.L + v.Lr}) = ${g(r.c3)} kN. The largest is ${say(r.P)} kN.`,
    `Side of the footing: √(${g(r.P)}/${v.q}) = ${say(r.side)} m. The net pressure already leaves out the weight of the footing and soil.`,
    `Uplift: 0.6W − 0.6D = 0.6(${v.W}) − 0.6(${v.D}) = ${say(r.T)} kN. Live loads are left out here because they may be absent when the wind blows.`,
  ],

  refs: ['NSCP 2015 Section 203.4: load combinations for allowable stress design'],

  // Hand-solved: 160, 180, 205; √(205/120) = 1.307; 180 − 60 = 120.
  reference_instance: { vars: { D: 100, L: 60, Lr: 80, W: 300, q: 120 }, answers: ['205', '1.31', '120'] },

  status: 'verified',
  bank_version: null,
};
