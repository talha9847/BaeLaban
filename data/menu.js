// All menu content in one place. Prices and names are from the Bae Laban menu card.

export const hero = {
  product: { name: 'Pistachio Lotus', line: 'Salankatiya · Signature', price: 350, img: '/img/pistachio-lotus.png', w: 1000, h: 793 },
  trending: { name: 'Kinder Nutella', img: '/img/kinder-nutella.png', w: 1000, h: 793 },
};

// Pinned horizontal gallery. `bg` is the stage colour, `glow` the flavour light behind the product.
export const lineup = [
  { name: 'Pistachio Nutella', line: 'Nutty meets chocolaty.', tag: 'Salankatiya · ₹350', img: '/img/pistachio-nutella.png', w: 1000, h: 790, bg: '#0E2A1C', glow: '#9BD15A' },
  { name: 'Strawberry Nutella', line: 'Fruity & indulgent. Seasonal.', tag: 'Qashtutah · ₹350', img: '/img/strawberry-nutella.png', w: 1000, h: 779, bg: '#2A0F16', glow: '#FF5A6E' },
  { name: 'Mango Bae', line: 'An authentic Egyptian delight. Seasonal.', tag: 'Special · ₹400', img: '/img/mango-bae.png', w: 1000, h: 883, bg: '#22140A', glow: '#E39A4A' },
  { name: 'Blueberry Tres Leches', line: 'Three milks, one blueberry twist.', tag: 'Tres Leches · ₹250', img: '/img/tres-blueberry.png', w: 1000, h: 876, bg: '#130F2E', glow: '#7B6BFF' },
  { name: 'Nutella Shake', line: 'Classic, chocolate, irresistible.', tag: 'Shakes · ₹200', img: '/img/shake-nutella.png', w: 669, h: 1000, bg: '#1E120B', glow: '#C98A55' },
  { name: 'Strawberry Bae', line: 'Strawberries, cream, dark chocolate.', tag: 'Special · ₹350', img: '/img/strawberry-bae.png', w: 1000, h: 995, bg: '#2B0A12', glow: '#FF4D5E' },
];

export const bento = [
  { key: 'bowls', label: 'Signature bowls', title: 'Louah, Salankatiya, Koshari, Qashtutah', price: '₹350', img: '/img/kinder-nutella.png', w: 1000, h: 793, alt: 'Kinder Nutella bowl', cursor: 'Explore' },
  { key: 'shakes', label: 'Shakes', title: 'Pistachio, Lotus, Nutella', price: '₹200', img: '/img/shake-lotus.png', w: 613, h: 1000, alt: 'Lotus shake', cursor: 'Explore' },
  { key: 'tres', label: 'Tres Leches', title: 'Mango, Blueberry, Strawberry', price: '₹250', img: '/img/tres-mango.png', w: 1000, h: 906, alt: 'Mango tres leches', cursor: 'Explore' },
  { key: 'zabadi', label: 'Zabadi', title: 'Strawberry, Pistachio, Nutella', price: '₹160', img: '/img/zabadi-pistachio.png', w: 900, h: 1000, alt: 'Pistachio zabadi cup', cursor: 'Explore' },
  { key: 'kashka', label: 'Made for sharing', title: 'Kashka', price: '₹650', img: '/img/kashka.png', w: 1000, h: 643, alt: 'Kashka box', cursor: 'Share' },
];

export const outlets = ['Jogeshwari', 'Mira Road', 'Clare Road', 'Versova', 'Malad', 'Bandra', 'Nalasopara', 'Juhapura', 'Nikol', 'CG Road'];

export const franchiseStats = [
  { value: '₹5L', label: 'Franchise fee' },
  { value: '5%', label: 'Monthly royalty' },
  { value: '250–300', label: 'Sq ft footprint' },
  { value: '6', label: 'Team per outlet' },
];

export const contact = { phone: '+91 70235 12378', tel: '+917023512378', email: 'info@baelaban.com', instagram: '@bae.laban' };
