# Shared by setup-aws.sh and deploy.sh: names, settings from .env.local, and a check that AWS answers.
#
# Bucket layout:
#   site/            the site. CloudFront's origin path, so site/shows/index.html is served at /shows/
#   site/images/     the photos, uploaded separately
#   originals/       backup of the original photos. CloudFront can't read it.
BUCKET=rockymountainrevels-org
REGION=us-east-1
SITE="s3://$BUCKET/site"
ORIGINALS="s3://$BUCKET/originals"

if [[ -f .env.local ]]; then
  set -a; source .env.local; set +a
fi
[[ -n "${AWS_PROFILE:-}" ]] || unset AWS_PROFILE
if [[ -z "${AWS_PROFILE:-}" && -z "${AWS_ACCESS_KEY_ID:-}" ]]; then
  echo "No AWS credentials: copy .env.example to .env.local and fill it in." >&2
  exit 1
fi
export AWS_REGION=$REGION AWS_PAGER=""

read -r ACCOUNT CALLER < <(aws sts get-caller-identity --query '[Account,Arn]' --output text) || true
if [[ -z "${ACCOUNT:-}" ]]; then
  echo "AWS did not accept the credentials in .env.local." >&2
  exit 1
fi
