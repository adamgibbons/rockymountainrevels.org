/**
 * The border patterns, drawn 72 units tall. PatternBand.astro scales and repeats them.
 * The artwork comes from the design's "Pattern band" part. Use one pattern to a page.
 */
export interface Pattern {
  /** Width of one repeat. */
  width: number;
  /** Color behind the artwork. */
  ground: string;
  /** SVG markup of one repeat. */
  art: string;
}

export const patterns = {
  /** The jester’s diamonds. The site footer uses this one. */
  motley: {
    width: 324,
    ground: 'var(--ink)',
    art: `<path d="M27 0 L54 36 L27 72 L0 36Z" fill="var(--gold)" /><path d="M81 0 L108 36 L81 72 L54 36Z" fill="var(--green)" /><path d="M135 0 L162 36 L135 72 L108 36Z" fill="var(--white)" /><path d="M189 0 L216 36 L189 72 L162 36Z" fill="var(--madder)" /><path d="M243 0 L270 36 L243 72 L216 36Z" fill="var(--gold)" /><path d="M297 0 L324 36 L297 72 L270 36Z" fill="var(--lapis)" />`,
  },
  /** Motley with no gaps. The loudest: for a season opener. */
  harlequin: {
    width: 288,
    ground: 'var(--ink)',
    art: `<path d="M0 -36 L24 0 L0 36 L-24 0Z" fill="var(--gold)" stroke="var(--ink)" stroke-width="3" /><path d="M0 36 L24 72 L0 108 L-24 72Z" fill="var(--gold)" stroke="var(--ink)" stroke-width="3" /><path d="M48 -36 L72 0 L48 36 L24 0Z" fill="var(--white)" stroke="var(--ink)" stroke-width="3" /><path d="M48 36 L72 72 L48 108 L24 72Z" fill="var(--white)" stroke="var(--ink)" stroke-width="3" /><path d="M96 -36 L120 0 L96 36 L72 0Z" fill="var(--gold)" stroke="var(--ink)" stroke-width="3" /><path d="M96 36 L120 72 L96 108 L72 72Z" fill="var(--gold)" stroke="var(--ink)" stroke-width="3" /><path d="M144 -36 L168 0 L144 36 L120 0Z" fill="var(--white)" stroke="var(--ink)" stroke-width="3" /><path d="M144 36 L168 72 L144 108 L120 72Z" fill="var(--white)" stroke="var(--ink)" stroke-width="3" /><path d="M192 -36 L216 0 L192 36 L168 0Z" fill="var(--gold)" stroke="var(--ink)" stroke-width="3" /><path d="M192 36 L216 72 L192 108 L168 72Z" fill="var(--gold)" stroke="var(--ink)" stroke-width="3" /><path d="M240 -36 L264 0 L240 36 L216 0Z" fill="var(--white)" stroke="var(--ink)" stroke-width="3" /><path d="M240 36 L264 72 L240 108 L216 72Z" fill="var(--white)" stroke="var(--ink)" stroke-width="3" /><path d="M288 -36 L312 0 L288 36 L264 0Z" fill="var(--gold)" stroke="var(--ink)" stroke-width="3" /><path d="M288 36 L312 72 L288 108 L264 72Z" fill="var(--gold)" stroke="var(--ink)" stroke-width="3" /><path d="M24 0 L48 36 L24 72 L0 36Z" fill="var(--green)" stroke="var(--ink)" stroke-width="3" /><path d="M72 0 L96 36 L72 72 L48 36Z" fill="var(--madder)" stroke="var(--ink)" stroke-width="3" /><path d="M120 0 L144 36 L120 72 L96 36Z" fill="var(--lapis)" stroke="var(--ink)" stroke-width="3" /><path d="M168 0 L192 36 L168 72 L144 36Z" fill="var(--green)" stroke="var(--ink)" stroke-width="3" /><path d="M216 0 L240 36 L216 72 L192 36Z" fill="var(--madder)" stroke="var(--ink)" stroke-width="3" /><path d="M264 0 L288 36 L264 72 L240 36Z" fill="var(--lapis)" stroke="var(--ink)" stroke-width="3" /><path d="M0 1.5 H288 M0 70.5 H288" stroke="var(--ink)" stroke-width="3" />`,
  },
  /** Tournament flags. Hangs from the top of a section; the ground shows through. */
  pennants: {
    width: 240,
    ground: 'transparent',
    art: `<path d="M0 4 H60 V32 L30 56 L0 32Z" fill="var(--madder)" stroke="var(--ink)" stroke-width="3" /><circle cx="30" cy="61" r="7" fill="var(--gold)" stroke="var(--ink)" stroke-width="3" /><path d="M60 4 H120 V32 L90 56 L60 32Z" fill="var(--gold)" stroke="var(--ink)" stroke-width="3" /><circle cx="90" cy="61" r="7" fill="var(--gold)" stroke="var(--ink)" stroke-width="3" /><path d="M120 4 H180 V32 L150 56 L120 32Z" fill="var(--lapis)" stroke="var(--ink)" stroke-width="3" /><circle cx="150" cy="61" r="7" fill="var(--gold)" stroke="var(--ink)" stroke-width="3" /><path d="M180 4 H240 V32 L210 56 L180 32Z" fill="var(--white)" stroke="var(--ink)" stroke-width="3" /><circle cx="210" cy="61" r="7" fill="var(--gold)" stroke="var(--ink)" stroke-width="3" /><path d="M0 3 H240" stroke="var(--ink)" stroke-width="6" />`,
  },
  /** The bells of the logo’s cap, on a cord. Good for show season. */
  bells: {
    width: 144,
    ground: 'var(--green)',
    art: `<path d="M0 10 Q36 34 72 10 Q108 34 144 10" fill="none" stroke="var(--gold)" stroke-width="4" /><circle cx="0" cy="10" r="5" fill="var(--madder)" /><circle cx="72" cy="10" r="5" fill="var(--madder)" /><circle cx="144" cy="10" r="5" fill="var(--madder)" /><g transform="translate(15.8 22) scale(0.42)" fill="var(--gold)"><path d="M42 4 H54 V18 H42Z" /><circle cx="48" cy="52" r="38" /><path d="M10 50 H86" stroke="var(--green)" stroke-width="5" /><circle cx="48" cy="67" r="6" fill="var(--green)" /><path d="M48 67 V92" stroke="var(--green)" stroke-width="6" /></g><g transform="translate(87.8 22) scale(0.42)" fill="var(--white)"><path d="M42 4 H54 V18 H42Z" /><circle cx="48" cy="52" r="38" /><path d="M10 50 H86" stroke="var(--green)" stroke-width="5" /><circle cx="48" cy="67" r="6" fill="var(--green)" /><path d="M48 67 V92" stroke="var(--green)" stroke-width="6" /></g>`,
  },
  /** A manuscript border. The quiet one, for long stories. */
  holly: {
    width: 144,
    ground: 'var(--white)',
    art: `<path d="M-72 36 C-48 68 -24 68 0 36 S48 4 72 36 S120 68 144 36 S192 4 216 36" fill="none" stroke="var(--green)" stroke-width="4" /><g transform="translate(16 26) scale(.42)"><g fill="var(--green)"><path d="M46 58 Q41 44 30 49 Q30 37 17 38 Q21 27 5 16 Q23 18 28 9 Q35 21 46 16 Q44 29 57 34 Q48 44 46 58Z" /><path d="M50 58 Q55 44 66 49 Q66 37 79 38 Q75 27 91 16 Q73 18 68 9 Q61 21 54 16 Q52 25 57 34 Q49 44 50 58Z" /></g><g fill="var(--madder)"><circle cx="48" cy="68" r="10" /><circle cx="35" cy="82" r="10" /><circle cx="61" cy="82" r="10" /></g></g><g transform="translate(128 46) rotate(180) scale(.42)"><g fill="var(--green)"><path d="M46 58 Q41 44 30 49 Q30 37 17 38 Q21 27 5 16 Q23 18 28 9 Q35 21 46 16 Q44 29 57 34 Q48 44 46 58Z" /><path d="M50 58 Q55 44 66 49 Q66 37 79 38 Q75 27 91 16 Q73 18 68 9 Q61 21 54 16 Q52 25 57 34 Q49 44 50 58Z" /></g><g fill="var(--madder)"><circle cx="48" cy="68" r="10" /><circle cx="35" cy="82" r="10" /><circle cx="61" cy="82" r="10" /></g></g><path d="M0 1.5 H144 M0 70.5 H144" stroke="var(--ink)" stroke-width="3" />`,
  },
  /** Stars and moon. Good for evening events. */
  stars: {
    width: 288,
    ground: 'var(--lapis)',
    art: `<g transform="translate(21 9) scale(0.56)" fill="var(--gold)"><path d="M48.0 2.0 L53.7 34.1 L80.5 15.5 L61.9 42.3 L94.0 48.0 L61.9 53.7 L80.5 80.5 L53.7 61.9 L48.0 94.0 L42.3 61.9 L15.5 80.5 L34.1 53.7 L2.0 48.0 L34.1 42.3 L15.5 15.5 L42.3 34.1Z" /></g><g transform="translate(119 11) scale(0.52)" fill="var(--white)"><path d="M60 6 A43 43 0 1 0 90 62 A35 35 0 1 1 60 6Z" /></g><g transform="translate(213 9) scale(0.56)" fill="var(--gold)"><path d="M48.0 2.0 L53.7 34.1 L80.5 15.5 L61.9 42.3 L94.0 48.0 L61.9 53.7 L80.5 80.5 L53.7 61.9 L48.0 94.0 L42.3 61.9 L15.5 80.5 L34.1 53.7 L2.0 48.0 L34.1 42.3 L15.5 15.5 L42.3 34.1Z" /></g><g transform="translate(87 11) scale(.19)" fill="var(--white)"><path d="M48.0 2.0 L57.9 38.1 L94.0 48.0 L57.9 57.9 L48.0 94.0 L38.1 57.9 L2.0 48.0 L38.1 38.1Z" /></g><g transform="translate(87 45) scale(.19)" fill="var(--white)"><path d="M48.0 2.0 L57.9 38.1 L94.0 48.0 L57.9 57.9 L48.0 94.0 L38.1 57.9 L2.0 48.0 L38.1 38.1Z" /></g><g transform="translate(183 11) scale(.19)" fill="var(--white)"><path d="M48.0 2.0 L57.9 38.1 L94.0 48.0 L57.9 57.9 L48.0 94.0 L38.1 57.9 L2.0 48.0 L38.1 38.1Z" /></g><g transform="translate(183 45) scale(.19)" fill="var(--white)"><path d="M48.0 2.0 L57.9 38.1 L94.0 48.0 L57.9 57.9 L48.0 94.0 L38.1 57.9 L2.0 48.0 L38.1 38.1Z" /></g><g transform="translate(-9 27) scale(.19)" fill="var(--white)"><path d="M48.0 2.0 L57.9 38.1 L94.0 48.0 L57.9 57.9 L48.0 94.0 L38.1 57.9 L2.0 48.0 L38.1 38.1Z" /></g><g transform="translate(279 27) scale(.19)" fill="var(--white)"><path d="M48.0 2.0 L57.9 38.1 L94.0 48.0 L57.9 57.9 L48.0 94.0 L38.1 57.9 L2.0 48.0 L38.1 38.1Z" /></g>`,
  },
  /** Two strands woven over and under. */
  braid: {
    width: 96,
    ground: 'var(--green)',
    art: `<path d="M-1 52 H0 C24 52 24 20 48 20 H49" fill="none" stroke="var(--ink)" stroke-width="18" /><path d="M-1 52 H0 C24 52 24 20 48 20 H49" fill="none" stroke="var(--white)" stroke-width="12" /><path d="M-1 20 H0 C24 20 24 52 48 52 C72 52 72 20 96 20 H97" fill="none" stroke="var(--ink)" stroke-width="18" /><path d="M-1 20 H0 C24 20 24 52 48 52 C72 52 72 20 96 20 H97" fill="none" stroke="var(--gold)" stroke-width="12" /><path d="M47 20 H48 C72 20 72 52 96 52 H97" fill="none" stroke="var(--ink)" stroke-width="18" /><path d="M47 20 H48 C72 20 72 52 96 52 H97" fill="none" stroke="var(--white)" stroke-width="12" /><path d="M0 28 L6 36 L0 44 L-6 36Z" fill="var(--madder)" /><path d="M48 28 L54 36 L48 44 L42 36Z" fill="var(--madder)" /><path d="M96 28 L102 36 L96 44 L90 36Z" fill="var(--madder)" />`,
  },
  /** Crossed sticks from the Morris dance. */
  sticks: {
    width: 96,
    ground: 'var(--madder)',
    art: `<path d="M12 60 L60 12" stroke="var(--ink)" stroke-width="13" stroke-linecap="round" /><path d="M12 60 L60 12" stroke="var(--gold)" stroke-width="7" stroke-linecap="round" /><path d="M60 60 L12 12" stroke="var(--ink)" stroke-width="13" stroke-linecap="round" /><path d="M60 60 L12 12" stroke="var(--white)" stroke-width="7" stroke-linecap="round" /><circle cx="84" cy="36" r="10" fill="var(--gold)" stroke="var(--ink)" stroke-width="3" /><path d="M75 35 H93 M84 38 V46" stroke="var(--ink)" stroke-width="3" />`,
  },
  /** Everyone hand in hand. Made for Join in and auditions. */
  dancers: {
    width: 192,
    ground: 'var(--ink)',
    art: `<path d="M0 40 Q16 46 32 28 Q48 46 64 40" fill="none" stroke="var(--gold)" stroke-width="6" /><circle cx="32" cy="15" r="7" fill="var(--gold)" /><path d="M27 24 H37 L38 38 L50 66 H14 L26 38Z" fill="var(--gold)" /><path d="M64 40 Q80 46 96 28 Q112 46 128 40" fill="none" stroke="var(--white)" stroke-width="6" /><circle cx="96" cy="16" r="7" fill="var(--white)" /><path d="M86 11 Q96 3 106 11Z" fill="var(--white)" /><path d="M89 25 H103 L102 38 L108 53 H84 L90 38Z" fill="var(--white)" /><path d="M91 52 V66 M101 52 V66" stroke="var(--white)" stroke-width="5" /><path d="M128 40 Q144 46 160 39 Q176 46 192 40" fill="none" stroke="var(--gold)" stroke-width="6" /><circle cx="160" cy="27" r="6.5" fill="var(--gold)" /><path d="M155 35 H165 L172 60 H148Z" fill="var(--gold)" /><path d="M156 58 V66 M164 58 V66" stroke="var(--gold)" stroke-width="4" />`,
  },
} satisfies Record<string, Pattern>;

export type PatternName = keyof typeof patterns;
