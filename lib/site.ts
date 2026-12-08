export const SITE = {
  name: 'TheHaulGuys',
  slogan: 'Flat Rates, Fast Hauls, No B.S.',
  phone: '417-501-9034',
  phoneHref: 'tel:417-501-9034',
  email: 'deon@thehaulguys.net',
  owner: 'Deon',
  area: 'Springfield, MO + 50-Mile Radius',
}

export const NAV_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Contact', href: '/contact' },
  { label: 'My Account', href: '/dashboard' },
]

export const SERVICE_AREA = [
  'Springfield',
  'Nixa',
  'Ozark',
  'Republic',
  'Willard',
  'Battlefield',
  'Rogersville',
  'Strafford',
  'Marshfield',
  'Bolivar',
  'Branson',
  'Mount Vernon',
]

export const SERVICE_OPTIONS = [
  'Residential & Commercial Junk Removal',
  'Trailer Drop-Off Service',
  'Job Site & Construction Clean Up',
  'Estate, Rental & Hoarder Clean Outs',
  'Light Demolition (Sheds, Decks, Drywall)',
  'Yard Waste & Storm Damage Removal',
]

export type VolumeTier = {
  id: string
  label: string
  short: string
  min: number
  max: number
  fill: number
}

export const VOLUME_TIERS: VolumeTier[] = [
  { id: 'min', label: 'Minimum Charge', short: 'Min', min: 95, max: 95, fill: 8 },
  { id: 'quarter', label: '1/4 Truck', short: '1/4', min: 150, max: 225, fill: 25 },
  { id: 'half', label: '1/2 Truck', short: '1/2', min: 250, max: 350, fill: 50 },
  { id: 'full', label: 'Full Truck', short: 'Full', min: 450, max: 600, fill: 100 },
]

export function formatRange(min: number, max: number) {
  const amount = (value: number) => `$${Number.isInteger(value) ? value : value.toFixed(2)}`
  return min === max ? amount(min) : `${amount(min)} – ${amount(max)}`
}
