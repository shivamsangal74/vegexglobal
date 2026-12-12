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
  address: 'Kamboj Colony, Shamli-247776, Uttar Pradesh, India',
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
    copy: 'Orders leave Shamli for homes, kitchens, and trade buyers across the route.',
    image: '/images/banana.jpg',
    alt: 'Green bananas growing on the plant',
  },
]

export const boxes = [
  {
    name: 'Homes',
    for: 'A morning crate for the kitchen',
    intent: 'home',
    image: '/images/carrots.jpg',
    alt: 'Orange carrots lying on their green tops',
    points: ['Cut the morning it leaves', 'Washed and bunched', 'Replaced if it is not fresh'],
  },
  {
    name: 'Kitchens',
    for: 'Restaurants that cook the same day',
    intent: 'kitchen',
    featured: true,
    image: '/images/ginger.jpg',
    alt: 'A heap of fresh ginger roots',
    points: ['Standing morning crate', 'Farm and cut time on the card', 'Same-day replacement'],
  },
  {
    name: 'Trade',
    for: 'Buyers who need the standard held',
    intent: 'trade',
    image: '/images/onion.jpg',
    alt: 'Red onions held in a hand',
    points: ['The same cold hold', 'Named farms', 'Nothing stored overnight'],
  },
]

export const notes = [
  {
    quote: 'The spinach tastes like it was cut, not stored.',
    by: 'Home kitchen',
  },
  {
    quote: 'We stopped writing the menu until the crate was open.',
    by: 'Restaurant kitchen',
  },
  {
    quote: 'Guests asked what changed. It was only the vegetables.',
    by: 'Buying desk',
  },
]

export const manifestoLines = [
  ['We', 'do', 'not'],
  ['warehouse'],
  ['vegetables.'],
  ['We', 'move', 'them'],
  ['from', 'soil', 'to'],
  ['kitchen', 'while'],
  ['they', 'still'],
  ['remember', 'the', 'field.'],
]

export const trust = [
  'Cut the morning it ships',
  'Held cold from the wash to the door',
  'Farm name and cut time on every card',
  'If it is tired, it does not leave',
]
