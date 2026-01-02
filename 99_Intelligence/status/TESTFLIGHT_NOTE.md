# 🚀 Zen Template: Incubator TestFlight Note
> Version: 1.0 | Date: 2025-12-31 | Status: MVP Deployed

---

## ✅ Session Accomplishments

### Deployed Successfully
- **URL**: https://zentemplate.cabyz.com
- **Status**: `running:healthy` | Response: 87ms
- **Stack**: React Router 7 + Turborepo + Coolify/Nixpacks

### Key Fixes Applied
1. Monorepo build strategy (build from root with `--filter`)
2. pnpm lockfile handling (`--no-frozen-lockfile --prod=false`)
3. Stripped Convex/Clerk for static deployment test
4. Removed stale build artifacts from git

---

## 🏗️ INCUBATOR TASKS (< 15 min each)

### Priority 1: Coolify Organization (Architecture Team)

**Problem**: Currently all apps share one Coolify resource. Real startups use separate resources per app for independent scaling/deployment.

**Task**: Create Coolify Project Template
```
Time: 10 min
Owner: Architecture Team

1. In Coolify Admin → Create Project Structure:
   └── Project: "Zen Template"
       ├── Environment: "production"
       │   ├── Resource: "zen-marketing" (main domain)
       │   └── Resource: "zen-app" (app.subdomain)
       └── Environment: "staging"
           ├── Resource: "zen-marketing-staging"
           └── Resource: "zen-app-staging"

2. Document the pattern in /99_Intelligence/codex/infrastructure/COOLIFY_ORGANIZATION.md
```

### Priority 2: Marketing → Main Domain Flip

**Task**: Deploy Marketing Site to Root Domain
```
Time: 15 min
Owner: DevOps

1. Create apps/marketing/deploy.json:
{
    "name": "zen-marketing",
    "base_directory": ".",
    "build": {
        "command": "pnpm build --filter marketing",
        "start_command": "pnpm start --filter marketing",
        "output_dir": "apps/marketing/build"
    },
    "port": 3001
}

2. In Coolify:
   - Create new resource "zen-marketing"
   - Set domain: zentemplate.cabyz.com
   - Move current app to: app.zentemplate.cabyz.com
```

### Priority 3: Environment Variable Strategy

**Task**: Create .env Template System
```
Time: 5 min
Owner: DevOps

1. Create apps/app/.env.example (committed):
VITE_CONVEX_URL=your-convex-deployment-url
VITE_CLERK_PUBLISHABLE_KEY=your-clerk-key

2. Create apps/app/.env (gitignored, copied on deploy):
VITE_CONVEX_URL=https://actual-prod.convex.cloud
VITE_CLERK_PUBLISHABLE_KEY=pk_live_xxx

3. Document in 99_Intelligence/codex/ENVIRONMENT_VARIABLES.md
```

---

## 🧩 HEADLESS CMS RECOMMENDATION

### Top 3 Options for Your Stack

| CMS | Type | Best For | Integration |
|-----|------|----------|-------------|
| **Sanity** | Headless | Structured content, real-time | `@sanity/client` |
| **Keystatic** | Git-based | Markdown/JSON, zero hosting | `keystatic` npm |
| **Contentlayer** | Local | MDX, type-safe, zero latency | `contentlayer` |

### 🏆 RECOMMENDED: **Keystatic**

**Why Keystatic for Zen Template:**
1. **Zero hosting** - Data lives in your git repo as JSON/Markdown
2. **Type-safe** - Generates TypeScript types from your schema
3. **Local-first** - No API calls in production = blazing fast
4. **Git workflow** - Content changes = PRs (review, rollback, branch)
5. **Free forever** - No SaaS pricing tiers

**How it works:**
```
apps/marketing/
├── keystatic.config.ts    # Content schema definition
├── content/
│   ├── pages/
│   │   ├── home.json      # Homepage content
│   │   └── about.json     # About page content
│   └── blog/
│       ├── post-1.mdx     # Blog posts with frontmatter
│       └── post-2.mdx
└── app/routes/
    └── _index.tsx         # Reads from content/pages/home.json
```

**Integration task (30 min):**
```bash
cd apps/marketing
pnpm add keystatic @keystatic/core @keystatic/astro
```

### Alternative: Sanity (if you need real-time collaboration)
- Better for: Multiple editors, complex workflows
- Downside: SaaS cost ($99/mo for team features)
- Integration: `@sanity/client` + Sanity Studio

---

## 🔄 TEMPLATE REUSABILITY STRATEGY

### How Real Startups Handle This

**Pattern: "Golden Template" + "Instance Projects"**

```
TEMPLATE (zen-test) ──fork──→ PROJECT A (wlf)
                    ──fork──→ PROJECT B (clonar)
                    ──fork──→ PROJECT C (new-startup)
```

**Key Principle**: The template is NEVER the production project. It's the source of truth for patterns.

### Recommended Workflow

1. **zen-test stays as template** (test deployments only)
2. **Fork for each real project** (cabyz, wlf, etc)
3. **Pull updates from template** when patterns improve

### Template vs Instance

| Aspect | Template (zen-test) | Instance (cabyz) |
|--------|---------------------|------------------|
| Purpose | Test patterns | Production |
| Domain | zentemplate.cabyz.com | cabyz.com |
| Convex | Dummy/test project | Real project |
| Git | Main template repo | Forked repo |

### GitHub Template Feature

**Task**: Make zen-test a GitHub Template
```
Time: 2 min
Owner: Any

1. Go to github.com/cabyz/zen-test → Settings
2. Check "Template repository"
3. Now anyone can click "Use this template" to create new project
```

---

## 📋 RECOMMENDED NEXT SESSION

### Sequence for Full Stack Zen Template

1. **[ ] Add Keystatic CMS to marketing** (30 min)
   - Schema for: Hero, Features, Testimonials, FAQ
   - Content stored as JSON in git

2. **[ ] Deploy marketing to main domain** (15 min)
   - Create new Coolify resource
   - Move app to subdomain

3. **[ ] Re-enable Convex/Clerk in app** (20 min)
   - With proper env var handling
   - Conditional loading (graceful degradation)

4. **[ ] Create Cabyz landing from template** (45 min)
   - Fork zen-test → cabyz-site
   - Customize content via Keystatic
   - Deploy to cabyz.com

---

## 🎯 SUCCESS CRITERIA

### When This Template is "Production Ready"

- [ ] Marketing site loads < 100ms (static)
- [ ] App dashboard works with Convex/Clerk
- [ ] Content editable via Keystatic admin
- [ ] One-command deploy: `ship` alias
- [ ] GitHub Template enabled for forking
- [ ] Documentation complete in 99_Intelligence

---

## 📞 Questions for Shimeles

1. Do you have a Convex project set up for production? (or should we create one)
2. Do you have Clerk keys for production? (or using test keys)
3. Should Cabyz be the first "real" fork of this template?
