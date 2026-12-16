/**
 * Single source of truth for every piece of copy and every link on the site.
 * Edit this file to update it — no component holds content of its own.
 *
 * One site, one card per employee. Each employee's card lives at
 *     https://hilf-business-card-new.vercel.app/<slug>
 * and that is the link the QR code on their printed card points to.
 *
 * Keep this file plain data (no imports): the build and the QR script
 * read it too.
 */

/** The live address. The QR codes are made from this. */
export const SITE_URL = 'https://hilf-business-card-new.vercel.app';

/* ------------------------------------------------------------------ *
 *  COMPANY — shared by every card.
 *  The description is HILF Shipping's own wording from hilfshipping.com.
 * ------------------------------------------------------------------ */
export const company = {
  name: 'HILF Shipping LLC FZ',
  site: 'https://hilfshipping.com/',
  siteLabel: 'hilfshipping.com',
  tagline: 'Dry bulk chartering with ethical global execution.',
  intro:
    'HILF Shipping supports the worldwide movement of dry bulk commodities through voyage charter, time charter and commercial management services.',
};

/* ------------------------------------------------------------------ *
 *  OFFICE — shared by every card. No directions button: the Location
 *  button opens the office's own listing on Google Maps.
 * ------------------------------------------------------------------ */
export const office = {
  label: 'HILF Shipping LLC FZ',
  lines: ['Tamani Arts Building', 'Al Asayel St, Business Bay', 'Dubai, United Arab Emirates'],
  /** vCard fields */
  street: 'Tamani Arts Building, Al Asayel St, Business Bay',
  city: 'Dubai',
  country: 'United Arab Emirates',
  /** The office's own Google Maps listing (its place ID). */
  map: 'https://maps.google.com/?cid=12299312600407320269',
};

/* ------------------------------------------------------------------ *
 *  EMPLOYEES — one entry each, in the order the team is listed.
 *
 *    slug          the link: SITE_URL/<slug>. Lowercase, dashes, no spaces.
 *                  Never change it once cards are printed — it is in the QR.
 *    phone         digits only, country code first, no +, spaces or dashes
 *    whatsapp      same format. Leave out and the WhatsApp button goes.
 *    phoneDisplay  the number as people read it
 *    linkedin      full URL. Leave out and the LinkedIn button goes.
 *    linkedinHandle  optional — the line under "LinkedIn". Their name
 *                  when left out; set it if the profile is named differently.
 *    teams         the email they sign in to Microsoft Teams with. Leave
 *                  out and the Teams button goes.
 *                  Set linkedin or teams to '' to keep its button on the
 *                  card, greyed out, until the link is known.
 * ------------------------------------------------------------------ */
const STAFF = [
  {
    slug: 'asif',
    name: 'Asif Bin Hossain',
    givenName: 'Asif',
    familyName: 'Bin Hossain',
    role: 'Senior Manager - Dry Cargo Chartering',
    phone: '971504020908',
    phoneDisplay: '+971 50 402 0908',
    whatsapp: '971504020908',
    email: 'asif@hilfshipping.com',
    linkedin: 'https://www.linkedin.com/in/asifbh/',
    teams: 'asif.asll@hotmail.com',
  },
  {
    slug: 'hameed',
    name: 'Hameed Abdullah',
    givenName: 'Hameed',
    familyName: 'Abdullah',
    role: 'CEO / Founder',
    phone: '971545400107',
    phoneDisplay: '+971 54 540 0107',
    whatsapp: '919884552834',
    email: 'hameed@hilfshipping.com',
    // The company page, as supplied — not a personal profile.
    linkedin: 'https://www.linkedin.com/company/hilf-shipping-llc-fz/',
    linkedinHandle: 'HILF Shipping LLC FZ',
    teams: 'hameedj6@gmail.com',
  },
  {
    slug: 'jana-alam',
    name: 'MD Jana Alam',
    givenName: 'MD Jana',
    familyName: 'Alam',
    role: 'Director - Dry Cargo Chartering / Operations',
    phone: '971542008753',
    phoneDisplay: '+971 54 200 8753',
    whatsapp: '971542008753',
    email: 'janaalam@hilfshipping.com',
    linkedin: 'https://www.linkedin.com/in/md-jana-alam-294944248/',
    teams: 'janaalam2929@gmail.com',
  },
  {
    slug: 'jana-alam-new',
    name: 'MD Jana Alam',
    givenName: 'MD Jana',
    familyName: 'Alam',
    role: 'Chief Operation Officer',
    phone: '971542008753',
    phoneDisplay: '+971 54 200 8753',
    whatsapp: '971542008753',
    email: 'janaalam@hilfshipping.com',
    linkedin: 'https://www.linkedin.com/in/md-jana-alam-294944248/',
    teams: 'janaalam2929@gmail.com',
  },
  {
    slug: 'akash',
    name: 'Akash Akkiparambath',
    givenName: 'Akash',
    familyName: 'Akkiparambath',
    role: 'Manager - Dry Cargo Chartering / Operations',
    phone: '971585267580',
    phoneDisplay: '+971 58 526 7580',
    whatsapp: '971585267580',
    email: 'akash@hilfshipping.com',
    linkedin: 'https://www.linkedin.com/in/akash-akkiparambath-1a5a7221b/',
    teams: 'akash_a@outlook.com',
  },
  {
    slug: 'jabir',
    name: 'Jabir Mohamed',
    givenName: 'Jabir',
    familyName: 'Mohamed',
    role: 'Manager - Dry Cargo Chartering',
    phone: '971585984747',
    phoneDisplay: '+971 58 598 4747',
    whatsapp: '971585984747',
    email: 'jabir@hilfshipping.com',
    linkedin: 'https://www.linkedin.com/in/jabirnizam/',
    teams: 'Jabirmohamed98@gmail.com',
  },
  {
    slug: 'shamsudeen',
    name: 'Mohammed Shamsudeen',
    givenName: 'Mohammed',
    familyName: 'Shamsudeen',
    role: 'Senior Manager - Dry Cargo Chartering',
    phone: '971542008754',
    phoneDisplay: '+971 54 200 8754',
    whatsapp: '971542008754',
    email: 'shams@hilfshipping.com',
    // Still to come — '' keeps the button on the card, greyed out.
    linkedin: '',
    teams: '',
  },
  {
    slug: 'saleem',
    name: 'Mohamed Saleem',
    givenName: 'Mohamed',
    familyName: 'Saleem',
    role: 'Director - Finance / HR',
    phone: '971589842522',
    phoneDisplay: '+971 58 984 2522',
    whatsapp: '971589842522',
    email: 'saleem@hilfshipping.com',
    linkedin: 'https://www.linkedin.com/in/mohamedsaleem-taxconsultant/',
    teams: 'saleem@hilfshipping.com',
  },
  {
    slug: 'waseem',
    name: 'Waseem M.A',
    givenName: 'Waseem',
    familyName: 'M.A',
    role: 'Assistant Operations Executive',
    phone: '918778819008',
    phoneDisplay: '+91 87788 19008',
    whatsapp: '918778819008',
    email: 'waseem@hilfshipping.com',
    // LinkedIn still to come — '' keeps the button on the card, greyed out.
    linkedin: '',
    teams: 'waseem@hilfshipping.com',
  },
  {
    slug: 'athif',
    name: 'Ahmed Athif',
    givenName: 'Ahmed',
    familyName: 'Athif',
    role: 'Senior Operations Executive',
    phone: '919940414814',
    phoneDisplay: '+91 99404 14814',
    whatsapp: '919940414814',
    email: 'athif@hilfshipping.com',
    // LinkedIn still to come — '' keeps the button on the card, greyed out.
    linkedin: '',
    teams: 'athif@hilfshipping.com',
  },
  {
    slug: 'zubair',
    name: 'Zubair Ahamed',
    givenName: 'Zubair',
    familyName: 'Ahamed',
    role: 'Senior Operations Executive',
    phone: '918939355291',
    phoneDisplay: '+91 89393 55291',
    whatsapp: '918939355291',
    email: 'zubair@hilfshipping.com',
    // LinkedIn still to come — '' keeps the button on the card, greyed out.
    linkedin: '',
    teams: 'zubair@hilfshipping.com',
  },
  {
    slug: 'bilal',
    name: 'Muhammad Bilal',
    givenName: 'Muhammad',
    familyName: 'Bilal',
    role: 'Assistant Operations Executive',
    phone: '917200396622',
    phoneDisplay: '+91 72003 96622',
    whatsapp: '917200396622',
    email: 'bilal@hilfshipping.com',
    // LinkedIn still to come — '' keeps the button on the card, greyed out.
    linkedin: '',
    teams: 'bilal@hilfshipping.com',
  },
  {
    slug: 'adil',
    name: 'Adil Mairaj',
    givenName: 'Adil',
    familyName: 'Mairaj',
    role: 'Accountant',
    phone: '971503554408',
    phoneDisplay: '+971 50 355 4408',
    whatsapp: '971503554408',
    email: 'adil@hilfshipping.com',
    // LinkedIn still to come — '' keeps the button on the card, greyed out.
    linkedin: '',
    teams: 'adil@hilfshipping.com',
  },
  {
    slug: 'ebrahim',
    name: 'Ebrahim Khalil Rahaman',
    givenName: 'Ebrahim Khalil',
    familyName: 'Rahaman',
    role: 'Operations Executive',
    phone: '8801936674342',
    phoneDisplay: '+880 1936 674342',
    whatsapp: '8801936674342',
    email: 'ebrahim@hilfshipping.com',
    // LinkedIn still to come — '' keeps the button on the card, greyed out.
    linkedin: '',
    teams: 'ebrahim@hilfshipping.com',
  },
  {
    slug: 'kawsar',
    name: 'Kawsar Ahamed',
    givenName: 'Kawsar',
    familyName: 'Ahamed',
    role: 'Operations Executive',
    phone: '8801638538293',
    phoneDisplay: '+880 1638 538293',
    whatsapp: '8801638538293',
    // As supplied — "kawsir", not "kawsar".
    email: 'kawsir@hilfshipping.com',
    // LinkedIn still to come — '' keeps the button on the card, greyed out.
    linkedin: '',
    teams: 'kawsir@hilfshipping.com',
  },
  {
    slug: 'hasan',
    name: 'Jahidul Hasan',
    givenName: 'Jahidul',
    familyName: 'Hasan',
    role: 'Senior Operations Executive',
    phone: '8801779796829',
    phoneDisplay: '+880 1779 796829',
    whatsapp: '8801779796829',
    email: 'hasan@hilfshipping.com',
    // LinkedIn still to come — '' keeps the button on the card, greyed out.
    linkedin: '',
    teams: 'hasan@hilfshipping.com',
  },
  {
    slug: 'imran',
    name: 'MD Al Imran',
    givenName: 'MD Al',
    familyName: 'Imran',
    role: 'Accountant cum Operations Executive',
    // Supplied without a country code; +880 (Bangladesh) assumed.
    phone: '8801922558485',
    phoneDisplay: '+880 1922 558485',
    whatsapp: '8801922558485',
    email: 'imran@hilfshipping.com',
    // LinkedIn still to come — '' keeps the button on the card, greyed out.
    linkedin: '',
    teams: 'imran@hilfshipping.com',
  },
  {
    slug: 'jamil',
    name: 'Mahmud Jamil',
    givenName: 'Mahmud',
    familyName: 'Jamil',
    role: 'Senior Operations Executive',
    // Supplied without a country code; +880 (Bangladesh) assumed.
    phone: '8801580286668',
    phoneDisplay: '+880 1580 286668',
    whatsapp: '8801580286668',
    email: 'jamil@hilfshipping.com',
    // LinkedIn still to come — '' keeps the button on the card, greyed out.
    linkedin: '',
    teams: 'jamil@hilfshipping.com',
  },
  {
    slug: 'abdul',
    name: 'Abdul Hakeem',
    givenName: 'Abdul',
    familyName: 'Hakeem',
    role: 'Senior Accountant',
    phone: '971543887554',
    phoneDisplay: '+971 54 388 7554',
    whatsapp: '971543887554',
    email: 'abdul@hilfshipping.com',
    // LinkedIn still to come — '' keeps the button on the card, greyed out.
    linkedin: '',
    teams: 'abdul@hilfshipping.com',
  },
];

/**
 * The card the bare address shows. Asif's printed cards were made before
 * each employee had their own link, so their QR codes point at the bare
 * address — it must keep opening his card.
 */
const DEFAULT_SLUG = 'asif';

/** "+971 50 402 0908" from "971504020908". Other countries: "+91 98845 52834". */
const formatNumber = (digits) => {
  const d = String(digits).replace(/\D/g, '');
  if (d.startsWith('971') && d.length === 12) {
    return `+971 ${d.slice(3, 5)} ${d.slice(5, 8)} ${d.slice(8)}`;
  }
  if (d.startsWith('91') && d.length === 12) {
    return `+91 ${d.slice(2, 7)} ${d.slice(7)}`;
  }
  if (d.startsWith('880') && d.length === 13) {
    return `+880 ${d.slice(3, 7)} ${d.slice(7)}`;
  }
  return `+${d}`;
};

/** The line under a button whose link is not known yet. */
const PENDING = 'Coming soon';

/**
 * Contact routes — one button each, in the order they appear.
 * Call and Save contact are not in this list: they are the two actions a
 * scanned card is for, so they sit at the top of the card as a pair.
 * A route the employee has no value for is simply left off; one set to ''
 * stays, with no href, and the card draws it greyed out.
 */
function buildRoutes(e) {
  return [
    e.whatsapp && {
      id: 'whatsapp',
      label: 'WhatsApp',
      handle: formatNumber(e.whatsapp),
      href: `https://wa.me/${e.whatsapp}`,
      external: true,
    },
    e.email && {
      id: 'email',
      label: 'Email',
      handle: e.email,
      href: `mailto:${e.email}`,
    },
    e.teams != null && {
      id: 'teams',
      label: 'Microsoft Teams',
      handle: e.teams || PENDING,
      href: e.teams && `https://teams.microsoft.com/l/chat/0/0?users=${encodeURIComponent(e.teams)}`,
      external: true,
    },
    e.linkedin != null && {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: e.linkedin ? e.linkedinHandle || e.name : PENDING,
      href: e.linkedin,
      external: true,
    },
  ].filter(Boolean);
}

export const employees = STAFF.map((e) => ({
  ...e,
  tel: `+${e.phone}`,
  url: `${SITE_URL}/${e.slug}`,
  routes: buildRoutes(e),
}));

/** The employee a path belongs to. An empty path is the default card. */
export function findEmployee(slug) {
  const s = String(slug || DEFAULT_SLUG).toLowerCase();
  return employees.find((e) => e.slug === s);
}

/** Page title and link-preview text for one employee. */
export const pageMeta = (e) => ({
  title: `${e.name} — ${e.role}, HILF Shipping`,
  description: `${e.name}, ${e.role} at HILF Shipping, Dubai. Call, WhatsApp, email or save their contact details.`,
});
