---
description: Surgical Setup of a GitHub Repository into the LifeOS ecosystem.
---

1. **Verify Environment**: Check if `gh`, `node`, and `pnpm` are installed. If not, use Homebrew to install them.
2. **Repo Discovery**: List repositories using `gh repo list` and ask the user to confirm the target project.
3. **Surgical Connection**:
   - Initialize Git in the local folder.
   - Add the remote origin using the URL from `gh repo`.
   - Fetch all branches.
   - List branches and ask/identify the latest one (e.g., matching common patterns like `main`, `master`, or year-based branches).
   - Checkout the target branch.
4. **Dependency Installation**:
   - Identify the primary package manager from lockfiles (e.g., `pnpm-lock.yaml`, `package-lock.json`).
   - Run the install command (e.g., `pnpm install`).
5. **Tool Authentication**:
   - Check `package.json` for specific services like `convex` or `trigger.dev`.
   - Prompt the user to run `login` commands if the tools are found.
6. **LifeOS Integration**:
   - Ensure a `here.md` or similar file is present if the user wants an "entry point" file for mobile visibility.
   - Summarize the `TASKS.md` or `DONE.md` to establish current state.
