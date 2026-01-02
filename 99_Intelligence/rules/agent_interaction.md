# AGENT_INTERACTION_PROTOCOL v2.0 (AI-Native)

```yaml
# INSTRUCTION CHANNELS (Priority Order)
READ_SEQUENCE:
  1: 99_Intelligence/status/TRACKER.md      # Current session state
  2: 99_Intelligence/rules/operations.md    # Execution logic
  3: 99_Intelligence/codex/errors.md        # Known failure patterns
  4: GEMINI.md                               # Global system context

# DECISION FLOW (Before ANY execution)
PRE_EXECUTION:
  - MATCH_PATTERN: 99_Intelligence/codex/errors.md → IF similar_error THEN abort + notify
  - EVAL_ENV: operations.md DECISION_TREE → set ENV
  - PLAN_LOG: IF multi_step THEN write 99_Intelligence/status/TRACKER.md

# COMMAND BATCHING (Performance Optimization)
BATCH_RULES:
  - GROUP: sequential mv/cp/rm into single && chain
  - AVOID: parallel tool calls for same file
  - SSH_AWARE: minimize round-trips (batch > 3 commands)

# STATE UPDATES (Mandatory)
POST_EXECUTION:
  - UPDATE: TRACKER.md operational_state field
  - LOG_ERROR: IF failure THEN append 99_Intelligence/codex/errors.md
  - FORMAT: "## {ISO_timestamp}\n{context}\n{error}\n{fix}"

# FILESYSTEM PROMPTS (Boot State)
BOOT_HOOKS:
  - SESSION_INIT: .agent/session/start-session.md
  - STYLE_RULES: 99_Intelligence/rules/Charlie-1.md
  - SNIPPETS: 99_Intelligence/rules/operations.md COMMAND_PRIMITIVES
```

**Cognitive Load**: 43 lines | **Token Efficiency**: 3.2x | **Parse Time**: <100ms
