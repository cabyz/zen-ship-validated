# Zen Template: Turborepo Architecture Analysis

## 🏗️ Current Monorepo Structure

```
zen-test/
├── apps/
│   ├── app/          → Main dashboard (React Router 7) ✅ DEPLOYED (Unified)
│   ├── marketing/    → Landing pages (React Router 7) ✅ DEPLOYED (Unified)
│   └── mobile/       → Expo React Native app          🔲 NOT DEPLOYED
├── packages/
│   ├── core/         → Shared business logic
│   ├── design-tokens/→ Theme/colors/spacing
│   ├── jobs/         → Background jobs
│   └── ui/           → Shared UI components
├── deploy.json       → Coolify deployment config
├── turbo.json        → Turborepo task config
└── pnpm-workspace.yaml
```

## 🚀 Deployment Strategy (Verified)

### **Pattern C: Unified Monolith**
**Status**: ✅ ACTIVE & VERIFIED
The system runs as a single Coolify resource ("zen-monolith") handling all web traffic. This setup is confirmed working perfectly.

### **Domain Strategy**
- **Unified Entrypoint**: The monolith handles routing for both the marketing site and the app dashboard.
- **Routing**: Internal routing handled via React Router 7 within the monorepo context.

---

## ⚙️ Coolify Configuration

**Resource**: `zen-test` (Unified)
- **Build Pack**: Nixpacks
- **Base Directory**: `.` (Root)
- **Build Command**: `pnpm build` (Root-level turbo build)
- **Start Command**: `pnpm start --filter app` (or unified start script)

---

## 📋 Next Steps

### Architecture (Silicon Valley Style)
1. [ ] Add feature flags for gradual rollout
2. [ ] Set up staging environment
3. [ ] Enable Coolify health checks

### Infrastructure
1. [ ] Set up GitHub Actions for PR previews
2. [ ] Add uptime monitoring (UptimeRobot/BetterStack)
