# Clonar.ai Ontology & Naming Convention

## Core Philosophy
We speak the user's language, not the system's language. 
- **Developer:** "Agent Node", "DAG", "Edge", "Execution".
- **User:** "Asset", "Content", "Connection", "Generating".

## Terminology Mapping

| System Term (Code) | User Term (UI) | Description |
| ------------------ | -------------- | ----------- |
| `Agent` / `AgentNode` | **Asset** / **Tool** | The thing being created (e.g., "Blog Post") or the specialized tool creating it (e.g., "Thumbnail Designer"). |
| `Workflow` | **Campaign** / **Recipe** | A collection of assets being generated together. |
| `Edge` / `Connection` | **Context** / **Flow** | "This Blog Post uses context from that Video." |
| `Execution` | **Generation** | The act of creating the content. |
| `Project` | **Workspace** | The container for all their work. |

## UI String Replacements

- **Bad:** "Add Agent"
- **Good:** "Add Asset" or "Create Content"

- **Bad:** "Connect Node"
- **Good:** "Use Context"

- **Bad:** "Workflow Settings"
- **Good:** "Campaign Settings"

## Specific Asset Names
Instead of generic "Text Agent" or "Image Agent", use specific outcomes:
- `title` -> **YouTube Title**
- `thumbnail` -> **Thumbnail**
- `script` -> **Video Script**
- `tweets` -> **Twitter Thread**
- `blog` -> **SEO Blog Post**
- `linkedin` -> **LinkedIn Post**

## The "DAG" in Disguise
We treat the DAG as a "Context Flow". 
- Users don't "wire nodes".
- Users "remix" content.
- Users "repurpose" videos.
- "Remix this into a Tweet" = Create a new node -> Add edge from source -> Auto-layout.


## Filesystem Taxonomy (Meta-layer)
We use the **99_Intelligence** pattern to isolate the project's meta-data from the core implementation.

- **00-80:** Reserved for implementation (src, app, convex, etc.).
- **90-98:** Temporary, ephemeral, or scratchpad areas.
- **99_Intelligence:** The persistent "Digital Twin" of the project.
  - `status/`: "What is happening now?" (TASKS, DONE, TRACKER).
  - `rules/`: "How do we work?" (SOPs, Workflows, Style guides).
  - `codex/`: "What have we learned?" (Strategy, Errors, Patterns).
  - `reports/`: "What are the results?" (Test logs, analysis, audits).
