import vegetables from './vegetables.json'

export const brand = {
  name: 'Vegex',
  mark: 'VEGEX',
  line: 'Import · Export',
  domain: 'vegexglobal.com',
  emails: ['bansallakshay633@gmail.com', 'vegexglobal123@gmail.com'],
  phones: [
    { display: '94100 21546', href: 'tel:+919410021546' },
    { display: '89234 58999', href: 'tel:+918923458999' },
  ],
  address: 'Near Shiv Mandir, Kamboj Colony, Shamli-247776, Uttar Pradesh, India',
  cities: 'Shamli, Global, ALL India ',
  instagram: 'vegexglobaltraders',
  instagramName: 'veg.export',
  instagramUrl: 'https://www.instagram.com/vegexglobaltraders/',
  instagramBio: [
    'The Onion & Fresh Vegetables Specialist',
    'Domestic Wholesale & Global Export',
    'Bulk Orders · Top grade produce',
  ],
  whatsapp: 'Vegexglobaltraders',
  whatsappUrl: 'https://wa.me/message/JVVCYM6TYR3YP1',
}

export const produce = vegetables.morning.map((item, index) => ({
  ...item,
  num: String(index + 1).padStart(2, '0'),
}))

export const ticker = [...produce.map((item) => item.name), ...vegetables.stall]

export const rail = [
  {
    src: '/images/rows.jpg',
    alt: 'Baskets of bitter gourd, cucumber, chilli, and carrot',
    label: 'Morning stall',
    place: 'Karela · kakdi · mirch',
  },
  {
    src: '/images/tomatoes.jpg',
    alt: 'Vine tomatoes',
    label: 'Vine tomato',
    place: 'Nashik',
  },
  {
    src: '/images/greens.jpg',
    alt: 'A bunch of spinach',
    label: 'Spinach',
    place: 'Palak',
  },
  {
    src: '/images/carrots.jpg',
    alt: 'Carrots with tops',
    label: 'Carrot',
    place: 'Gajar',
  },
  {
    src: '/images/harvest.jpg',
    alt: 'A still life of mixed vegetables',
    label: 'The crate',
    place: 'Mixed morning',
  },
  {
    src: '/images/bunches.jpg',
    alt: 'Leeks and carrots on a market table',
    label: 'Market table',
    place: 'Leek · carrot',
  },
  {
    src: '/images/peppers.jpg',
    alt: 'Four bell peppers',
    label: 'Capsicum',
    place: 'Shimla mirch',
  },
  {
    src: '/images/broccoli.jpg',
    alt: 'Broccoli',
    label: 'Broccoli',
    place: 'Pune plateau',
  },
]

export const steps = [
  {
    num: '01',
    title: 'Gather',
    kicker: 'At dawn',
    copy: 'The list is made at the farm gate and the morning stall together. What is soft, split, or tired does not get a place in the crate.',
    image: '/images/onion.jpg',
    alt: 'Three red onions held over a pile of red onions',
  },
  {
    num: '02',
    title: 'Cool',
    kicker: 'Held at 4°C',
    copy: 'Bunches are washed in cold water and held cold. Leaves stay crisp because they never sit in a warm van waiting for a route to fill.',
    image: '/images/chilli.jpg',
    alt: 'A pile of fresh green chillies',
  },
  {
    num: '03',
    title: 'Pack',
    kicker: 'By hand, by list',
    copy: 'Each crate is weighed and packed against that morning’s list. The card inside names the farm and the cut time.',
    image: '/images/garlic.jpg',
    alt: 'A pile of white garlic bulbs',
  },
  {
    num: '04',
    title: 'Arrive',
    kicker: 'Before noon',
    copy: 'Orders leave Shamli for trade buyers across the route.',
    image: '/images/banana.jpg',
    alt: 'Green bananas growing on the plant',
  },
]

export const trade = {
  name: 'Large trade',
  for: 'Bulk lots for traders and wholesale buyers. Onion is the major product, with garlic, ginger, banana, carrot, and green chilli on the same list.',
  image: '/images/onion.jpg',
  alt: 'Red onions held in a hand',
  points: ['Wholesale and bulk orders', 'Domestic supply and export', 'Direct dealing from Shamli'],
}

export const notes = [
  {
    quote: 'The lot arrived the way it was described. Grade and weight matched.',
    by: 'Trade buyer',
  },
  {
    quote: 'Onion leads the list. The other produce moves with the same order.',
    by: 'Wholesale desk',
  },
  {
    quote: 'We buy in quantity. The desk talks volume, not a small crate.',
    by: 'Buying desk',
  },
]

export const manifestoLines = [
  ['We', 'do', 'not'],
  ['warehouse'],
  ['vegetables.'],
  ['We', 'move', 'them'],
  ['from', 'soil', 'to'],
  ['market', 'while'],
  ['they', 'still'],
  ['remember', 'the', 'field.'],
]

export const trust = [
  {
    title: 'Established on 2 December 2026',
    copy: 'M/S VEGEX GLOBAL TRADERS, a proprietorship of Lakshay Bansal, started trading in Shamli on this date.',
  },
  {
    title: 'GSTIN 09JLNPB8934H1ZI',
    copy: 'Regular GST registration, issued on 1 December 2026. Trade name M/S VEGEX GLOBAL TRADERS.',
  },
  {
    title: 'Udyam UDYAM-UP-44-0048753',
    copy: 'Registered with the Ministry of MSME on 4 December 2026. Micro enterprise.',
  },
  {
    title: 'Wholesale of fruits and vegetables',
    copy: 'This is the activity named on the Udyam certificate.',
  },
]
