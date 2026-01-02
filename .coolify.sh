#!/bin/bash
# 🛸 Zen Test - Coolify Operations Wrapper

# 1. Project Identity (Source of Truth)
export COOLIFY_PROJECT_UUID="l84wkg48wggs8c8g0skso088"  # Cabyz
export COOLIFY_ENV_UUID="cs848c8sgwok4kc4g4c0w04w"      # public
export COOLIFY_APP_UUID="sskgg4o4wsswwwkswo0g4kc8"           # Manual GitHub-Linked App

# 2. Config Discovery
DEPLOY_FILE="${1:-deploy.json}"

# 3. Aliases (The "Vibe" Interface)
alias ship="coolify deploy $DEPLOY_FILE"
# Surgical Automation (Integrated with Global Manager)
COOLIFY_MANAGER="/root/lifeos/99_System/Incubator/scripts/coolify-manager.sh"
alias coolify="$COOLIFY_MANAGER"
alias ship-app="$COOLIFY_MANAGER deploy deploy.json"
alias ship-marketing="$COOLIFY_MANAGER deploy apps/marketing/deploy.json"
alias ship-all="ship-app && ship-marketing"

alias status="$COOLIFY_MANAGER status"
alias list="$COOLIFY_MANAGER list"

echo "🛸 Coolify Ops Loaded for: Zen Test"
echo "   - Project: Cabyz (internal)"
echo "   - Usage: ship | status | logs"

# Direct SSH Access
alias coolify-connect="/root/lifeos/99_System/Incubator/scripts/coolify-manager.sh connect"
