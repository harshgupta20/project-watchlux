// AETERNA — Maison collections
export const collections = [
  {
    id: 'aeon',
    name: 'Aeon',
    tagline: 'The art of thinness',
    subtitle: 'Dress',
    description:
      'Ultra-thin dress watches drawn to their essence. The Aeon line is the maison at its most restrained — proportion, finish, and the quiet confidence of a design that need not raise its voice.',
    year: '1962',
    accent: '#C6A05B',
    caseMetal: 'yellowgold',
    dial: 'champagne',
    order: 1,
  },
  {
    id: 'meridian',
    name: 'Meridian',
    tagline: 'Every hour, everywhere',
    subtitle: 'Travel · GMT',
    description:
      'Timepieces for those who live across meridians. True-GMT and world-time complications engineered to tell you where you are without asking you to think.',
    year: '1988',
    accent: '#4E7EA8',
    caseMetal: 'steel',
    dial: 'blue',
    order: 2,
  },
  {
    id: 'abyss',
    name: 'Abyss',
    tagline: 'Built for the deep',
    subtitle: 'Diver',
    description:
      'Professional dive instruments rated from 300 to 500 metres. Legibility, resilience, and pressure integrity — tools first, jewellery second.',
    year: '1974',
    accent: '#2E7D8F',
    caseMetal: 'steel',
    dial: 'blue',
    order: 3,
  },
  {
    id: 'tempo',
    name: 'Tempo',
    tagline: 'The measure of speed',
    subtitle: 'Chronograph',
    description:
      'Column-wheel chronographs with vertical clutches, from vintage panda dials to forged carbon. A collection about capturing a moment precisely.',
    year: '1969',
    accent: '#B04A3A',
    caseMetal: 'steel',
    dial: 'silver',
    order: 4,
  },
  {
    id: 'celestial',
    name: 'Celestial',
    tagline: 'The sky, worn',
    subtitle: 'Grand Complication',
    description:
      'Moonphases, perpetual calendars, and the flying tourbillon. The maison’s haute horlogerie — where mechanics reach for the astronomical.',
    year: '1996',
    accent: '#5B6BA8',
    caseMetal: 'platinum',
    dial: 'blue',
    order: 5,
  },
  {
    id: 'heritage',
    name: 'Heritage',
    tagline: 'The past, refined',
    subtitle: 'Vintage',
    description:
      'Faithful revivals of the maison’s own archive — cushion cases, sector dials, and small seconds, reborn with a century of learning.',
    year: '1927',
    accent: '#A87B4A',
    caseMetal: 'yellowgold',
    dial: 'ivory',
    order: 6,
  },
];

export function getCollection(id) {
  return collections.find((c) => c.id === id) || null;
}

// Categories used for filtering across the catalogue
export const categories = [
  'Dress',
  'GMT',
  'World Time',
  'Diver',
  'Chronograph',
  'Moonphase',
  'Perpetual Calendar',
  'Tourbillon',
  'Heritage',
];

export const materials = [
  { key: 'yellowgold', name: 'Yellow Gold' },
  { key: 'rosegold', name: 'Rose Gold' },
  { key: 'platinum', name: 'Platinum' },
  { key: 'steel', name: 'Stainless Steel' },
  { key: 'titanium', name: 'Titanium' },
  { key: 'bronze', name: 'Bronze' },
];

export const complications = [
  { key: 'chrono', name: 'Chronograph' },
  { key: 'gmt', name: 'GMT / Dual Time' },
  { key: 'worldtime', name: 'World Time' },
  { key: 'moonphase', name: 'Moonphase' },
  { key: 'perpetual', name: 'Perpetual Calendar' },
  { key: 'tourbillon', name: 'Tourbillon' },
  { key: 'powerreserve', name: 'Power Reserve' },
  { key: 'smallseconds', name: 'Small Seconds' },
];
