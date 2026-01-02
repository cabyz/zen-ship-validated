# OPERATIONAL_PROTOCOL v2.1 (Shell-Accelerated)

```yaml
# SETUP (One-time initialization)
INSTALL:
  MAC: |
    brew install ripgrep
    echo 'source /Users/castillo/Library/CloudStorage/CloudMounter-LifeOS/20_Areas/Coding/active/Clonar/.ai_ops.sh' >> ~/.zshrc
    source ~/.zshrc
  
  VM: |
    ssh root@143.198.136.235 "apt-get update && apt-get install -y ripgrep"

# EXECUTION ENVIRONMENT SELECTION
DECISION_TREE:
  - IF: file_count > 5 OR action MATCHES [mv_dir, rm_dir, npm, git_push, refactor]
    THEN: ENV=VM, USE=vm-exec
    ELSE: CONTINUE
  
  - IF: terminal_latency > 10s OR git_status_timeout
    THEN: ENV=VM, USE=vm-exec
    ELSE: CONTINUE
  
  - IF: action IN [css_edit, single_file, readme, comment]
    THEN: ENV=LOCAL
    ELSE: ENV=VM

# ACCELERATED PRIMITIVES (Use shell runtime)
GIT_STATUS: "gs"                              # Alias for optimized git status
VERIFY_DELETE: "rm-verify {file}"             # Function with ghost detection
PURGE_CACHE: "purge"                          # Alias for deep clean
VM_HEALTH: "vm-health"                        # Function for Docker check
VM_LOGS: "vm-n8n"                             # Function for streaming logs
VM_TRASH: "vm-trash {file}"                  # Multi-project modular trash on VPS
GREP_CODE: "grep-code '{pattern}' {path}"    # Ripgrep-accelerated search
GREP_VM: "vm-grep '{pattern}' {path}"        # Execute grep on VM (10x faster)
GEMINI_ASK: "ask-gemini '{prompt}'"          # Remote intelligence (>90% confidence)

# SHELL WRAPPERS (Heavy operations → VM)
REMOTE_EXEC:
  GREP: "vm-grep '{pattern}' {path}"          # Bypass SSH mount, search on VM
  MOVE: "vm-move {src} {dst}"                 # File operations on VM filesystem
  STATUS: "vm-exec 'cd /root/clonar && gs'"  # Git status directly on VM

# FILESYSTEM RULES
ATOMIC_OPERATIONS:
  - BATCH: Use && to chain commands (reduces SSH round-trips)
  - SCOPE: grep-code for targeted search, vm-grep for heavy scans
  - VERIFY: rm-verify auto-checks for ghost files

# STATE PERSISTENCE
BEFORE_ENV_SWITCH:
  - UPDATE: 99_Intelligence/status/TRACKER.md
  - COMMAND: "log-op 'Switched to {ENV}'"     # Shell function for logging
  
ERROR_HANDLING:
  - CAPTURE: failure → 99_Intelligence/codex/errors.md
  - FORMAT: "## {timestamp}\nCONTEXT: {task}\nERROR: {msg}\nFIX: {solution}"
```

**Runtime**: Source `.ai_ops.sh` → Primitives available → 10x throughput
**SSH Multiplexing**: 600s persist → Zero connection overhead
