# 🐝 The Hive (ccswarm) Operating Protocol (SOP)

> **"You and me working 20x faster."**
> This manual defines how the **AI Assistant** (Antigravity) and the **User** interact with the **Hive Swarm** to achieve massive leverage.

## 🧠 Core Concept: "Fire and Forget"
The User (or Antigravity) never waits for a task to complete. We define the **Intent**, dispatch it to the **Inbox**, and immediately move to the next strategic thought.

---

## 🏗️ The 20 Strategic Use-Cases

### ⚡ Group 1: The "Phalanx" (Parallel Execution)
*Why serial? Launch everything at once.*
1.  **Full-Stack Blitz**: Dispatch `Artisan` (Frontend) and `Drone` (Backend) on the same feature simultaneously.
    *   *Prompt:* `swarm "Build User Profile Page (React + Node)" --agent frontend` AND `swarm "Build User Profile API" --agent backend`
2.  **Microservice De-coupling**: Identify 3 modules. Dispatch 3 `Drones` to extract them in parallel.
3.  **The "Linter Storm"**: Split 500 lint errors into 5 chunks. Dispatch 5 `Judges`.
4.  **Migration Swarm**: Dispatch 5 agents to migrate Unit, Integration, and E2E tests simultaneously.
5.  **Localization Wave**: Dispatch 5 agents, one per locale file (en, es, fr, jp, de).

### 🧠 Group 2: The "Architect-Builder" Relay (Waterfall)
*I think, they do.*
6.  **Spec-First Implementation**: `Scribe` writes `SPEC.md`. `Drone` implements it.
7.  **TDD Loop**: `Judge` writes failing tests. `Drone` makes them pass.
8.  **Design-to-Code**: `Scribe` parses design text. `Artisan` builds Tailwind components.
9.  **Schema-First Grid**: `Drone` designs DB Schema. `Artisan` generates Types.

### 🛡️ Group 3: The "Shield" (Continuous Defense)
*Background processes that protect us.*
10. **Security Shadow**: Continuous OWASP scanning by `Judge`.
11. **Dependency Sentinel**: Auto-update checks and PRs by `Judge`.
12. **Performance Profiler**: `Drone` runs load tests on dev branches.
13. **Documentation Sync**: `Scribe` auto-updates `README.md` on file changes.

### 🔭 Group 4: The "Scouts" (Exploration)
*Lateral thinking before commitment.*
14. **The A/B Spike**: "Build POC X" and "Build POC Y" simultaneously.
15. **Bug Flake Hunting**: Three agents trap a flaky test with different logging strategies.
16. **Market Recon**: `Scribe` researches API structures of competitors.

### 🧹 Group 5: The "Janitors" (Refactoring)
*Keeping the house clean.*
17. **Evolutionary CSS**: `Artisan` converts legacy CSS to Tailwind in background.
18. **Type Hardening**: `Drone` hunts `any` types and fixes them.
19. **Dead Code Reaper**: `Judge` removes unused exports.
20. **Repo Standardization**: `Scribe` enforces `CONTRIBUTING.md` standards globally.

---

## 🚀 How to Execute (The Interface)

### 1. The Human Way (Island Inbox)
Drop a markdown file into `<ProjectRoot>/99_Intelligence/Inbox/`.

**Format:**
```markdown
Agent: devops (or coder, architect, design)

# The Mission
Please build the new login modal...
```

### 2. The AI Way (CLI Command)
Antigravity (You) use the `swarm` tool to dispatch instantly without leaving the chat flow.

```bash
swarm "Refactor the authentication middleware" --repo /path/to/project --agent backend
```

### 3. The 99_Intelligence Center
Keep this SOP at `/root/lifeos/99_System/LifeOS Setup/99_Intelligence/HIVE_SOP.md`.
Read it at the start of every session to remind yourself of the **Leverage** available to you.

# 🐝 Hive & Intelligence Quickstart Prompts

> **Objective**: Get new engineers (and agents) acquainted with the Hive's power and the 99_Intelligence structure immediately.

## 🎯 Level 1: "The Handshake" (Orientation)
**Goal**: Verify the agent can read the global SOP and understand its role.

```markdown
Target: /root/lifeos/99_System/LifeOS Setup/99_Intelligence
Model: claude

TASK: Hive Orientation & SOP Verification

1. Read `/root/lifeos/99_System/LifeOS Setup/99_Intelligence/HIVE_SOP.md`.
2. Summarize the "Fire and Forget" philosophy in 1 sentence.
3. List the 3 "Anti-Patterns" we must avoid.
4. Verify you can read the "Project Registry" in `status/INFRASTRUCTURE.md`.

Output: A brief "Ready for Duty" report confirming you understand the protocol.
```

---

## 🔍 Level 2: "The Zen Audit" (Integration)
**Goal**: Connect a Project to the Global Standards.

```markdown
Target: /root/lifeos/20_Areas/Coding/active/Cabyz.com
Model: qwen

TASK: Project Alignment Audit

1. Read the global standards: `/root/lifeos/99_System/LifeOS Setup/99_Intelligence/ROUTER.md` (or relevant standard).
2. Analyze the target project's `package.json` and structure.
3. Compare against the "Zen Template" standards (Turborepo, Vite/Next.js, Tailwind).
4. Create a "Gap Analysis":
   - [ ] Is it a Monorepo?
   - [ ] Does it have `99_Intelligence` folder?
   - [ ] Is Coolify config present?

Output: A checklist of missing "Zen" features.
```

---

## 🚀 Level 3: "Active Builder" (Specific Projects)

### 1. Cabyz (Website) - "The Polish"
*Already a Monorepo, needs refinement.*

```markdown
Target: /root/lifeos/20_Areas/Coding/active/Cabyz.com
Model: code

TASK: Cabyz Zen Alignment

1. Read `99_Intelligence/status/project_state.md` (create if missing).
2. Check `turbo.json`: Ensure it matches our latest "Zen" caching rules.
3. Verify `apps/web` exists and uses Next.js/Vite.
4. **Action**: Create a `deploy.json` file for Coolify based on the "Node" preset.
5. Update `99_Intelligence/CHANGELOG.md` with your analysis.

Goal: Make Cabyz ready for one-click Coolify deployment.
```

### 2. WLF (Project) - "The Migration"
*Flat structure needing Monorepo conversion.*

```markdown
Target: /root/lifeos/20_Areas/Coding/active/wlf.com.mx
Model: code

TASK: WLF Monorepo Migration

1. **Context**: This project is "Flat". We need "Zen Monorepo".
2. **Ref**: See `/root/lifeos/20_Areas/Coding/active/Cabyz.com/turbo.json` as reference.
3. **Action**:
   - Create `turbo.json`.
   - Move root app files to `apps/web`.
   - Create empty `packages/ui` folder.
   - Generate `pnpm-workspace.yaml`.
4. **Intelligence**: Create `/root/lifeos/20_Areas/Coding/active/wlf.com.mx/99_Intelligence/MIGRATION_LOG.md`.

Goal: Align WLF with the Hive's architectural standard.
```

### 3. Clonar (App) - "The Wrap"
*Vite app needing Monorepo wrapper.*

```markdown
Target: /root/lifeos/20_Areas/Coding/active/Clonar
Model: code

TASK: Clonar Vite-Zen Wrapper

1. **Context**: Clonar is our "Vite" reference.
2. **Action**:
   - Initialize Turbo Monorepo structure in root.
   - Move existing Vite app to `apps/app`.
   - Ensure `vite.config.ts` paths logic remains valid.
3. **Intelligence**: copy `/root/lifeos/99_System/LifeOS Setup/99_Intelligence/templates/README.md` (if exists) or create a standard README linking to our Global Intelligence.

Goal: Keep Vite speed, add Turbo scale.
```

---

## 🧠 Level 4: "The Researcher" (CMS Integration)
**Goal**: Use Hive Research to make architectural decisions.

```markdown
Target: research
Model: sonar

TASK: CMS Decision Matrix for Zen Stack

1. **Context**: We need a CMS for our Next.js/Vite monorepos.
2. **Input**: Read `/root/lifeos/99_System/Incubator/Results/result_1767163297-9_research_cms.md` (Previous Research).
3. **Action**:
   - Select the BEST option (Payload vs Strapi vs Sanity) for "Self-Hosted on Coolify".
   - Create a simplified "Integration Guide" for Cabyz.
   - Write this guide to `/root/lifeos/99_System/LifeOS Setup/99_Intelligence/blueprints/CMS_SETUP.md`.

Goal: Turn research into a reusable Standard Operating Procedure (SOP).
```

---

## 💡 Why These Prompts Work
1. **Context-First**: They force the agent to read `99_Intelligence` before acting.
2. **Artifact-Driven**: They require the agent to *write back* to the Intelligence system (Logs, Changelogs, SOPs).
3. **Standard-Aligned**: They explicitly reference the "Zen" standard and reference projects (Cabyz).
