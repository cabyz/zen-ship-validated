# Canvas V2 Migration Analysis & Strategy
**Status:** DRAFT (90% Confidence)
**Date:** 2025-12-07
**Author:** Clonar.ai Product Architect

## 1. The Core Conflict
**Current State (V1/V1.5):** 
- A hybrid "Edit-Run" environment. 
- You build the graph AND run it in the same view.
- "Execution" is hidden inside individual node states (`isExecuting` in `AgentNode.tsx`).
- No global "Run" concept, only local "Generate" clicks.

**Target State (V2 - "The Engine"):**
- **Distinct Modes:** "Builder" (Architect) vs "Runner" (Creator).
- **Runner Mode:**
    - Looks like a Canvas (Spatial) OR a Feed (Linear).
    - User clicks "Run Campaign" -> The graph executes topologically.
    - Nodes light up (n8n/ComfyUI style) as they process.
    - Focus is on the **Output** (The Asset), not the **Process** (The Node).

## 2. Competitive Benchmarking

| Feature | Clonar.ai (Current) | Jasper (Target UX) | n8n (Target Engine) |
| :--- | :--- | :--- | :--- |
| **Ontology** | Agents, Nodes, Edges | Assets, Campaigns, Context | Workflows, Executions, Data |
| **Primary View** | Infinite Canvas | Dashboard / Table / Kanban | Canvas (Builder) + Execution Log |
| **Execution** | Per-node "Generate" button | "Remix" / Bulk Actions | Global "Execute Workflow" |
| **Data Flow** | Implicit (Context gathering) | Hidden (Magic context) | Explicit (Wires show JSON flow) |
| **Editability** | Full graph editing always | Form-based inputs | Full graph editing |

## 3. The "Run Mode" Specification (The 90% Certainty Plan)

We will **NOT** abandon the Canvas. We will "skin" it.

### A. The "Runner" Skin
When a user opens a Campaign (Workflow) in "Run Mode":
1.  **Read-Only Graph:** Nodes are locked in place (no dragging/wiring).
2.  **Simplified Node UI:**
    *   **Hide:** Handles, complex config knobs, "System Prompt" inputs.
    *   **Show:** Huge Preview (Image/Text), Status Badge, "Remix" buttons.
3.  **Global "Execute" Button:**
    *   Instead of clicking 5 "Generate" buttons, one "Run Campaign" button triggers the topological sort execution.
    *   **Visuals:**
        *   Inactive nodes: Dimmed (Opacity 0.5).
        *   Active node: Pulsing Blue Glow + Progress Bar.
        *   Completed node: Green Border + "View Result" button.

### B. The "Remix" Interaction
How does a "Consumer" user add a new node without "wiring"?
*   **Action:** User clicks "Remix into Tweet" on a Blog Post card.
*   **System:** 
    1.  Spawns `TweetNode` at `(BlogNode.x, BlogNode.y + 300)`.
    2.  Creates Edge: `BlogNode -> TweetNode`.
    3.  Auto-pans the camera to the new node.
    4.  Selects the new node (opening the side panel for configuration).

### C. Technical Gap Analysis

| Requirement | Current Status | Effort to Fix |
| :--- | :--- | :--- |
| **Topological Execution** | Exists in `graphService.ts` (`topologicalSort`) | Low (Wire it to a global trigger) |
| **Global Execution State** | Missing (Local state only) | Medium (Need `useExecutionStore`) |
| **Read-Only Mode** | Partial (`isExecuting` locks some UI) | Low (Add global `isReadOnly` prop) |
| **"Remix" Logic** | Missing (Manual wiring only) | Medium (New `AutoLayoutService`) |
| **Asset Cards** | `AtomicCard` exists but needs "View" variant | Low (CSS/Component tweak) |

## 4. Migration Steps (Code Level)

1.  **Refactor `useCanvasState`:**
    *   Extract `executionState` out of individual nodes into a global map: `Map<NodeId, { status: 'pending'|'running'|'done', progress: number } >`.
2.  **Create `RunnerCanvas` Wrapper:**
    *   Wraps `ReactFlow` but sets `nodesDraggable={false}`, `nodesConnectable={false}`.
    *   Injects a `RunnerNode` variant (stripping handles/config).
3.  **Implement `GlobalRunService`:**
    *   Uses `graphService.topologicalSort`.
    *   Iterates the sorted list.
    *   Calls `generate()` on each node sequentially (or parallel where possible).
4.  **Rename UI Strings:**
    *   Apply the `ontology.md` rules (Agent -> Asset).

## 5. Risk Assessment
*   **Risk:** Users get stuck in "Run Mode" and can't edit inputs.
*   **Mitigation:** "Edit Inputs" button on every node that opens a sidebar form (Jasper style).
*   **Risk:** Graph complexity overwhelms the "Runner" view.
*   **Mitigation:** "Collapse" feature. A complex sub-graph (Research -> Outline -> Draft) can be visually collapsed into a single "Blog Post Generator" Group Node.

## 6. Conclusion
The "Run Mode" is the bridge. It keeps the power of the DAG (Clonar's moat) but presents it with the simplicity of Jasper. It is technically feasible using 80% of existing code (`graphService`, `AgentNode`, `ReactFlow`).
