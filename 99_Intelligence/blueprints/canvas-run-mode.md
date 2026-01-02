# Canvas Run Mode (V2) Blueprint
**Reference:** n8n Execution View / ComfyUI Queue
**Goal:** Make the DAG feel like a "Living Engine" rather than a static diagram.

## 1. The "Run Mode" UX
When a user switches to **Run Mode** (or clicks "Run All"):

### A. The Viewport
*   **Locked Layout:** Nodes stop floating/drifting. They snap to a clean grid.
*   **Dimming:** All nodes dim to 40% opacity except the *currently executing* node and its *immediate dependencies*.
*   **The "Flow" Animation:**
    *   Edges animate (marching ants or flowing gradient) to show data moving from `Parent -> Child`.
    *   Speed of animation correlates to "processing" state.

### B. The Node (Runner Variant)
The `AgentNode` component switches to `RunnerNode` mode:
*   **Header:**
    *   Status Icon becomes prominent (Spinner -> Checkmark).
    *   Title is bold.
*   **Body:**
    *   **Waiting:** "Waiting for [Parent Name]..." (Grey)
    *   **Processing:** Live terminal-style logs or "Thought Bubbles" (e.g., "Reading transcript...", "Generating 3 variants...").
    *   **Done:** The final output (Thumbnail image, Text snippet) fades in.
*   **Footer:**
    *   **"Show Data":** (n8n style) Click to see the exact JSON input/output.
    *   **"Retry":** Only appears on failure.

### C. The Control Bar (Bottom Center)
*   **Play / Pause:** Pause execution to inspect state.
*   **Step Over:** Manually trigger the next node (Debug mode).
*   **Timeline Scrubber:** (Advanced) Replay the generation history.

## 2. Technical Implementation

### A. Execution State Store
We need a Zustand store specifically for the *Runtime*, separate from the *Graph State*.

```typescript
interface ExecutionState {
  isRunning: boolean;
  activeNodeId: string | null;
  nodeStatuses: Record<string, {
    status: 'pending' | 'running' | 'completed' | 'error';
    logs: string[];
    startTime: number;
    duration?: number;
  }>;
  queue: string[]; // Topological sort order
}
```

### B. The Execution Loop (The "Engine")
1.  **Trigger:** User clicks "Run".
2.  **Plan:** `graphService.topologicalSort(nodes, edges)` -> `executionQueue`.
3.  **Loop:**
    *   Take next `nodeId` from `executionQueue`.
    *   Check if inputs are ready (status 'completed').
    *   **Execute:** Call `useCanvasGeneration.generate(nodeId)`.
    *   **Update UI:** Set `activeNodeId` = `nodeId`.
    *   **Wait:** Await promise resolution.
    *   **Next:** Repeat.

### C. The "Remix" Action (Runtime DAG Modification)
Even in Run Mode, users can "Branch".
*   User clicks "Remix" on a completed node.
*   System pauses execution.
*   Adds new node + edge.
*   Re-calculates topological sort for the *new branch only*.
*   Resumes execution on the new branch.

## 3. Comparison to V1
*   **V1:** User manually clicked "Generate" on Node A, waited, then clicked "Generate" on Node B.
*   **V2:** User clicks "Run". The Engine handles the sequencing.
*   **V1:** No visual indication of dependency flow.
*   **V2:** Edges animate to show "Context" flowing into the "Asset".

## 4. Jasper Parity
*   **Asset Cards:** The "Done" state of a Runner Node *is* the Asset Card.
*   **Bulk Actions:** "Run All" = "Generate All Assets".

## 5. Next Steps
1.  **Mock the Runner Node:** Create `components/canvas/nodes/RunnerNode.tsx`.
2.  **Mock the Engine:** Create `hooks/useExecutionEngine.ts` (stubbed logic).
3.  **Visual Test:** Create a Storybook-like route to watch a fake execution flow.
