export const site = {
  name: 'NextGenergy',
  url: 'https://nextgenergy.ai',
  tagline: 'Liquid-cooling commissioning and prefabricated systems for AI data centres',
  headline: 'Liquid-Cooling Commissioning and Prefabricated Systems for AI Data Centres',
  legalName: 'NextGenergy Technology Inc.',
  foundingDate: '2025',
  description:
    'NextGenergy commissions liquid-cooled AI data centres across North America and delivers prefabricated liquid cooling systems: skids, CDUs, ORv3 racks and cooling plant, with the evidence for every boundary.',
  email: 'sales@nextgenergy.ai',
  /** Business line. Answered 24/7 by an AI receptionist that takes inquiries and messages for the team; not an emergency line, no SMS. */
  phone: { display: '+1 (877) 373-7761', tel: 'tel:+18773737761', e164: '+18773737761' },
  linkedin: 'https://www.linkedin.com/company/nextgenergyai',
  substack: 'https://everywattcounts.substack.com',
  location: 'Toronto, Canada',
};

export const nav: { href: string; label: string; match?: string[] }[] = [
  { href: '/commissioning', label: 'Commissioning' },
  { href: '/platform', label: 'Products' },
  { href: '/services', label: 'Services' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/resources', label: 'Resources', match: ['/resources', '/approach', '/evidence', '/tools', '/insights'] },
  { href: '/company/about', label: 'Company', match: ['/company', '/company/news'] },
];

export const footerNav = [
  {
    title: 'What we do',
    links: [
      ['/commissioning', 'Commissioning and site acceptance'],
      ['/services/field', 'Field testing and operations'],
      ['/platform', 'Products: skids, racks, CDUs, cooling plant'],
      ['/solutions', 'Solutions by project type'],
      ['/resources', 'Resources: approach, evidence, tools, insights'],
    ],
  },
  {
    title: 'Evidence',
    links: [
      ['/evidence/commissioning', 'Commissioning criteria'],
      ['/evidence/turnover', 'The turnover package'],
      ['/evidence/samples', 'Sample records'],
      ['/evidence/leak-points', 'Ten leak points'],
      ['/evidence/standards', 'Standards we follow'],
      ['/evidence/canada-principles', "Canada's principles"],
    ],
  },
  {
    title: 'Tools',
    links: [
      ['https://sim.nextgenergy.ai', 'Liquid cooling simulator'],
      ['/tools/return-water', 'Return-water → heat buyers'],
      ['/tools/approach-temp', 'CDU approach & free cooling'],
      ['/tools/leak-checklist', 'Turnover self-check'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['/company/about', 'About'],
      ['/company/leadership', 'Leadership'],
      ['/company/track-record', 'Track record'],
      ['/company/news', 'News'],
      ['/company/partners', 'Partners'],
      ['/company/contact', 'Contact'],
      ['/company/privacy', 'Privacy'],
    ],
  },
];

/**
 * Upcoming trade-show presence. Rendered on the home page and the contact page only while the
 * build date is before `hideFrom`, so the banner disappears on the first build after the show.
 * dist/ is committed and Workers Builds only uploads it, so a Cloudflare-side redeploy is not enough:
 * after the show run `npm run build`, commit dist and push. Until then public/event-expiry.js hides
 * any element carrying data-hide-from in the visitor's browser.
 */
export const event = {
  name: 'GDCC Canada 2026',
  fullName: 'Global Data Centre & Cloud Expo Canada 2026',
  dates: '20–21 October 2026',
  venue: 'International Centre, Mississauga (Toronto)',
  booth: 'A20',
  topic: 'gdcc',
  hideFrom: new Date('2026-10-22T00:00:00-04:00'),
};
export const showEvent = () => Date.now() < event.hideFrom.getTime();
