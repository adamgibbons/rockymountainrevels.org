/**
 * Which part of the Revels year the site is in. Change this and deploy when the season turns.
 *
 *   'show'   October to the last performance: the home page and header sell tickets.
 *   'after'  After the last performance: the home page says thank you, the header offers news by email.
 */
export const season: Season = 'after';

export type Season = 'show' | 'after';

export const site = {
  name: 'Rocky Mountain Revels',
  description:
    'Rocky Mountain Revels stages a holiday production in Denver and Boulder each December, with music, dance, storytelling, and songs the whole audience sings together.',
  email: 'info@rockymountainrevels.org',
  address: ['PO Box 3094', 'Boulder, CO 80307'],
  /** In the footer, and below the slideshow and galleries. */
  photoCredit: 'Photos courtesy of Alastair Norcross',
};

export const links = {
  mailingList: 'https://lp.constantcontactpages.com/sl/63Zi6zi/rockymountainrevelsnews',
  donate: 'https://donate.stripe.com/eVqbJ04c927j3dAcRc8AE00',
  nationalRevels: 'https://revels.org/about/',
};

/** The gold button in the header. `short` is its label on phones; without one, phones don't show it. */
export const headerButton: Record<Season, { label: string; short?: string; href: string }> = {
  show: { label: 'Buy tickets', short: 'Tickets', href: '/shows/#performances' },
  after: { label: 'Get news by email', href: links.mailingList },
};

/** The main menu, also in the footer. `about` appears in the phone menu. */
export const nav = [
  { label: 'Shows', href: '/shows/', about: 'Dates, tickets, past shows' },
  { label: 'Join Us', href: '/join/', about: 'Auditions and the Revels year' },
  { label: 'Our Story', href: '/our-story/', about: 'Who we are, how to reach us' },
  { label: 'Donate', href: '/donate/', about: 'Support us' },
  // Only while running `npm run dev`. The page isn't in the build either.
  ...(import.meta.env.DEV ? [{ label: 'Styleguide', href: '/styleguide/', about: 'Dev only' }] : []),
];
