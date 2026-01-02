# 📥 Hive Inbox Instructions (v1.0)

Welcome to the **Local Intelligence Inbox**. You are currently inside a project "Island".

## 🚀 How to use this Infinity Loop
If you are an AI Agent and you encounter a task that is too large, requires specialized models, or needs background execution:

1. **Create a Request**: Drop a `.md` file in this folder (`99_Intelligence/Inbox/`).
2. **Context**: You don't need to provide absolute paths. The Hive Engine executes your file with its working directory set to the project root.
3. **Execution**: The **Hive Daemon v3.6 (Island Scanner)** will pick it up within 5 seconds.
4. **Lifecycle**:
   - `Processing/`: Your task is being worked on.
   - `Results/`: Check here for the output.
   - `Archive/`: Past successful missions.
   - `Failed/`: Issues to debug.

## 🛠️ Available Capabilities
The Hive Engine uses **Qwen-2.5-Coder-32B** (Stable) by default. It has access to:
- Full filesystem access (relative to root).
- Shell execution (via Python `subprocess`).
- Python data processing (pandas, numpy, etc.).

## 🎭 Example Task
```markdown
# Mission: Audit Dependencies
Check package.json and tell me if any dependencies are outdated or insecure.
Save the report to 99_Intelligence/AUDIT.md
```

**Stay Relentless. 10x your output.**
