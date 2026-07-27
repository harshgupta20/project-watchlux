// AETERNA — Sample account data (demonstration only)
export const account = {
  name: 'Alexander Whitmore',
  firstName: 'Alexander',
  email: 'a.whitmore@example.com',
  memberSince: '2021',
  tier: 'Cercle Privé',
  initials: 'AW',
};

export const orders = [
  {
    id: 'AET-2026-04871',
    date: '2026-06-14',
    status: 'Delivered',
    total: 34200,
    items: [{ slug: 'celestial-moonphase', name: 'Celestial Moonphase', qty: 1, price: 34200, strap: 'Midnight Alligator Leather' }],
    timeline: [
      { label: 'Order placed', date: 'Jun 14, 2026', done: true },
      { label: 'In final inspection', date: 'Jun 15, 2026', done: true },
      { label: 'Dispatched from Geneva', date: 'Jun 16, 2026', done: true },
      { label: 'Delivered', date: 'Jun 18, 2026', done: true },
    ],
  },
  {
    id: 'AET-2026-05120',
    date: '2026-07-09',
    status: 'In transit',
    total: 16400,
    items: [{ slug: 'meridian-gmt-azur', name: 'Meridian GMT Azur', qty: 1, price: 16400, strap: 'Brushed Steel Bracelet' }],
    timeline: [
      { label: 'Order placed', date: 'Jul 09, 2026', done: true },
      { label: 'In final inspection', date: 'Jul 10, 2026', done: true },
      { label: 'Dispatched from Geneva', date: 'Jul 11, 2026', done: true },
      { label: 'Out for delivery', date: 'Expected Jul 24, 2026', done: false },
    ],
  },
  {
    id: 'AET-2026-05233',
    date: '2026-07-20',
    status: 'In production',
    total: 22400,
    items: [{ slug: 'tempo-chronograph-argent', name: 'Tempo Chronograph Argent', qty: 1, price: 22400, strap: 'Black Alligator Leather' }],
    timeline: [
      { label: 'Order placed', date: 'Jul 20, 2026', done: true },
      { label: 'In final inspection', date: 'Expected Jul 26, 2026', done: false },
      { label: 'Dispatched from Geneva', date: '—', done: false },
      { label: 'Delivered', date: '—', done: false },
    ],
  },
];

export const addresses = [
  { id: 1, label: 'Residence', name: 'Alexander Whitmore', line1: '18 Cadogan Square', line2: 'Knightsbridge', city: 'London', postcode: 'SW1X 0HT', country: 'United Kingdom', phone: '+44 20 7555 0198', default: true },
  { id: 2, label: 'Office', name: 'Alexander Whitmore', line1: '1 Finsbury Avenue', line2: 'Floor 12', city: 'London', postcode: 'EC2M 2PP', country: 'United Kingdom', phone: '+44 20 7555 0142', default: false },
];

export const savedCards = [
  { id: 1, brand: 'Visa', last4: '4419', exp: '08 / 28', holder: 'A WHITMORE', default: true },
  { id: 2, brand: 'Amex', last4: '2007', exp: '02 / 27', holder: 'A WHITMORE', default: false },
];

export const notifications = [
  { id: 1, title: 'Your Meridian GMT Azur has shipped', time: '2 days ago', unread: true },
  { id: 2, title: 'A private preview: the new Perpetual in rose gold', time: '5 days ago', unread: true },
  { id: 3, title: 'Your Celestial Moonphase service is due in 6 months', time: '2 weeks ago', unread: false },
  { id: 4, title: 'Welcome to the Cercle Privé', time: '1 month ago', unread: false },
];
