/**
 * The widths each photo is made in. Shared by scripts/images.mjs, which makes the files, and
 * Photo.astro, which links to them, so the two always agree.
 */
const WIDTHS = [480, 768, 1152, 1536, 2304];

export function photoWidths(original: number): number[] {
  const widths = WIDTHS.filter((width) => width <= original);
  const largest = widths.at(-1) ?? 0;
  // Add the original's own width when it is clearly larger than the last step.
  if (original < WIDTHS.at(-1)! && original > largest * 1.1) widths.push(original);
  return widths;
}

/** The file's path under images/photos/, which is also its S3 key and URL. */
export const photoFile = (name: string, width: number) => `${name}-${width}.webp`;
