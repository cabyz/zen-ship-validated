#!/bin/bash
# 🛸 Zen Template - Renaming Utility
# Usage: ./bin/zen-rename.sh "ProjectName" "marketing-domain.com" "app-domain.com"

PROJECT_NAME=$1
MARKETING_DOMAIN=$2
APP_DOMAIN=$3

if [ -z "$PROJECT_NAME" ]; then
  echo "Usage: $0 <ProjectName> <marketing-domain.com> <app-domain.com>"
  exit 1
fi

echo "🚀 Renaming Zen Template to $PROJECT_NAME..."

# Replace in package.json
sed -i "s/zen-monorepo/$PROJECT_NAME-monorepo/g" package.json

# Replace in compose labels (if desired, though we have variables now)
# But we can also set the default values in the compose file via sed if we want it hardcoded in the spokes
# Actually, the variables are better. Let's just create a .env for the project.

cat <<EOF > .env
SERVICE_NAME=$PROJECT_NAME
MARKETING_DOMAIN=$MARKETING_DOMAIN
APP_DOMAIN=$APP_DOMAIN
EOF

echo "✅ Created .env with project settings."
echo "👉 Next steps:"
echo "1. Update apps/marketing/package.json names"
echo "2. Update apps/app/package.json names"
echo "3. Run 'pnpm install'"
