Agent: devops
Model: deepseek/deepseek-chat

# Mission: Domain Flip & Coolify Config
We need to flip the domains for the Zen Template.
- **Main Site**: `zentemplate.cabyz.com` should point to `apps/marketing`.
- **App**: `app.zentemplate.cabyz.com` should point to `apps/web`.

**Actions:**
1. Analyze `.coolify.sh` and `deploy.json`.
2. Create a plan to update the Coolify resource configuration to reflect this domain mapping.
3. If possible, generate the `curl` command or `coolify-cli` command to apply this change.
