# Mission: Island Housekeeping & Alignment

## Context
We are migrating this project to the "Island Sovereignty" pattern. No junk files should be in the root. 99_Intelligence is the source of truth.

## Tasks
1. Identify all "Legacy Junk" in the root directory. This includes:
   - `ccswarm.json`
   - `final_attempt.log`
   - `app_logs.json`
   - Any other files that are not core to the React app or monorepo structure.
2. Create the folder `99_Intelligence/archive/legacy_ops` if it doesn't exist.
3. Move these files into that archive folder.
4. Verify that the root is now "Clean" (only contains essential files like `package.json`, `apps/`, `packages/`, etc.).

## Output
Confirm when done and list the files moved.
Save a `CLEANUP_REPORT.md` in `99_Intelligence/status/`.
