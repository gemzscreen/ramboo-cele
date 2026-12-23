// HGE-FLOW-THEORY-001 — Fluid flow: theory. Definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'HGE-FLOW-THEORY-001',
  subject: 'HGE',
  topic: 'Fluid Flow',
  topic_id: 'hge.fluid-flow',
  subtopic_id: 'hge.fluid-flow.continuity-energy',
  archetype: 'Fluid flow: theory',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json

  // [situation, three of [question, right answer, wrong answers, why]]
  situations: [
    ['Water flows in a pipe that narrows from a large to a small diameter.', [
      ['Which principle says that the discharge is the same at both sections?',
        'Continuity', ['Conservation of momentum', 'Archimedes’ principle', 'Pascal’s law'],
        'For steady flow of an incompressible fluid, area times velocity is constant.'],
      ['Friction is neglected and the pipe is level. What happens to the pressure in the narrow part?',
        'It drops, because the velocity head grows', ['It rises, because the area is smaller', 'It stays the same, because the pipe is level', 'It becomes zero, whatever the discharge'],
        'The total head is constant, so a larger velocity head leaves less pressure head. A venturi meter works this way.'],
      ['Which line lies one velocity head below the energy line?',
        'Hydraulic grade line', ['Pipe centerline', 'Critical depth line', 'Datum line'],
        'It shows the level to which water would rise in a tube tapped into the pipe wall.'],
    ]],
    ['The type of flow is checked with dimensionless numbers.', [
      ['Which number tells whether the flow in a pipe is laminar or turbulent?',
        'Reynolds number', ['Froude number', 'Mach number', 'Weber number'],
        'It compares inertia with viscous forces. In pipes, flow is usually laminar below about 2000.'],
      ['Which number separates tranquil from rapid flow in an open channel?',
        'Froude number', ['Reynolds number', 'Weber number', 'Euler number'],
        'It compares the velocity with the speed of a small surface wave. At 1.0 the flow is critical.'],
      ['In laminar pipe flow, on what does the friction factor depend?',
        'The Reynolds number only', ['The roughness of the pipe only', 'The roughness and the Reynolds number', 'The length of the pipe only'],
        'It is 64 divided by the Reynolds number. The roughness matters only in turbulent flow.'],
    ]],
    ['Two reservoirs are joined by pipes, and the head losses are studied.', [
      ['Two pipes are joined in series. What is the same in both?',
        'Discharge', ['Head loss', 'Velocity', 'Friction factor'],
        'The same water passes through one after the other, and their head losses are added.'],
      ['Two pipes run in parallel between the same two junctions. What is the same in both?',
        'Head loss', ['Discharge', 'Velocity', 'Reynolds number'],
        'Both start and end at the same total heads. The flow divides so that the losses are equal.'],
      ['In fully turbulent flow, the discharge in a pipe is doubled. About how much does the friction loss become?',
        'Four times as large', ['Twice as large', 'Half as large', 'Eight times as large'],
        'By the Darcy-Weisbach formula, the loss grows with the square of the velocity while the friction factor stays constant.'],
    ]],
    ['Water flows in a wide rectangular canal under a sluice gate.', [
      ['Just after the gate the flow is shallow and fast. What is this type of flow called?',
        'Supercritical', ['Subcritical', 'Critical', 'Uniform laminar'],
        'Its Froude number is above 1, so small waves cannot travel upstream.'],
      ['Farther down, the flow suddenly becomes deep and slow with much turbulence. What is this called?',
        'Hydraulic jump', ['Water hammer', 'Cavitation', 'Drawdown curve'],
        'The jump changes supercritical into subcritical flow. Stilling basins use it to dissipate energy.'],
      ['What happens to the energy and to the momentum function across it?',
        'Energy is lost and the momentum function is kept', ['Both are kept', 'Momentum function is lost and energy is kept', 'Both are doubled'],
        'The turbulence turns energy into heat. With no outside horizontal force, the momentum function is the same on both sides.'],
    ]],
    ['A valve and a pump are installed on a long water main.', [
      ['The valve is closed suddenly and the pipe is struck by a pressure wave. What is this called?',
        'Water hammer', ['Hydraulic jump', 'Cavitation', 'Vena contracta'],
        'The kinetic energy of the water turns into pressure. Slow closing and surge tanks reduce it.'],
      ['The pressure at the pump inlet falls to the vapor pressure, and bubbles form and collapse. What is this called?',
        'Cavitation', ['Water hammer', 'Capillarity', 'Siltation'],
        'The collapsing bubbles pit the metal. Lowering the pump or shortening the suction line helps.'],
      ['Which device can hold the surge when the flow in a long pressure conduit to a powerhouse changes quickly?',
        'Surge tank', ['Venturi meter', 'Pitot tube', 'Staff gauge'],
        'The water rises in the tank and so its motion is slowed gently. The other three only measure the flow.'],
    ]],
    ['Flow is measured in the field and in a laboratory.', [
      ['Which instrument finds the velocity at one point from the stagnation pressure?',
        'Pitot tube', ['Venturi meter', 'Weir', 'Staff gauge'],
        'The flow stops at its tip, so the velocity head turns into pressure head that can be read.'],
      ['Which device is a notch or wall over which a stream flows, so that the discharge follows from the head above it?',
        'Weir', ['Orifice', 'Venturi meter', 'Pitot tube'],
        'For a rectangular weir, the discharge varies with the head to the power 3/2.'],
      ['A jet leaves a sharp-edged orifice. What is the section where the jet is narrowest called?',
        'Vena contracta', ['Throat', 'Nappe', 'Crest'],
        'The water cannot turn the sharp corner at once, so the jet narrows to about 62% of the opening’s area.'],
    ]],
  ],

  refs: ['Fluid mechanics: continuity, energy, Reynolds and Froude numbers', 'Pipe and open channel flow'],
  status: 'verified',
});
