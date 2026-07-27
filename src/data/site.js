// AETERNA — Site-wide content & configuration

export const site = {
  name: 'AETERNA',
  tagline: 'Crafted for Generations.',
  founded: 1927,
  city: 'Geneva',
  email: 'concierge@aeterna.example',
  phone: '+41 22 555 0100',
  address: 'Rue du Rhône 42, 1204 Geneva, Switzerland',
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
    linkedin: 'https://linkedin.com',
  },
};

export const announcements = [
  'Complimentary insured worldwide delivery',
  'Eight-year transferable warranty',
  'Book a private virtual boutique appointment',
  'Interest-free payment plans available',
];

// Primary navigation + mega-menu structure
export const nav = {
  collections: [
    { id: 'aeon', name: 'Aeon', desc: 'Ultra-thin dress', href: '/collections/aeon' },
    { id: 'meridian', name: 'Meridian', desc: 'Travel · GMT', href: '/collections/meridian' },
    { id: 'abyss', name: 'Abyss', desc: 'Professional divers', href: '/collections/abyss' },
    { id: 'tempo', name: 'Tempo', desc: 'Chronographs', href: '/collections/tempo' },
    { id: 'celestial', name: 'Celestial', desc: 'Grand complications', href: '/collections/celestial' },
    { id: 'heritage', name: 'Heritage', desc: 'Vintage revivals', href: '/collections/heritage' },
  ],
  discover: [
    { name: 'The Maison', href: '/about' },
    { name: 'Craftsmanship', href: '/craftsmanship' },
    { name: 'The Journal', href: '/journal' },
    { name: 'Track an Order', href: '/track-order' },
  ],
};

// Awards & press for About / footer credibility
export const awards = [
  { year: '2025', title: 'Grand Prix d’Horlogerie', detail: 'Aiguille d’Or — Celestial Tourbillon' },
  { year: '2024', title: 'Red Dot: Best of the Best', detail: 'Aeon Solaire' },
  { year: '2023', title: 'GPHG Men’s Complication', detail: 'Celestial Perpetual' },
  { year: '2022', title: 'iF Design Gold', detail: 'Meridian GMT Azur' },
  { year: '2020', title: 'Wallpaper* Design Award', detail: 'Maison of the Year' },
];

// Maison timeline for About page
export const milestones = [
  { year: '1927', title: 'The First Wristwatch', text: 'Henri Vaugirard completes the maison’s first wristwatch in a Geneva attic — the piece that would become Heritage.' },
  { year: '1962', title: 'The Art of Thinness', text: 'The original Aeon debuts at 6.9mm, redefining what a dress watch could be.' },
  { year: '1974', title: 'Into the Deep', text: 'Abyss is born from a commission for a marine research fleet, rated to 300 metres.' },
  { year: '1988', title: 'Crossing Meridians', text: 'The first Meridian GMT answers a client who crossed nine time zones a week.' },
  { year: '1996', title: 'Reaching for the Sky', text: 'Celestial launches with the maison’s first in-house moonphase caliber.' },
  { year: '2011', title: 'The Flying Tourbillon', text: 'A single master completes the first Celestial Tourbillon after eleven months of work.' },
  { year: '2026', title: 'Crafted for Generations', text: 'The maison enters its centenary decade, still family-held, still in Geneva.' },
];

// Craftsmanship pillars
export const craftPillars = [
  { n: '01', title: 'Movement', text: 'Every caliber is conceived, machined, and regulated under our own roof — no outsourced hearts.' },
  { n: '02', title: 'Dial', text: 'Grand-feu enamel, hand-guilloché, and lacquer dials, each the work of a single artisan.' },
  { n: '03', title: 'Case', text: 'Hand-polished to a mirror on tin and zinc laps, from cushion corners to bevelled lugs.' },
  { n: '04', title: 'Finishing', text: 'Anglage, Côtes de Genève, and perlage applied to surfaces most owners will never see.' },
];

// Homepage lifestyle / editorial statistics
export const maisonStats = [
  { value: 99, suffix: ' yrs', label: 'Of unbroken craft' },
  { value: 6, suffix: '', label: 'Maison collections' },
  { value: 1200, suffix: '+', label: 'Hours in a tourbillon' },
  { value: 8, suffix: ' yr', label: 'Transferable warranty' },
];

// FAQ — general (product FAQs generated per-collection below)
export const generalFaqs = [
  { q: 'Are AETERNA movements made in-house?', a: 'Yes. Every caliber is designed, machined, assembled, and regulated in our Geneva atelier. We do not use outsourced movements in any timepiece.' },
  { q: 'What does the warranty cover?', a: 'The AETERNA International Limited Warranty runs eight years and is fully transferable to future owners. It covers manufacturing defects in the movement, case, and dial under normal use.' },
  { q: 'How is my watch delivered?', a: 'Every order ships with fully insured, signature-required delivery in tamper-evident packaging, accompanied by a numbered certificate and the maison ledger entry for your reference.' },
  { q: 'Can I service my watch anywhere?', a: 'We recommend service through the maison or an authorised partner. We retain the parts, tooling, and knowledge to service any watch we have ever produced, including vintage references.' },
  { q: 'Do you offer payment plans?', a: 'Yes — interest-free instalment plans over 3, 6, or 12 months are available at checkout for most references, subject to eligibility.' },
  { q: 'Can I book a private appointment?', a: 'Certainly. Book a private virtual or in-boutique appointment with a maison advisor for a guided, unhurried consultation.' },
];

export function productFaqs(product) {
  return [
    {
      q: `What movement powers the ${product.name}?`,
      a: `The ${product.name} is driven by our in-house ${product.caliber} — a ${product.movement.toLowerCase()} caliber with ${product.jewels} and a ${product.powerReserve} power reserve, beating at ${product.frequency}.`,
    },
    {
      q: 'How water resistant is it?',
      a: `The ${product.name} is rated to ${product.waterResistance}. ${
        parseInt(product.waterResistance) >= 100
          ? 'It is suitable for swimming and, where rated to 300m or more, professional diving.'
          : 'It is well suited to daily wear and hand-washing, though we advise against submersion.'
      }`,
    },
    {
      q: 'Can I change the strap myself?',
      a: 'Yes. This reference uses our quick-release strap system, allowing tool-free changes between the bracelet and leather or rubber straps in seconds.',
    },
    {
      q: 'Is the watch numbered?',
      a: product.limited
        ? `As a limited edition of ${product.limitedQty} pieces, each ${product.name} is individually numbered on the caseback and recorded in the maison ledger.`
        : `Each ${product.name} carries its reference and a unique serial engraved on the caseback, recorded in the maison ledger for authentication and service.`,
    },
    {
      q: 'What is included in the box?',
      a: 'Your timepiece arrives in the maison presentation box with a numbered warranty certificate, a leather travel pouch, an authenticity card, and a loupe for appreciating the finishing.',
    },
  ];
}

// Coupons available at checkout / cart (UI demonstration)
export const coupons = [
  { code: 'MAISON10', label: '10% welcome credit', pct: 10 },
  { code: 'CONCIERGE', label: 'Complimentary engraving', pct: 0 },
];
