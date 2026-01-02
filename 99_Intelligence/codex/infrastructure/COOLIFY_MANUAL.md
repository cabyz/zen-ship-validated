# 🔧 Manual: Create New Coolify Resource for Monorepo App

## Quick Reference (5 minutes)

### Step 1: In Coolify Dashboard

1. Go to: `https://admin.cabyz.com`
2. Navigate to: **Projects → Cabyz → public**
3. Click: **+ New** → **Application** → **Public Repository (GitHub)**

### Step 2: Configure the Resource

| Field | Value for Marketing | Value for App |
|-------|---------------------|---------------|
| **Name** | `zen-marketing` | `zen-app` |
| **Repository** | `https://github.com/cabyz/zen-test` | Same |
| **Branch** | `master` | `master` |
| **Build Pack** | Nixpacks | Nixpacks |
| **Base Directory** | `.` | `.` |
| **Build Command** | `pnpm build --filter marketing` | `pnpm build --filter app` |
| **Start Command** | `pnpm start --filter marketing` | `pnpm start --filter app` |
| **Port** | `3001` | `3000` |

### Step 3: Set Domain

1. Go to: **Settings → Domains**
2. Add: `https://zentemplate.cabyz.com` (for marketing) or `https://app.zentemplate.cabyz.com` (for app)
3. SSL will auto-generate via Let's Encrypt

### Step 4: Add Environment Variables

Go to: **Environment Variables** → Add each:

```
NODE_ENV=production
NIXPACKS_NODE_VERSION=20
NIXPACKS_PNPM_INSTALL_ARGS=--no-frozen-lockfile
```

For **app** only, also add:
```
VITE_CONVEX_URL=https://your-convex.cloud
VITE_CLERK_PUBLISHABLE_KEY=pk_xxx
```

### Step 5: Deploy

Click **Deploy** button or use:
```bash
curl -X POST -H "Authorization: Bearer $COOLIFY_API_TOKEN" \
  https://admin.cabyz.com/api/v1/applications/YOUR_UUID/deploy
```

---

## Cloudflare DNS Setup (if using new domain)

1. In Cloudflare → DNS:
   ```
   Type: A
   Name: app.zentemplate (or whatever)
   Content: 143.198.136.235  (your VPS IP)
   Proxy: ON (orange cloud)
   ```

2. In Cloudflare → SSL/TLS:
   - Mode: **Full (strict)**

3. Wait 2-5 min for propagation

---

## Current Resources

| UUID | Name | Domain |
|------|------|--------|
| `sskgg4o4wsswwwkswo0g4kc8` | zen-test | zentemplate.cabyz.com |
| (create) | zen-marketing | zentemplate.cabyz.com |
| (create) | zen-app | app.zentemplate.cabyz.com |
