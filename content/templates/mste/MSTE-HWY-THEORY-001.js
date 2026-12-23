// MSTE-HWY-THEORY-001 — Highway engineering: definitions and practice. Definition and judgement questions.
// Original questions and explanations (ROADMAP §3). The format is in js/engine/concept.js.
import { conceptType } from '../../../js/engine/concept.js';

export default conceptType({
  id: 'MSTE-HWY-THEORY-001',
  subject: 'MSTE',
  topic: 'Highway Engineering',
  topic_id: 'mste.highway-engineering',
  subtopic_id: 'mste.highway-engineering.geometric-design',
  archetype: 'Highway engineering: definitions and practice',
  board_frequency: '7/7 sittings', // the topic's count in content/frequency.json

  // [question, right answer, wrong answers, why]
  questions: [
    ['What is the raising of the outer edge of a road on a horizontal curve called?',
      'Superelevation', ['Crown', 'Camber', 'Shoulder break'],
      'It helps balance the outward push on a vehicle, together with side friction.'],
    ['Why is a transition or spiral curve placed between a straight road and a circular curve?',
      'To bring in the centripetal acceleration gradually', ['To shorten the length of the road', 'To remove the need for superelevation', 'To carry storm water off the curve'],
      'The radius changes little by little, which also gives room for the superelevation to build up.'],
    ['Which two distances make up the stopping sight distance?',
      'Reaction distance and braking distance', ['Braking distance and passing distance', 'Reaction distance and gap distance', 'Passing distance and clearance distance'],
      'The vehicle keeps moving at full speed while the driver sees the danger and reacts, then slows to a stop.'],
    ['Which type of vertical curve usually has its least length set by the driver’s line of sight over the pavement, even in daylight?',
      'Crest curve', ['Sag curve', 'Spiral curve', 'Reverse curve'],
      'The hilltop blocks the view. A sag curve is usually governed by the reach of the headlights at night.'],
    ['Two circular curves turn in opposite directions and share a common tangent point. What is this called?',
      'Reverse curve', ['Compound curve', 'Broken-back curve', 'Spiral curve'],
      'In a compound curve, the arcs turn the same way with different radii. Highways avoid reverse curves without a straight or spiral between them.'],
    ['What is the slope of a straight road from its centerline down to each edge for?',
      'Draining water from the surface', ['Resisting the outward force on curves', 'Reducing the braking distance', 'Making room for wider lanes'],
      'This slope is the crown or cross slope. Standing water weakens the pavement and causes skidding.'],
    ['Which test compares the strength of a subgrade with that of a standard crushed stone?',
      'California bearing ratio test', ['Marshall stability test', 'Los Angeles abrasion test', 'Slump test'],
      'A piston is pushed into the compacted soil, and the load is given as a percent of the load for the standard stone.'],
    ['What is the order of layers in a common flexible pavement, from top to bottom?',
      'Surface course, base, subbase, subgrade', ['Surface course, subbase, base, subgrade', 'Base, surface course, subgrade, subbase', 'Surface course, base, subgrade, subbase'],
      'The strongest material is at the top, where the stress from the wheels is greatest.'],
    ['How does a rigid pavement mainly carry a wheel load?',
      'By the slab bending over a wide area', ['By grain contact, layer by layer', 'By friction at the slab edges', 'By the tension of the joint sealant'],
      'The concrete slab is stiff and spreads the load, so the pressure on the soil is low. A flexible pavement spreads it from layer to layer.'],
    ['What do the dowel bars in a transverse joint of a concrete pavement do?',
      'They pass the wheel load across the joint', ['They hold two adjacent lanes together', 'They resist the bending in midslab', 'They keep water out of the joint'],
      'The bars are smooth and one half is free to slide, so the slab can shorten. Tie bars hold adjacent lanes together.'],
    ['Which layer is sprayed on an untreated aggregate base before the first asphalt layer?',
      'Prime coat', ['Tack coat', 'Seal coat', 'Wearing course'],
      'It soaks into the base and binds its surface. A tack coat bonds new asphalt to an existing paved surface.'],
    ['Long grooves form along the wheel paths of an asphalt road. What is this damage called?',
      'Rutting', ['Raveling', 'Pumping', 'Bleeding'],
      'It comes from permanent deformation of the asphalt or of the layers below. Raveling is the loss of stones from the surface.'],
    ['Water and fine soil are forced out at the joints of a concrete road when trucks pass. What is this called?',
      'Pumping', ['Blow-up', 'Spalling', 'Scaling'],
      'It leaves a gap under the slab, which may then crack or settle at the joint.'],
  ],

  refs: ['AASHTO geometric design practice', 'DPWH Standard Specifications for highways', 'Pavement engineering practice'],
  status: 'verified',
});
