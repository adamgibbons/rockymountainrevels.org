import type { PhotoName } from './photos';
import { season } from './site';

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
  // For its own page, which appears once the season is over. Add the video here when it is ready.
  description: 'Pipes, fiddles, Highland dancing, and a chorus of all ages.',
  videos: [],
  gallery: [
    '2026/full-cast',
    '2026/storyteller-and-cast',
    '2026/singers-hands-joined',
    '2026/sword-dance-star',
    '2026/pair-in-spotlight',
    '2026/young-players',
    '2026/tankard-and-laughter',
    '2026/stick-dancers',
    '2026/holding-hands-singing',
    '2026/bromley-dancers',
    '2026/brownies-dancers',
    '2026/balulalow-singers',
    '2026/morris-dancers-ii',
    '2026/dancers-pipes',
    '2026/highland-dancers',
    '2026/5O2A1584_DxO',
    '2026/5O2A1610_DxO',
    '2026/5O2A1616_DxO',
    '2026/5O2A1652_DxO',
    '2026/5O2A1666_DxO',
    '2026/5O2A1692_DxO',
    '2026/5O2A1770_DxO',
    '2026/5O2A1843_DxO',
    '2026/5O2A1851_DxO',
    '2026/5O2A1873_DxO',
    '2026/5O2A1894_DxO',
  ],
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
} satisfies PastShow & Record<string, unknown>;

/** A show with its own page, at /shows/<year>/. */
export interface PastShow {
  year: number;
  title: string;
  description: string;
  /** YouTube videos, in order, each with the caption shown below it. Empty if there is no video. */
  videos: { url: string; caption: string }[];
  /** Photos from src/data/photos.ts, in order. While it is empty, the page has no photo section. */
  gallery: PhotoName[];
}

export const show2025 = {
  // The show before the current one. Its video is the best answer to "What is a Revels?"
  year: 2025,
  title: 'The Extremely Wonderful New York Holiday Show',
  description: 'A 1940s-style radio show.',
  videos: [{ url: 'https://www.youtube.com/watch?v=SrmjhFh__Hk', caption: 'Full show' }],
  gallery: [
    '2025/5O2A8970_DxO',
    '2025/5O2A9212_DxO',
    '2025/5O2A9045_DxO',
    '2025/5O2A9072_DxO',
    '2025/5O2A9319_DxO',
    '2025/5O2A9349_DxO',
    '2025/5O2A9447_DxO',
    '2025/5O2A9863_DxO',
    '2025/polka',
    '2025/5O2A9214_DxO',
  ],
} satisfies PastShow;

/** Newest first. */
export const pastShows: PastShow[] = [
  show2025,
  {
    year: 2024,
    title: "The Ghosts of Hilbert's Hotel",
    description: "The ghosts of Hilbert's Hotel and their mortal caretakers gather in a historic Colorado mountain town to sing, dance, and celebrate the return of longer days, while trying to save the property from a new owner planning to tear it down.",
    videos: [
      { url: 'https://www.youtube.com/watch?v=0uK5VXAd11g', caption: 'Act 1' },
      { url: 'https://www.youtube.com/watch?v=1M6v1YYeW74', caption: 'Act 2' },
    ],
    gallery: [
      '2024/5O2A9186_DxO',
      '2024/5O2A0029_DxO',
      '2024/5O2A0141_DxO',
      '2024/5O2A0464_DxO',
      '2024/5O2A0864_DxO',
      '2024/5O2A0953_DxO',
      '2024/5O2A9154_DxO',
      '2024/5O2A9633_DxO',
      '2024/5O2A9204_DxO',
      '2024/5O2A9372_DxO',
    ],
  },
  {
    year: 2023,
    title: 'The Tower of London',
    description: 'Olde England, plus Scrooge, Sweeney Todd, King Charles III, and five Spice Girls.',
    videos: [{ url: 'https://www.youtube.com/watch?v=cojp6trJHOY', caption: 'Full show' }],
    gallery: [
      '2023/D77A4297_DxO',
      '2023/D77A3494_DxO',
      '2023/D77A3573_DxO',
      '2023/D77A3832_DxO',
      '2023/D77A3628_DxO',
      '2023/lord-of-the-dance',
      '2023/D77A3856_DxO',
      '2023/D77A4351_DxO',
      '2023/D77A3834_DxO',
    ],
  },
];

/** Every show with a page: the past ones, and the current one once its season is over. */
export const showPages: PastShow[] = season === 'after' ? [currentShow, ...pastShows] : pastShows;
