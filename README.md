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

## To deploy

The site is served from a private S3 bucket, `rockymountainrevels-org`, through CloudFront.

**First time only:** copy `.env.example` to `.env.local` (gitignored) and fill in an AWS profile or access key. Then run `npm run setup:aws`. It shows the AWS account and asks before creating the bucket and the CloudFront distribution. For everyday deploys, an IAM user with the policy in `scripts/aws-policy.json` is enough.

| Command | Does |
| --- | --- |
| `npm run deploy:images` | Uploads new or changed photos and backs up the originals. Never deletes. |
| `npm run deploy` | Checks, builds and publishes the site, removes pages that no longer exist, and clears the CloudFront cache. Never touches the photos. |
| `npm run images:download` | Fetches the original photos onto a new machine. Then run `npm run images`. |

Add `-- --dry-run` to list what would change without changing it. After adding photos, run `deploy:images` before `deploy`.
