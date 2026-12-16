import { AnalysisResult } from '../types/analysis';

export const DEMO_ANALYSIS_RESULT: AnalysisResult = {
  object_name: 'Clear PET Plastic Bottle (Demo Sample)',
  material: 'PET Polyethylene Terephthalate (#1 Plastic)',
  condition: 'Empty, intact, minor surface scuffs',
  suggestions: [
    {
      title: 'Self-Watering Herb Planter',
      description:
        'Convert the bottle into a two-tier self-watering planter for kitchen herbs like basil or mint.',
      materials: [
        'Clean plastic bottle',
        'Scissors or craft knife',
        'Cotton string or strip of old cotton T-shirt (15 cm)',
        'Potting soil and herb seeds/seedling'
      ],
      steps: [
        'Wash the bottle thoroughly with warm soapy water and remove any adhesive labels.',
        'Carefully cut the bottle horizontally around the middle into a top funnel half and a bottom reservoir half.',
        'Poke a small hole in the bottle cap and thread the cotton wick through so 7 cm hangs into the bottom reservoir.',
        'Invert the top half into the bottom base, fill the top with potting mix, plant your herb, and add water to the base.'
      ],
      difficulty: 'Easy',
      estimated_time: '15 minutes',
      safety_notes:
        'Use sharp scissors carefully when starting the cut. Cover cut plastic rims with masking tape if edges feel sharp.'
    },
    {
      title: 'Modular Desk Cable & Pen Organizer',
      description:
        'Create a sturdy, weighted upright cup for pens, styluses, and rolled charging cables.',
      materials: [
        'Clean plastic bottle',
        'Scissors',
        'Fine-grit sandpaper or cloth tape',
        'Small pebbles or marbles (for base weight)'
      ],
      steps: [
        'Rinse and dry the bottle completely.',
        'Cut off the upper third of the bottle at your desired cup height (typically 11–13 cm from the base).',
        'Smooth the top rim using fine sandpaper or fold a strip of fabric tape over the edge.',
        'Place a thin layer of pebbles at the bottom to prevent tipping, then organize your stationery.'
      ],
      difficulty: 'Easy',
      estimated_time: '10 minutes',
      safety_notes:
        'Do not use an open flame or iron to melt the cut plastic edge, as heated PET can release irritating fumes.'
    },
    {
      title: 'Pantry Bag Sealer Spout',
      description:
        'Reuse the threaded neck and screw cap as an airtight pour spout for dry bulk bags like rice, lentils, or oats.',
      materials: [
        'Clean plastic bottle with intact screw cap',
        'Scissors',
        'Dry food pouch (rice, beans, or cereal)'
      ],
      steps: [
        'Wash and thoroughly air-dry the bottle neck and cap so no moisture enters dry goods.',
        'Cut off the top neck of the bottle about 3 cm below the collar ring.',
        'Snip a corner off your bulk dry-food bag and pull the plastic pouch through the bottle neck.',
        'Fold the edges of the bag outward over the threads and screw the cap tightly shut.'
      ],
      difficulty: 'Easy',
      estimated_time: '5 minutes',
      safety_notes:
        'Ensure the bottle previously held only water or food-safe beverages before using with pantry items.'
    }
  ],
  recycling_advice:
    'If you choose to recycle instead: empty all liquids, rinse briefly, crush flat to save bin space, re-attach the cap (most modern MRFs capture caps when attached), and place in your #1 PET plastic recycling stream.'
};
