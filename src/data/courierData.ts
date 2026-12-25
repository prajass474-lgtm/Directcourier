export type CarrierCode =
  | 'AUTO'
  | 'FEDEX'
  | 'UPS'
  | 'DTDC'
  | 'DHL'
  | 'BLUEDART'
  | 'INDIAPOST';

export interface TrackingStep {
  title: string;
  sub: string;
  time: string;
  done: boolean;
}

export interface TrackingRecord {
  id: string;
  carrierCode: Exclude<CarrierCode, 'AUTO'>;
  carrier: string;
  route: string;
  status: 'In Transit' | 'Out for Delivery' | 'Delivered';
  eta: string;
  service: string;
  lastScan: string;
  steps: TrackingStep[];
}

export interface CourierPartner {
  code: Exclude<CarrierCode, 'AUTO'>;
  name: string;
  subtitle: string;
  sampleId: string;
}

export interface SupportTopic {
  id: string;
  label: string;
  shortLabel: string;
  template: string;
}

export const BRAND_CONTACT = {
  name: 'Direct Courier',
  subName: '& Cyber Cafe',
  fullName: 'Direct Courier Service & Cyber Cafe',
  phoneDisplay: '+91 78145 09199',
  phoneHref: 'tel:+917814509199',
  whatsappNumber: '917814509199',
  email: 'directcouries@gmail.com',
  addressLine1: 'Shop No. 14, Station Road Market',
  addressLine2: 'Near Central Metro Gate 2, Open Mon–Sun 8:00 AM – 10:00 PM',
  hoursFull: 'Open Today: 8:00 AM – 10:00 PM',
  hoursShort: 'Open 8 AM – 10 PM',
  pickupCutoff: '5:30 PM',
  printFormats: 'PDF, DOCX, JPG',
} as const;

export const ASSETS = {
  logo: '/src/assets/images/brand_logo_1798177522250.jpg',
  counterPhoto: '/src/assets/images/cyber_courier_counter_1798177523640.jpg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const COURIER_PARTNERS: CourierPartner[] = [
  { code: 'FEDEX', name: 'FedEx', subtitle: 'International & Air', sampleId: 'FDX88492011' },
  { code: 'UPS', name: 'UPS', subtitle: 'Global Express', sampleId: '1Z999AA10123' },
  { code: 'DTDC', name: 'DTDC', subtitle: 'Domestic Priority', sampleId: 'D74829105' },
  { code: 'DHL', name: 'DHL', subtitle: 'Worldwide Cargo', sampleId: 'DHL9920184' },
  { code: 'BLUEDART', name: 'Blue Dart', subtitle: 'Same-Day Metro', sampleId: 'BD4491029' },
  { code: 'INDIAPOST', name: 'India Post', subtitle: 'Speed Post & Reg.', sampleId: 'IP7738192IN' },
];

export const QUICK_SAMPLE_IDS = ['FDX88492011', '1Z999AA10123', 'D74829105'] as const;

export const CARRIER_LABELS: Record<Exclude<CarrierCode, 'AUTO'>, string> = {
  FEDEX: 'FedEx Express',
  UPS: 'UPS Worldwide',
  DTDC: 'DTDC Courier',
  DHL: 'DHL Express',
  BLUEDART: 'Blue Dart',
  INDIAPOST: 'India Post Speed Post',
};

export const TRACKING_RECORDS: Record<string, TrackingRecord> = {
  FDX88492011: {
    id: 'FDX88492011',
    carrierCode: 'FEDEX',
    carrier: 'FedEx Express',
    route: 'Mumbai Hub → Bengaluru Express Center',
    status: 'In Transit',
    eta: 'Tomorrow, 2:00 PM',
    service: 'Priority Air',
    lastScan: '06:40 AM',
    steps: [
      {
        title: 'Arrived at Bengaluru Sort Facility',
        sub: 'Electronic Hub, Bengaluru',
        time: 'Today 06:40',
        done: true,
      },
      {
        title: 'Departed Mumbai Air Cargo',
        sub: 'Linehaul Flight FX-412',
        time: 'Yesterday 22:15',
        done: true,
      },
      {
        title: 'Picked up by Direct Courier Counter',
        sub: 'Origin Scan Confirmed',
        time: 'Yesterday 17:30',
        done: false,
      },
    ],
  },
  '1Z999AA10123': {
    id: '1Z999AA10123',
    carrierCode: 'UPS',
    carrier: 'UPS Worldwide',
    route: 'New Delhi Gateway → London Heathrow Hub',
    status: 'Out for Delivery',
    eta: 'Today, 5:30 PM',
    service: 'UPS Saver',
    lastScan: '08:15 AM',
    steps: [
      {
        title: 'Out for Delivery with Courier',
        sub: 'Local Delivery Van #14',
        time: 'Today 08:15',
        done: true,
      },
      {
        title: 'Cleared Customs & Import Scan',
        sub: 'Heathrow Clearance Center',
        time: 'Today 04:50',
        done: true,
      },
      {
        title: 'Dispatched from Direct Courier Desk',
        sub: 'International AWB Issued',
        time: '2 Days Ago',
        done: false,
      },
    ],
  },
  D74829105: {
    id: 'D74829105',
    carrierCode: 'DTDC',
    carrier: 'DTDC Courier',
    route: 'Pune Regional Hub → Hyderabad Central',
    status: 'In Transit',
    eta: 'Tomorrow, 11:00 AM',
    service: 'DTDC Plus',
    lastScan: '07:05 AM',
    steps: [
      {
        title: 'Reached Hyderabad Apex Hub',
        sub: 'Sorted for Local Dispatch',
        time: 'Today 07:05',
        done: true,
      },
      {
        title: 'In Transit via Surface Express',
        sub: 'Pune-Hyderabad Corridor',
        time: 'Yesterday 19:40',
        done: true,
      },
      {
        title: 'Booked at Direct Courier & Cyber Cafe',
        sub: 'Counter Receipt #DC-902',
        time: 'Yesterday 14:10',
        done: false,
      },
    ],
  },
  DHL9920184: {
    id: 'DHL9920184',
    carrierCode: 'DHL',
    carrier: 'DHL Express',
    route: 'Chennai Export Hub → Dubai DXB Gateway',
    status: 'In Transit',
    eta: 'Dec 26, 4:00 PM',
    service: 'Express Worldwide',
    lastScan: '05:20 AM',
    steps: [
      {
        title: 'Processed at Dubai Sort Facility',
        sub: 'DXB Customs Pre-Cleared',
        time: 'Today 05:20',
        done: true,
      },
      {
        title: 'Departed Chennai International Hub',
        sub: 'Airway Bill Verified',
        time: 'Yesterday 23:10',
        done: true,
      },
      {
        title: 'Dropped at Direct Courier Counter',
        sub: 'Packaging & Label Complete',
        time: 'Yesterday 16:00',
        done: false,
      },
    ],
  },
  BD4491029: {
    id: 'BD4491029',
    carrierCode: 'BLUEDART',
    carrier: 'Blue Dart',
    route: 'Ahmedabad Hub → Jaipur City Center',
    status: 'Out for Delivery',
    eta: 'Today, 3:00 PM',
    service: 'Dart Apex',
    lastScan: '09:00 AM',
    steps: [
      {
        title: 'Out for Delivery',
        sub: 'Jaipur South Delivery Center',
        time: 'Today 09:00',
        done: true,
      },
      {
        title: 'Arrived at Jaipur Hub',
        sub: 'Manifest Received',
        time: 'Today 05:45',
        done: true,
      },
      {
        title: 'Shipped via Direct Courier',
        sub: 'Origin Counter Scan',
        time: 'Yesterday 18:20',
        done: false,
      },
    ],
  },
  IP7738192IN: {
    id: 'IP7738192IN',
    carrierCode: 'INDIAPOST',
    carrier: 'India Post Speed Post',
    route: 'Lucknow GPO → Varanasi Cantt',
    status: 'In Transit',
    eta: 'Tomorrow, 1:00 PM',
    service: 'Speed Post',
    lastScan: '07:50 AM',
    steps: [
      {
        title: 'Item Dispatched from Lucknow NSH',
        sub: 'Bagged for Varanasi RMS',
        time: 'Today 07:50',
        done: true,
      },
      {
        title: 'Item Booked at Counter',
        sub: 'Direct Courier Partner Desk',
        time: 'Yesterday 15:15',
        done: false,
      },
    ],
  },
};

export function detectCarrierCode(id: string): Exclude<CarrierCode, 'AUTO'> {
  const clean = id.trim().toUpperCase();
  if (clean.startsWith('1Z')) return 'UPS';
  if (clean.startsWith('FDX')) return 'FEDEX';
  if (clean.startsWith('DHL')) return 'DHL';
  if (clean.startsWith('BD')) return 'BLUEDART';
  if (clean.endsWith('IN') || clean.startsWith('IP')) return 'INDIAPOST';
  return 'DTDC';
}

export function resolveTrackingRecord(rawId: string, selectedCarrier: CarrierCode): TrackingRecord {
  const cleanId = (rawId || 'FDX88492011').trim().toUpperCase();
  const known = TRACKING_RECORDS[cleanId];
  if (known) {
    return known;
  }

  const detectedCode = selectedCarrier !== 'AUTO' ? selectedCarrier : detectCarrierCode(cleanId);
  return {
    id: cleanId,
    carrierCode: detectedCode,
    carrier: CARRIER_LABELS[detectedCode],
    route: 'Origin Counter → Regional Express Hub',
    status: 'In Transit',
    eta: 'Tomorrow, 6:00 PM',
    service: 'Universal Express',
    lastScan: 'Just Now',
    steps: [
      {
        title: 'Carrier Lookup Requested',
        sub: 'Contact our desk on WhatsApp for verified live scan details',
        time: 'Today',
        done: true,
      },
      {
        title: 'AWB Format Detected',
        sub: `Matched to ${CARRIER_LABELS[detectedCode]} network`,
        time: 'Origin Scan',
        done: false,
      },
    ],
  };
}

export const SUPPORT_TOPICS: SupportTopic[] = [
  {
    id: 'track',
    label: 'Track My Parcel',
    shortLabel: 'Track Parcel',
    template: 'Hi Direct Courier, please check the live status for my tracking ID: ',
  },
  {
    id: 'pickup',
    label: 'Book Doorstep Pickup',
    shortLabel: 'Book Pickup',
    template: 'Hi Direct Courier, I want to book a doorstep courier pickup. Pickup address: ',
  },
  {
    id: 'print',
    label: 'Send Print / Scan Files',
    shortLabel: 'Send Print Files',
    template: 'Hi Cyber Cafe Desk, I am sending documents on WhatsApp for printing/scanning: ',
  },
  {
    id: 'pc',
    label: 'Cyber Cafe PC Slot',
    shortLabel: 'PC / Forms',
    template: 'Hi Cyber Cafe Desk, I would like to reserve a high-speed PC slot at: ',
  },
  {
    id: 'forms',
    label: 'Online Form Help',
    shortLabel: 'Form Help',
    template: 'Hi Desk, I need help filling an online form (Passport / Exam / PAN): ',
  },
];

export const SUPPORT_FAQS = [
  {
    question: 'Can I send PDFs on WhatsApp to print?',
    answer:
      'Yes. Send your PDF or image on WhatsApp with page count and color preference, and pick up prints at the counter.',
  },
  {
    question: 'Which couriers can you track?',
    answer:
      'We track FedEx, UPS, DTDC, DHL Express, Blue Dart, Delhivery, and India Post Speed Post from one AWB search.',
  },
  {
    question: 'How fast is doorstep pickup?',
    answer:
      'Requests confirmed before 5:30 PM are collected the same day within 60–90 minutes with an instant digital AWB receipt.',
  },
];

export const SOCIAL_LINKS = [
  { id: 'instagram', label: 'Instagram', href: 'https://instagram.com' },
  { id: 'facebook', label: 'Facebook', href: 'https://facebook.com' },
  { id: 'youtube', label: 'YouTube', href: 'https://youtube.com' },
  { id: 'x', label: 'X', href: 'https://x.com' },
] as const;
