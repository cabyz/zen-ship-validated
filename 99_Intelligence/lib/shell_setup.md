# Shell Acceleration Setup Guide

## 🚀 Activation (Do this once)

### 1. Install Dependencies (Mac)
```bash
brew install ripgrep fzf jq
```

### 2. Connect Runtime
Add this line to your `~/.zshrc`:
```bash
source /Users/castillo/Library/CloudStorage/CloudMounter-LifeOS/20_Areas/Coding/active/Clonar/.ai_ops.sh
```
Then run `source ~/.zshrc`.

---

## 🔮 Vibe Coding Features

### Remote Intelligence (`ask-gemini`)
Direct line to the VPS AI brain.
```bash
ask-gemini "Generate a SQL query for the recent users"
```

### CPU Offloading
Save your laptop battery. Run heavy tasks on the VPS.
- `vm-build` -> Runs `npm install && npm run build` on server.
- `vm-lint` -> Runs linter on server.
- `vm-hud` -> Instant health check (Docker & Disk usage).

### AI Commit Assistant
Auto-generates commit messages using the remote Gemini CLI.
```bash
ai-commit
```

## ⚡ Speed Tools (Existing)
- `gs`: Instant git status.
- `vm-grep "pattern"`: 50x faster search.
- `rm-verify`: Deletion with ghost-file protection.
