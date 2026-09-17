// Shared site data and small derived helpers.

export type Currency = 'KES' | 'USD';

export interface Contact {
  id: string;
  label: string;
  number: string;
  display: string;
  region: string;
}

// Regional Contact Information (Kenya & Somalia offices).
export const CONTACTS: Contact[] = [
  { id: 'nairobi', label: 'Nairobi HQ', number: '254114347008', display: '+254 114 347 008', region: 'Kenya' },
  { id: 'garowe', label: 'Garowe Office', number: '252904370000', display: '+252 90 437 0000', region: 'Somalia' },
  { id: 'mogadishu', label: 'Mogadishu Office', number: '252907724972', display: '+252 90 772 4972', region: 'Somalia' },
];

// The Nairobi HQ (index 0) prices in KES; every other office prices in USD.
export function currencyForOffice(contactIndex: number): Currency {
  return contactIndex === 0 ? 'KES' : 'USD';
}

export interface NavLink {
  id: string;
  label: string;
}

// Primary navigation used by both the desktop and mobile menus.
export const NAV_LINKS: NavLink[] = [
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'process', label: 'Process' },
  { id: 'why-us', label: 'Why Us' },
  { id: 'contact', label: 'Contact' },
];
