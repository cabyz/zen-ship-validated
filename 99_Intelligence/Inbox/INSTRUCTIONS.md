# 📥 Hive Inbox Instructions (v1.1)

You are in a **Project Island**. Use the Hive Engine to 10x your execution.

## 🚀 How to Request Support
Create a `.md` file in `99_Intelligence/Inbox/`. 

### Metadata (Optional)
Add a header to choose your specialist:
```markdown
Agent: devops        # Coolify/Linux expert (GPT-4o-mini)
Agent: coder         # Programming expert (Qwen 2.5 Coder)
Agent: architect     # Planning expert (Claude 3.5 Sonnet)
Agent: default       # Generalist (GPT-4o-mini)
```

## 🛠️ The Mission Format
```markdown
Agent: devops

# Mission: Update Coolify Deploy
We need to change the start command in deploy.json to 'pnpm run start'.
Verify the file exists before editing.
```

## 🔄 The Lifecycle
1. **Drop** the file in `Inbox/`.
2. **Scanner** (v3.11) context-switches to the root and executes.
3. **Results** appear in `Inbox/Results/`.
4. **Original** is moved to `Inbox/Archive/`.

**Stay Relentless. Reliability > Speed.**
