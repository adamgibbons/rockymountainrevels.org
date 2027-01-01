export interface Performance {
  /** Local start time with its UTC offset, e.g. 2026-12-16T19:00-07:00. */
  start: string;
  place: string;
  tickets: string;
  availability: 'open' | 'few' | 'soldOut';
}

const dairy = (date: string) =>
  `https://thedairy.org/event/rocky-mountain-revels-presents-a-scottish-christmas-revels/${date}/`;

export const currentShow = {
  title: 'A Scottish Christmas Revels',
  year: 2026,
  cities: 'Denver and Boulder',
  dates: 'December 16–22, 2026',
  invitation: 'Pipes, fiddles, Highland dancing, and a chorus of all ages. You’ll be singing too.',
  performances: [
    {
      start: '2026-12-16T19:00-07:00',
      place: 'King Center, Denver',
      tickets: 'https://www.tickettailor.com/events/rockymountainrevels/2439750',
      availability: 'open',
    },
    { start: '2026-12-19T14:00-07:00', place: 'Dairy Arts Center, Boulder', tickets: dairy('2026-12-19'), availability: 'soldOut' },
    { start: '2026-12-20T14:00-07:00', place: 'Dairy Arts Center, Boulder', tickets: dairy('2026-12-20'), availability: 'soldOut' },
    { start: '2026-12-21T19:00-07:00', place: 'Dairy Arts Center, Boulder', tickets: dairy('2026-12-21'), availability: 'open' },
    { start: '2026-12-22T14:00-07:00', place: 'Dairy Arts Center, Boulder', tickets: dairy('2026-12-22'), availability: 'soldOut' },
  ] satisfies Performance[] as Performance[],
};

export const show2025 = {
  // The show before the current one. Its video is the best answer to "What is a Revels?"
  title: 'The Extremely Wonderful New York Holiday Show',
  year: 2025,
  about: 'A 1940s-style radio show.',
  video: 'https://www.youtube.com/watch?v=SrmjhFh__Hk',
};

export interface PastShow {
  year: number;
  title: string;
  about: string;
  /** Leave out if there is no video. */
  video?: string;
}

/** Newest first. */
export const pastShows: PastShow[] = [
  show2025,
  // TODO: placeholders. Fill these in, or delete them, before the site goes live.
  {
    year: 2024,
    title: "Ghosts of Hillbert's Hotel",
    about: "The ghosts of Hilbert's Hotel and their mortal caretakers gather in a historic Colorado mountain town to sing, dance, and celebrate the return of longer days, while trying to save the property from a new owner planning to tear it down.",
    video: 'https://www.youtube.com/watch?v=j2pCv1gL_3U',
  },
  {
    year: 2023,
    title: 'The Tower of London',
    about: 'Olde England, plus Scrooge, Sweeney Todd, King Charles III, and five Spice Girls.',
    video: 'https://www.youtube.com/watch?v=cojp6trJHOY',
  },
];
