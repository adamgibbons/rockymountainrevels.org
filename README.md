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

## To add or change a past show

Past shows are in `pastShows` in `src/data/shows.ts`, newest first. Each has a year, title, description, YouTube videos with captions (such as “Full show” or “Act 1”) and a gallery, and gets its own page at `/shows/<year>/`.

The current show gets its page too, once `season` in `src/data/site.ts` is `'after'`. Its description, videos and gallery are in `currentShow`. When the next show replaces it there, move it to the top of `pastShows`.

For the gallery, add the photos as above, then list their names in order: `gallery: ['2025/radio-singers', '2025/finale']`. The photo section appears once there is at least one.

## To deploy

The site is served from a private S3 bucket, `rockymountainrevels-org`, through CloudFront.

**First time only:** copy `.env.example` to `.env.local` (gitignored) and fill in an AWS profile or access key. Then run `npm run setup:aws`. It shows the AWS account and asks before creating the bucket and the CloudFront distribution. For everyday deploys, an IAM user with the policy in `scripts/aws-policy.json` is enough.

| Command | Does |
| --- | --- |
| `npm run deploy:images` | Uploads new or changed photos and backs up the originals. Never deletes. |
| `npm run deploy` | Checks, builds and publishes the site, removes pages that no longer exist, and clears the CloudFront cache. Never touches the photos. |
| `npm run images:download` | Fetches the original photos onto a new machine. Then run `npm run images`. |

Add `-- --dry-run` to list what would change without changing it. After adding photos, run `deploy:images` before `deploy`.

### The preview address

https://next.rockymountainrevels.org/ shows the same site as https://d2cx5pfd6y0xs.cloudfront.net/. It was set up by hand, not by `setup:aws`:

- DNS, at Register4Less: a CNAME from `next` to `d2cx5pfd6y0xs.cloudfront.net`, and the `_4725c5ac….next` CNAME that proves the domain to AWS. Keep both: AWS renews the certificate through the second.
- An AWS certificate (ACM, us-east-1) and the name `next.rockymountainrevels.org`, on the CloudFront distribution.
- A CloudFront response headers policy, `rockymountainrevels-preview-noindex`, that keeps the site out of search results. **Remove it from the distribution when rockymountainrevels.org moves here,** or the real site will drop out of search.
