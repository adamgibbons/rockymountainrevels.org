#!/usr/bin/env bash
# Deploy the Rocky Mountain Revels site to S3 (served through CloudFront).
#
#   npm run deploy              build the site and publish it
#   npm run deploy:images       upload new or changed photos, and back up the originals
#   npm run images:download     fetch the original photos, on a new machine
#   add -- --dry-run to any of them to list what would change without changing it
#
# Only a site deploy deletes, and it never touches images/. Settings come from .env.local.
set -euo pipefail
cd "$(dirname "$0")/.."

mode=site
dryrun=()
for arg in "$@"; do
  case "$arg" in
    --images) mode=images ;;
    --download) mode=download ;;
    --dry-run) dryrun=(--dryrun) ;;
    -h|--help) sed -n '2,9p' "$0"; exit 0 ;;
    *) echo "Unknown option: $arg" >&2; exit 2 ;;
  esac
done

source scripts/aws-env.sh

sync() {
  if [[ ${#dryrun[@]} -gt 0 ]]; then
    aws s3 sync "$@" --dryrun
  else
    aws s3 sync "$@" --only-show-errors --no-progress
  fi
}

invalidate() {
  if [[ ${#dryrun[@]} -gt 0 ]]; then
    echo "(dry run) would clear the CloudFront cache for $1"
  elif [[ -z "${CLOUDFRONT_DISTRIBUTION_ID:-}" ]]; then
    echo "CLOUDFRONT_DISTRIBUTION_ID is not set: skipped clearing the CloudFront cache."
  else
    id=$(aws cloudfront create-invalidation --distribution-id "$CLOUDFRONT_DISTRIBUTION_ID" \
      --paths "$1" --query Invalidation.Id --output text)
    echo "Clearing the CloudFront cache for $1 (invalidation $id)."
  fi
}

if [[ $mode == download ]]; then
  echo "Downloading the original photos …"
  sync "$ORIGINALS" images/originals
  echo "Done. Next: npm run images"
  exit 0
fi

# A missing photo is a broken image on the site, not a build error, so check first.
node scripts/images.mjs --check

if [[ $mode == images ]]; then
  echo "Uploading new or changed photos …"
  # No --delete: removing a local file never removes it from the bucket.
  sync images/photos "$SITE/images/photos" --exclude '*' --include '*.webp' \
    --content-type image/webp --cache-control 'public, max-age=86400'
  echo "Backing up the originals …"
  sync images/originals "$ORIGINALS" --exclude '*.DS_Store'
  invalidate "/images/*"
  echo "Done."
  exit 0
fi

echo "Checking and building …"
export ASTRO_TELEMETRY_DISABLED=1
npx astro check --minimumSeverity error >/dev/null || { echo "The type-check failed: run npm run check." >&2; exit 1; }
npx astro build >/dev/null

# Guard the --delete below against an empty or wrong build.
if [[ ! -f dist/index.html || ! -f dist/404.html || -e dist/images || -e dist/preview || -e dist/styleguide ]]; then
  echo "dist/ is missing pages, or contains photos or dev-only pages; not deploying." >&2
  exit 1
fi

echo "Uploading to $SITE/ …"
# 1. Hashed files first, so new pages never refer to files that aren't there yet.
sync dist/_astro "$SITE/_astro" --cache-control 'public, max-age=31536000, immutable'
# 2. Pages and everything else; delete what the build no longer makes. Never the photos.
sync dist "$SITE" --delete --exclude 'images/*' --exclude '_astro/*' \
  --cache-control 'public, max-age=0, must-revalidate'
# 3. Now that no page refers to them, delete old hashed files.
sync dist/_astro "$SITE/_astro" --delete --cache-control 'public, max-age=31536000, immutable'

invalidate "/*"
echo "Done."
