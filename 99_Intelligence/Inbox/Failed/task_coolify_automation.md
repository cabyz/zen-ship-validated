Agent: devops
Priority: high
Model: claude

# Mission: Coolify Multi-App Turborepo Automation

## Context
We have a working Turborepo template (`zen-test`) with multiple apps:
- `apps/app` - Dashboard (deployed to zentemplate.cabyz.com)
- `apps/marketing` - Landing page (ready to deploy)
- `apps/mobile` - Expo native app (separate flow)

The current `coolify-manager.sh` (in `/root/lifeos/99_System/Incubator/scripts/`) can create single resources but lacks multi-app orchestration.

## Objectives
1. **Research**: Check Coolify API for creating multiple apps from one repo schema.
2. **Design**: Create a `monorepo-deploy.json` schema supporting multiple apps (e.g. `apps: { marketing: {...}, app: {...} }`).
3. **Implement**: Add `deploy_monorepo` function to `coolify-manager.sh`.
4. **Alias**: Create `ship-all` alias in `.coolify.sh`.

## Constraints
- Domain selection must be interactive/manual (Human in the Loop).
- Must support separate `base_directory` and `build_command` per app.
- Do not break existing single-app deployment.

## References
- Current Script: `/root/lifeos/99_System/Incubator/scripts/coolify-manager.sh`
- API Docs: `https://coolify.io/docs/api` (or inspect network on admin.cabyz.com)
