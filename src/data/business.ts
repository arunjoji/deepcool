import serviceAcImg from '../assets/service-ac.jpg'
import serviceFridgeImg from '../assets/service-fridge.jpg'
import serviceWashingImg from '../assets/service-washing.jpg'

export const BUSINESS = {
  name: 'Deep Cool Service',
  shortTagline: 'Reliable Doorstep Cooling & Home Appliance Care',
  locationShort: 'Thykoodam, Ernakulam, Kerala',
  fullAddress:
    'Goergia Bhavan, 51/381 A Kanayannur Poonithura, Mahatma Ln, Thykoodam, Vyttila, Keralam 682019',
  mapQuery:
    'Thykoodam, Vyttila, Ernakulam, Kerala 682019',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Thykoodam,+Vyttila,+Ernakulam,+Kerala+682019',
  email: 'coolservicedeep@gmail.com',
  primaryPhone: {
    display: '8111920725',
    formatted: '+91 81119 20725',
    tel: 'tel:+918111920725',
    whatsapp: '918111920725',
  },
  secondaryPhone: {
    display: '9747054449',
    formatted: '+91 97470 54449',
    tel: 'tel:+919747054449',
    whatsapp: '919747054449',
  },
  hours: 'Mon – Sun: 8:00 AM – 8:00 PM',
  emergencyNote: 'Same-day doorstep service available across Thykoodam & nearby areas.',
} as const

export function getWhatsAppUrl(message?: string) {
  const defaultMsg =
    'Hello Deep Cool Service, I would like to book an appliance repair/maintenance service in Ernakulam.'
  return `https://wa.me/${BUSINESS.primaryPhone.whatsapp}?text=${encodeURIComponent(
    message ?? defaultMsg
  )}`
}

export interface CoreService {
  id: string
  slug: string
  title: string
  shortTitle: string
  applianceOption: string
  tagline: string
  summary: string
  image: string
  imageAlt: string
  typesCovered: string[]
  highlights: string[]
  detailedServices: string[]
}

export const CORE_SERVICES: CoreService[] = [
  {
    id: 'ac',
    slug: 'ac-repair',
    title: 'Air Conditioner (AC) Maintenance & Repair',
    shortTitle: 'AC Repair & Servicing',
    applianceOption: 'Air Conditioner (AC)',
    tagline: 'End-to-end servicing, deep cleaning, gas charging & repairs',
    summary:
      'Complete cooling care for residential and commercial AC units—Split, Duct, Cassette, Portable, and Window ACs—handled with precision diagnostics and genuine parts.',
    image: serviceAcImg,
    imageAlt: 'Technician performing jet-pump deep cleaning on a wall-mounted split air conditioner',
    typesCovered: ['Split AC', 'Duct AC', 'Cassette AC', 'Portable AC', 'Window AC'],
    highlights: [
      'Jet-pump deep cleaning (mess-free cover)',
      'Gas refilling & leak detection',
      'Installation, uninstallation & relocation',
      'PCB, electrical & compressor repair',
    ],
    detailedServices: [
      'Professional Split & Window AC installation and safe uninstallation',
      'High-pressure jet-pump indoor & outdoor coil deep cleaning',
      'Refrigerant gas top-up / full refilling with nitrogen leak testing',
      'PCB circuit board troubleshooting and electrical wiring repairs',
      'Compressor diagnostics, capacitor replacement & overhaul',
      'Drain pipe flushing to stop indoor water leakage',
      'Preventive tune-ups & emergency breakdown maintenance for Duct & Cassette systems',
    ],
  },
  {
    id: 'refrigerator',
    slug: 'refrigerator-repair',
    title: 'Refrigerator Servicing & Repair',
    shortTitle: 'Refrigerator Repair',
    applianceOption: 'Refrigerator / Fridge',
    tagline: 'Accurate cooling diagnostics for all household fridge models',
    summary:
      'Fast doorstep repairs for single-door, double-door, and side-by-side refrigerators—restoring reliable cooling, efficiency, and freshness with genuine spares.',
    image: serviceFridgeImg,
    imageAlt: 'Technician using a multimeter to inspect a stainless-steel double-door refrigerator',
    typesCovered: ['Single-Door Fridge', 'Double-Door Fridge', 'Side-by-Side Fridge', 'Inverter Models'],
    highlights: [
      'Cooling failure & thermostat diagnostics',
      'Compressor & relay replacement',
      'Gas charging & leak sealing',
      'Defrost heater & door gasket fixes',
    ],
    detailedServices: [
      'Complete cooling failure troubleshooting & temperature calibration',
      'Compressor inspection, start relay, overload protector & replacement',
      'Refrigerant gas charging and capillary/coil leak repairs',
      'Thermostat, sensor, PCB, and auto-defrost timer/heater servicing',
      'Door gasket/beading replacement to eliminate cooling loss',
      'Ice buildup, water leakage, and abnormal noise/vibration fixes',
      'Routine maintenance checks for residential and small commercial units',
    ],
  },
  {
    id: 'washing-machine',
    slug: 'washing-machine-repair',
    title: 'Washing Machine Repair & Maintenance',
    shortTitle: 'Washing Machine Repair',
    applianceOption: 'Washing Machine',
    tagline: 'Smooth wash cycles restored for front-load, top-load & semi-auto units',
    summary:
      'Comprehensive maintenance and part replacement for front-load, top-load, and semi-automatic washing machines so your daily laundry stays hassle-free.',
    image: serviceWashingImg,
    imageAlt: 'Technician inspecting the drum and door gasket of a modern front-load washing machine',
    typesCovered: ['Front-Load', 'Top-Load', 'Semi-Automatic', 'Fully Automatic'],
    highlights: [
      'Drum, bearing & motor repairs',
      'Drainage & spin cycle issue fixes',
      'Water inlet valve & pump replacement',
      'Descaling & vibration balancing',
    ],
    detailedServices: [
      'Front-load, top-load & semi-automatic comprehensive servicing',
      'Drum alignment, bearing replacement, belt & motor repairs',
      'Drain pump repair, blockage clearing & spin cycle troubleshooting',
      'Water inlet solenoid valve, pressure switch & door lock replacement',
      'Control PCB & error code diagnostics across leading brands',
      'Machine leveling, shock absorber check & vibration balancing',
      'Tub deep cleaning and descaling to prevent odor & buildup',
    ],
  },
]

export const EXTRA_SERVICES = [
  {
    id: 'installation',
    title: 'AC Installation & Relocation',
    description:
      'Safe uninstallation, copper piping care, core drilling coordination, vacuuming, and precision mounting when you move homes or upgrade your AC unit.',
    features: [
      'Leak-free flare nut & valve checks',
      'Safe gas pump-down during uninstallation',
      'Wall bracket leveling & outdoor unit placement',
      'Full airflow & drain test before handover',
    ],
  },
  {
    id: 'amc',
    title: 'Annual Maintenance Contracts (AMC)',
    description:
      'Scheduled seasonal preventive checkups and priority breakdown support tailored for homes, apartments, clinics, offices, and retail spaces in Ernakulam.',
    features: [
      'Planned periodic deep cleaning & tune-ups',
      'Priority doorstep response during peak summer',
      'Early fault detection to prevent costly breakdowns',
      'Custom plans for single homes or multi-unit spaces',
    ],
  },
]

export const USPS = [
  {
    title: 'Certified & Experienced Technicians',
    description:
      'Skilled professionals with extensive hands-on experience across Split, Duct, Cassette ACs, Refrigerators, and Washing Machines of all major brands.',
  },
  {
    title: 'Same-Day Doorstep Service',
    description:
      'Fast dispatch across Thykoodam, Vyttila, Poonithura, Ernakulam, and nearby localities so your cooling and appliances get back online quickly.',
  },
  {
    title: 'Transparent Upfront Pricing',
    description:
      'Honest doorstep assessment and clear written/verbal estimates before any repair begins—zero surprise add-ons or hidden charges.',
  },
  {
    title: 'Genuine Spare Parts & Warranty',
    description:
      'We fit quality genuine spare parts and back our workmanship with a clear service warranty for complete peace of mind.',
  },
]

export const SUPPORTED_AREAS_CLEAN = [
  { name: 'Thykoodam', note: 'Home Base • Rapid Dispatch', primary: true },
  { name: 'Vyttila', note: 'Immediate Neighborhood', primary: true },
  { name: 'Poonithura', note: 'Immediate Neighborhood', primary: true },
  { name: 'Kadavanthra', note: 'Nearby Ernakulam', primary: false },
  { name: 'Maradu', note: 'Nearby Locality', primary: false },
  { name: 'Kundannoor', note: 'Nearby Locality', primary: false },
  { name: 'Tripunithura', note: 'Nearby Locality', primary: false },
  { name: 'Palarivattom', note: 'Nearby Locality', primary: false },
  { name: 'Elamkulam', note: 'Nearby Locality', primary: false },
  { name: 'Panampilly Nagar', note: 'Nearby Locality', primary: false },
  { name: 'Vennala', note: 'Nearby Locality', primary: false },
  { name: 'Edappally', note: 'Ernakulam Corridor', primary: false },
]

export const SUPPORTED_BRANDS = [
  'LG',
  'Samsung',
  'Daikin',
  'Voltas',
  'Blue Star',
  'Carrier',
  'Hitachi',
  'Panasonic',
  'O General',
  'Whirlpool',
  'Godrej',
  'Bosch',
  'IFB',
  'Lloyd',
  'Haier',
  'Mitsubishi Electric',
]

export const TESTIMONIALS = [
  {
    name: 'Anil Kumar M.',
    area: 'Thykoodam, Vyttila',
    service: 'Split AC Jet-Pump Cleaning & Gas Check',
    quote:
      'Called in the morning because our bedroom AC was barely cooling. The technician arrived the same day, did a neat jet-pump wash with a protective cover, explained the pressure reading honestly, and left zero mess behind.',
    rating: 5,
  },
  {
    name: 'Meera Nair',
    area: 'Poonithura, Ernakulam',
    service: 'Double-Door Refrigerator Repair',
    quote:
      'Our double-door fridge stopped cooling right before the weekend. Deep Cool Service diagnosed the faulty defrost sensor quickly, quoted the price upfront before replacing the part, and got it running cold again.',
    rating: 5,
  },
  {
    name: 'Joseph Thomas',
    area: 'Kadavanthra, Ernakulam',
    service: 'Front-Load Washing Machine Repair',
    quote:
      'Our washing machine wouldn’t drain or spin. Polite technicians, genuine replacement drain pump, and very fair charges compared to other quotes we received. Definitely keeping their number saved.',
    rating: 5,
  },
  {
    name: 'Sreelakshmi R.',
    area: 'Maradu, Ernakulam',
    service: 'Home AC AMC & Relocation',
    quote:
      'We used Deep Cool Service for shifting two split ACs to our new flat and signed up for seasonal maintenance. Neat piping work, punctual arrival, and easy communication on WhatsApp.',
    rating: 5,
  },
]

export const FAQS = [
  {
    question: 'How quickly can a technician reach my home in Thykoodam or Ernakulam?',
    answer:
      'For calls placed before afternoon, we generally offer same-day doorstep visits across Thykoodam, Vyttila, Poonithura, and nearby Ernakulam areas. For urgent cooling or fridge breakdowns, call 8111920725 or 9747054449 for the earliest available slot.',
  },
  {
    question: 'How do your inspection charges and repair pricing work?',
    answer:
      'We follow transparent upfront pricing with zero hidden fees. A technician inspects the appliance at your doorstep and shares the exact estimate before starting any repair work. Please call us to confirm the standard visiting/inspection charge for your location—and remember, work begins only after your approval.',
  },
  {
    question: 'Do you provide a warranty on repairs and spare parts?',
    answer:
      'Yes. We use genuine, quality spare parts and provide a clear service warranty covering the work performed and replaced parts. Warranty duration depends on the component and repair type, and our technician will explain it clearly at completion.',
  },
  {
    question: 'Which types of air conditioners do you service?',
    answer:
      'We handle complete maintenance, installation, uninstallation, gas refilling, jet-pump deep cleaning, and repairs for Split ACs, Duct ACs, Cassette ACs, Portable ACs, and Window ACs—for both homes and commercial spaces.',
  },
  {
    question: 'Do you offer Annual Maintenance Contracts (AMC) for offices and homes?',
    answer:
      'Yes! Our AMC plans cover scheduled seasonal servicing, coil deep cleaning, performance checks, and priority breakdown support. Reach out by phone or WhatsApp for a tailored residential or commercial quote.',
  },
  {
    question: 'What brands of AC, refrigerator, and washing machine do you support?',
    answer:
      'Our technicians service all major domestic and inverter appliance brands including LG, Samsung, Daikin, Voltas, Blue Star, Carrier, Hitachi, Panasonic, O General, Whirlpool, Godrej, Bosch, IFB, Lloyd, Haier, and Mitsubishi Electric.',
  },
]

export const APPLIANCE_OPTIONS = [
  'Air Conditioner (AC)',
  'AC Installation / Relocation',
  'Refrigerator / Fridge',
  'Washing Machine',
  'Annual Maintenance Contract (AMC)',
  'Other Cooling / Appliance Issue',
]

export const PREFERRED_TIMES = [
  'Same Day / Urgent',
  'Morning (8:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 4:00 PM)',
  'Evening (4:00 PM – 8:00 PM)',
  'Flexible / Next Available Slot',
]
