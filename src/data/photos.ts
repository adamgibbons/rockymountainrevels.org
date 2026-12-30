/**
 * Every photo on the site, by its path in images/originals/ without the extension. The files are not
 * in git. To add one, put the original in images/originals/<year>/ and run `npm run images`, which
 * prints the entry to add here.
 *
 * To replace a photo, give the new one a new name: browsers keep the old file for a day.
 */
export const photos = {
  '2026/storyteller-and-cast': {
    width: 2400,
    height: 1054,
    alt: 'On stage under a starry backdrop, a storyteller in a kilt and green cap leans forward with a finger raised, while a cast of all ages in tartan stands in a long line behind him',
  },
  '2026/singers-hands-joined': {
    width: 2400,
    height: 1615,
    alt: 'A row of singers in tartan and white shirts, arms crossed and hands joined down the line, laughing and singing',
  },
  '2026/sword-dance-star': {
    width: 1500,
    height: 1662,
    alt: 'In deep blue light, a sword dancer lifts a star of interlocked swords above the other dancers, with lit trees behind',
  },
  '2026/pair-in-spotlight': {
    width: 1500,
    height: 1686,
    alt: 'In a pool of light, a man in a white wig and dark brocade coat holds out his open hands beside a woman in a green tartan shawl',
  },
  '2026/young-players': {
    width: 1200,
    height: 1521,
    alt: 'Two young players in blue tunics with white saltires: one wears a crown and gazes out, the other steadies a wooden sword',
  },
  '2026/tankard-and-laughter': {
    width: 1200,
    height: 1236,
    alt: 'A man in a kilt and black cap, tankard in hand, laughs with a woman in a mob cap and apron beside a lit tree',
  },
  '2026/stick-dancers': {
    width: 1060,
    height: 1800,
    alt: 'In green light, a line of dancers crowned with leaves, bells at their knees, cross sticks above their heads',
  },
} satisfies Record<string, { width: number; height: number; alt: string }>;

export type PhotoName = keyof typeof photos;
