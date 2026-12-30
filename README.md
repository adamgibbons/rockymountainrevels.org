# rockymountainrevels.org
# rockymountainrevels.org

## To add a photo

Photos aren't in git. They live in the gitignored `images/` folder, which uses the same paths as S3.

1. Put the original in `images/originals/<year>/`, with a short descriptive name such as `young-players.jpg`.
2. Run `npm run images`. It prints an entry for the new photo.
3. Paste the entry into `src/data/photos.ts` and write the alt text.
4. Run `npm run images` again to make the web sizes in `images/photos/<year>/`.
5. Place it on a page:

   ```astro
   <Photo name="2026/young-players" sizes="(width < 860px) 90vw, 400px" />
   ```

   `sizes` is how wide the photo appears on the page, so browsers can pick the right file.

To replace a photo, give the new one a new name, or browsers may keep showing the old one for a while.

`npm run images:check` fails if a photo the site uses is missing. Photos show in `npm run dev` but not in `npm run preview`, because they aren't part of the build.
