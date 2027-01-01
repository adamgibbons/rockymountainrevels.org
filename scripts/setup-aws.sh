#!/usr/bin/env bash
# One-time AWS setup for the Rocky Mountain Revels site. Safe to re-run: each step checks what
# already exists. It shows the AWS account and asks before changing anything.
#
#   1. A private bucket, with old versions kept for 30 days
#   2. CloudFront Function: / → /index.html, /x/ → /x/index.html
#   3. Origin Access Control (CloudFront signs its requests to S3)
#   4. CloudFront distribution, serving the bucket's site/ folder and 404.html for missing pages
#   5. Bucket policy letting only that distribution read site/
#
# It does not touch rockymountainrevels.org or its DNS. The site gets a cloudfront.net address.
set -euo pipefail
cd "$(dirname "$0")/.."
source scripts/aws-env.sh

NAME=rockymountainrevels-org         # function and OAC name
COMMENT="Rocky Mountain Revels"      # identifies the distribution
# Managed cache policy "CachingOptimized": honors the origin's Cache-Control.
CACHE_POLICY_ID=658327ea-f89d-4fab-a63d-7e88639e58f6

echo "AWS account $ACCOUNT, as $CALLER"
echo "This creates the bucket $BUCKET and a CloudFront distribution there."
read -r -p "Continue? [y/N] " answer
[[ "$answer" == [yY]* ]] || { echo "Nothing changed."; exit 1; }

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

echo "1. Bucket"
if aws s3api head-bucket --bucket "$BUCKET" --expected-bucket-owner "$ACCOUNT" >/dev/null 2>&1; then
  echo "   already exists"
else
  aws s3api create-bucket --bucket "$BUCKET" >/dev/null
  echo "   created $BUCKET"
fi
aws s3api put-public-access-block --bucket "$BUCKET" --public-access-block-configuration \
  BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true
aws s3api put-bucket-versioning --bucket "$BUCKET" --versioning-configuration Status=Enabled
if ! aws s3api get-bucket-lifecycle-configuration --bucket "$BUCKET" >/dev/null 2>&1; then
  cat > "$tmp/lifecycle.json" <<'JSON'
{
  "Rules": [
    {
      "ID": "expire-old-versions",
      "Status": "Enabled",
      "Filter": {},
      "NoncurrentVersionExpiration": { "NoncurrentDays": 30 },
      "Expiration": { "ExpiredObjectDeleteMarker": true },
      "AbortIncompleteMultipartUpload": { "DaysAfterInitiation": 7 }
    }
  ]
}
JSON
  aws s3api put-bucket-lifecycle-configuration --bucket "$BUCKET" \
    --lifecycle-configuration "file://$tmp/lifecycle.json" >/dev/null
fi

echo "2. CloudFront Function"
cat > "$tmp/function.js" <<'JS'
// Viewer request: serve Astro's directory-style pages from S3.
function handler(event) {
  var request = event.request;
  var uri = request.uri;
  if (uri.endsWith('/')) {
    request.uri = uri + 'index.html';
  } else if (uri.lastIndexOf('.') < uri.lastIndexOf('/')) {
    request.uri = uri + '/index.html';
  }
  return request;
}
JS
config="Comment=Directory index rewrite for $NAME,Runtime=cloudfront-js-2.0"
if etag=$(aws cloudfront describe-function --name "$NAME" --query ETag --output text 2>/dev/null); then
  etag=$(aws cloudfront update-function --name "$NAME" --if-match "$etag" \
    --function-config "$config" --function-code "fileb://$tmp/function.js" --query ETag --output text)
else
  etag=$(aws cloudfront create-function --name "$NAME" \
    --function-config "$config" --function-code "fileb://$tmp/function.js" --query ETag --output text)
fi
aws cloudfront publish-function --name "$NAME" --if-match "$etag" >/dev/null
function_arn=$(aws cloudfront describe-function --name "$NAME" --stage LIVE \
  --query FunctionSummary.FunctionMetadata.FunctionARN --output text)

echo "3. Origin Access Control"
oac_id=$(aws cloudfront list-origin-access-controls \
  --query "OriginAccessControlList.Items[?Name=='$NAME'].Id | [0]" --output text)
if [[ -z "$oac_id" || "$oac_id" == None ]]; then
  oac_id=$(aws cloudfront create-origin-access-control --origin-access-control-config \
    "Name=$NAME,Description=$COMMENT,SigningProtocol=sigv4,SigningBehavior=always,OriginAccessControlOriginType=s3" \
    --query OriginAccessControl.Id --output text)
fi

echo "4. CloudFront distribution"
dist_id=$(aws cloudfront list-distributions \
  --query "DistributionList.Items[?Comment=='$COMMENT'].Id | [0]" --output text)
if [[ -z "$dist_id" || "$dist_id" == None ]]; then
  cat > "$tmp/distribution.json" <<JSON
{
  "CallerReference": "$NAME-$(date +%s)",
  "Comment": "$COMMENT",
  "Enabled": true,
  "PriceClass": "PriceClass_100",
  "HttpVersion": "http2and3",
  "IsIPV6Enabled": true,
  "Origins": {
    "Quantity": 1,
    "Items": [
      {
        "Id": "s3-$BUCKET",
        "DomainName": "$BUCKET.s3.$REGION.amazonaws.com",
        "OriginPath": "/site",
        "S3OriginConfig": { "OriginAccessIdentity": "" },
        "OriginAccessControlId": "$oac_id"
      }
    ]
  },
  "DefaultCacheBehavior": {
    "TargetOriginId": "s3-$BUCKET",
    "ViewerProtocolPolicy": "redirect-to-https",
    "AllowedMethods": { "Quantity": 2, "Items": ["GET", "HEAD"],
      "CachedMethods": { "Quantity": 2, "Items": ["GET", "HEAD"] } },
    "Compress": true,
    "CachePolicyId": "$CACHE_POLICY_ID",
    "FunctionAssociations": {
      "Quantity": 1,
      "Items": [{ "EventType": "viewer-request", "FunctionARN": "$function_arn" }]
    }
  },
  "CustomErrorResponses": {
    "Quantity": 1,
    "Items": [{ "ErrorCode": 404, "ResponsePagePath": "/404.html", "ResponseCode": "404", "ErrorCachingMinTTL": 60 }]
  }
}
JSON
  dist_id=$(aws cloudfront create-distribution --distribution-config "file://$tmp/distribution.json" \
    --query Distribution.Id --output text)
  echo "   created $dist_id"
else
  echo "   already exists: $dist_id (left unchanged)"
fi
read -r dist_arn dist_domain < <(aws cloudfront get-distribution --id "$dist_id" \
  --query 'Distribution.[ARN,DomainName]' --output text)

echo "5. Bucket policy"
# ListBucket makes S3 answer 404 for a missing page. Without it the answer is 403.
cat > "$tmp/policy.json" <<JSON
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "CloudFrontReadSite",
      "Effect": "Allow",
      "Principal": { "Service": "cloudfront.amazonaws.com" },
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::$BUCKET/site/*",
      "Condition": { "StringEquals": { "AWS:SourceArn": "$dist_arn" } }
    },
    {
      "Sid": "CloudFrontList",
      "Effect": "Allow",
      "Principal": { "Service": "cloudfront.amazonaws.com" },
      "Action": "s3:ListBucket",
      "Resource": "arn:aws:s3:::$BUCKET",
      "Condition": { "StringEquals": { "AWS:SourceArn": "$dist_arn" } }
    }
  ]
}
JSON
aws s3api put-bucket-policy --bucket "$BUCKET" --policy "file://$tmp/policy.json"

if ! grep -qE '^CLOUDFRONT_DISTRIBUTION_ID=.+' .env.local 2>/dev/null; then
  touch .env.local
  sed -i '' '/^CLOUDFRONT_DISTRIBUTION_ID=/d' .env.local
  printf '\nCLOUDFRONT_DISTRIBUTION_ID=%s\n' "$dist_id" >> .env.local
  echo "Saved CLOUDFRONT_DISTRIBUTION_ID to .env.local"
fi

echo
echo "Done. Next: npm run deploy:images, then npm run deploy."
echo "The address, ready in a few minutes: https://$dist_domain/"
