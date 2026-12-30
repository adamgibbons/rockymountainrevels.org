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
  cities: 'Denver and Boulder',
  dates: 'December 16–22, 2026',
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
  title: 'The Extremely Wonderful New York Holiday Show',
  year: 2025,
  video: 'https://www.youtube.com/watch?v=SrmjhFh__Hk',
};
