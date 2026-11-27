import type { LucideIcon } from 'lucide-react'
import { Hammer, HardHat, House, PackageOpen, Trees, Truck } from 'lucide-react'

export type Service = {
  slug: string
  title: string
  navLabel: string
  description: string
  tag: string
  icon: LucideIcon
  image: string
  imageAlt: string
  intro: string
  weTake: string[]
  idealFor: string[]
  faqs: { q: string; a: string }[]
}

export const SERVICES: Service[] = [
  {
    slug: 'junk-removal',
    title: 'Residential & Commercial Junk Removal',
    navLabel: 'Junk Removal',
    description: 'Furniture, appliances, mattresses, electronics and office clutter hauled away in one trip.',
    tag: 'Most Popular',
    icon: House,
    image: '/images/ba-garage.png',
    imageAlt: 'Garage before and after a full junk removal in Springfield, MO',
    intro:
      'Point at it and it is gone. Our crew does all the lifting, loading and sweeping up, whether it is a single couch or a basement full of stuff you have been meaning to deal with for years. You get one flat price before we lift a thing.',
    weTake: [
      'Couches, recliners & mattresses',
      'Refrigerators, washers & dryers',
      'TVs, computers & electronics',
      'Office desks, chairs & cubicles',
      'Garage & basement clutter',
      'Exercise equipment & grills',
    ],
    idealFor: ['Homeowners', 'Renters', 'Offices', 'Retail spaces', 'Moving day'],
    faqs: [
      {
        q: 'Do I need to move items to the curb?',
        a: 'Nope. We pull items from wherever they sit: attic, basement, back bedroom. Just show us what goes.',
      },
      {
        q: 'What happens to my stuff?',
        a: 'Usable items get donated locally whenever possible, metals get recycled, and only true junk goes to the landfill.',
      },
      {
        q: 'Can you come the same day?',
        a: 'Often, yes. Call before noon and we will do our best to get you on the schedule that afternoon.',
      },
    ],
  },
  {
    slug: 'trailer-drop-off',
    title: 'Trailer Drop-Off Service',
    navLabel: 'Trailer Drop-Off',
    description: 'We drop a trailer, you fill it at your pace, we haul it off. Perfect for big projects.',
    tag: 'DIY Friendly',
    icon: Truck,
    image: '/images/svc-trailer.png',
    imageAlt: 'Dump trailer dropped off in a Springfield driveway for a renovation project',
    intro:
      'Working on a remodel or a big purge and want to go at your own pace? We park a trailer in your driveway, you load it on your schedule, and we haul it away when you are done. Cheaper than a dumpster and easier on your driveway.',
    weTake: [
      'Renovation & remodel debris',
      'Old carpet, flooring & drywall',
      'Roofing shingles (custom quote)',
      'Household purge items',
      'Yard waste & brush',
      'Furniture & boxes',
    ],
    idealFor: ['DIY remodels', 'Big move-outs', 'Landlords', 'Weekend projects'],
    faqs: [
      {
        q: 'How long can I keep the trailer?',
        a: 'Standard rentals are a few days. Need longer? Just ask and we will work out a flat rate that fits your project.',
      },
      {
        q: 'Will it damage my driveway?',
        a: 'Our trailers sit on wheels and we place boards under the jack, so it is far gentler than a roll-off dumpster.',
      },
      {
        q: 'Is there anything I cannot put in it?',
        a: 'No hazardous materials, paint, tires, pianos or hot tubs. Heavy debris like concrete or dirt needs a custom quote.',
      },
    ],
  },
  {
    slug: 'construction-cleanup',
    title: 'Job Site & Construction Clean Up',
    navLabel: 'Construction Clean Up',
    description: 'Contractors and remodelers: scrap, packaging and debris cleared so you can finish faster.',
    tag: 'Contractor Rates',
    icon: HardHat,
    image: '/images/hero-crew.png',
    imageAlt: 'TheHaulGuys crew loading construction debris into a haul truck',
    intro:
      'Your crew should be building, not hauling. We clear lumber scraps, packaging, drywall and debris from active job sites and final punch-outs so you can hand over a clean site on time. Ask about recurring contractor rates.',
    weTake: [
      'Lumber scraps & pallets',
      'Drywall & insulation',
      'Cabinets & countertops',
      'Packaging & cardboard',
      'Fixtures, tubs & toilets',
      'Final clean-out debris',
    ],
    idealFor: ['General contractors', 'Remodelers', 'Property managers', 'Flippers'],
    faqs: [
      {
        q: 'Do you offer recurring pickups?',
        a: 'Yes. We can set a weekly or per-phase schedule and lock in a contractor rate for the whole project.',
      },
      {
        q: 'Can you invoice my company?',
        a: 'Absolutely. We are fully insured and happy to provide a COI and invoice your business directly.',
      },
      {
        q: 'Do you haul concrete or brick?',
        a: 'Heavy debris like concrete, brick, dirt and gravel requires a custom quote due to weight limits.',
      },
    ],
  },
  {
    slug: 'clean-outs',
    title: 'Estate, Rental & Hoarder Clean Outs',
    navLabel: 'Clean Outs',
    description: 'Respectful, judgment-free full-property clean outs for families, landlords and realtors.',
    tag: 'Discreet',
    icon: PackageOpen,
    image: '/images/svc-estate.png',
    imageAlt: 'Two TheHaulGuys crew members carefully carrying a dresser during an estate clean out',
    intro:
      'Clearing out a loved one\u2019s home or a trashed rental is hard enough. We handle full-property clean outs with care and discretion, set aside anything you want to keep, and leave the place broom-swept and ready for the next chapter.',
    weTake: [
      'Whole-home contents',
      'Furniture & appliances',
      'Clothing & household goods',
      'Tenant-left belongings',
      'Hoarding situations',
      'Attics, sheds & garages',
    ],
    idealFor: ['Families & executors', 'Landlords', 'Realtors', 'Property managers'],
    faqs: [
      {
        q: 'Can you set aside items we want to keep?',
        a: 'Yes. Walk us through first or flag items with tape, and we will set aside keepsakes, paperwork and valuables.',
      },
      {
        q: 'Do you handle hoarder situations?',
        a: 'We do, with zero judgment and total discretion. Unmarked clothing and quiet, respectful crews are standard.',
      },
      {
        q: 'Can you work with my realtor or property manager?',
        a: 'Of course. We coordinate access directly so you do not have to be on site.',
      },
    ],
  },
  {
    slug: 'light-demolition',
    title: 'Light Demolition (Sheds, Decks, Drywall)',
    navLabel: 'Light Demolition',
    description: 'Tear-down and removal of sheds, decks, fences, playsets and interior drywall.',
    tag: 'Tear-Down + Haul',
    icon: Hammer,
    image: '/images/ba-shed.png',
    imageAlt: 'Old backyard shed before and after demolition and removal in Republic, MO',
    intro:
      'That rotting shed or wobbly deck is not going to tear itself down. We demo it, load it and haul every board away in one visit, leaving a clean slate for your next project. One flat price covers demo and disposal.',
    weTake: [
      'Sheds & small outbuildings',
      'Decks & porches',
      'Fences & gates',
      'Playsets & swing sets',
      'Interior drywall & cabinets',
      'Above-ground pools',
    ],
    idealFor: ['Backyard refreshes', 'Pre-remodel prep', 'Home sellers', 'Landlords'],
    faqs: [
      {
        q: 'Do I need a permit?',
        a: 'Most small shed and deck removals in Greene County do not, but we will let you know if your project might.',
      },
      {
        q: 'Do you remove concrete footings?',
        a: 'Light footings can usually be included. Full concrete slabs require a custom quote.',
      },
      {
        q: 'What about electrical or plumbing?',
        a: 'Please have utilities disconnected by a licensed pro before demo day. We will handle everything after that.',
      },
    ],
  },
  {
    slug: 'yard-waste',
    title: 'Yard Waste & Storm Damage Removal',
    navLabel: 'Yard Waste & Storm',
    description: 'Branches, brush, limbs and storm debris cleared fast when Ozarks weather hits.',
    tag: 'Fast Response',
    icon: Trees,
    image: '/images/ba-yard.png',
    imageAlt: 'Yard full of storm debris before and after cleanup in Nixa, MO',
    intro:
      'When an Ozarks storm drops limbs all over your yard, we move fast. Brush piles, fallen branches, overgrowth and seasonal yard waste get loaded up and hauled off, often the same day you call.',
    weTake: [
      'Fallen limbs & branches',
      'Brush & overgrowth',
      'Leaves & yard clippings',
      'Storm-damaged fencing',
      'Old landscaping & timbers',
      'Stumps (custom quote)',
    ],
    idealFor: ['Storm cleanup', 'Spring & fall cleanups', 'Overgrown lots', 'Rental turnovers'],
    faqs: [
      {
        q: 'Do you cut down trees?',
        a: 'We focus on removal and hauling. If limbs are already down, we can cut them to size and haul them off.',
      },
      {
        q: 'How fast can you come after a storm?',
        a: 'We prioritize storm calls and are often on site within 24 hours, sometimes the same day.',
      },
      {
        q: 'Do I need to bag leaves and clippings?',
        a: 'Bagging helps keep the price down, but it is not required. We can rake and load loose piles too.',
      },
    ],
  },
]

export const HOW_IT_WORKS = [
  { title: 'Get a flat-rate quote', body: 'Call, fill out the quick form, or snap a photo for an instant AI estimate.' },
  { title: 'We show up & lift', body: 'Our uniformed, insured crew arrives on time and does all of the heavy lifting.' },
  { title: 'Pay the price we quoted', body: 'No fuel fees, no surprise surcharges. The number we quote is the number you pay.' },
]

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug)
}
