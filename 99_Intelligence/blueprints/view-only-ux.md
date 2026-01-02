# View-Only Mode (Consumer UX) Blueprint

## The Concept: "The Feed"
The "View-Only Mode" is the default interface for running workflows. It hides the complexity of the DAG (nodes/edges) and presents the **Outputs** in a clean, vertical or grid-based feed.

It is **NOT** a separate engine. It is just a different *view* of the same DAG.
- **Canvas View:** For Architects. Spatial, wiring, debugging.
- **Feed View:** For Creators. Linear, reviewing, iterating.

## UI Components

### 1. The Asset Card
Instead of a small node, each output is a rich **Asset Card**.

**Header:**
- Icon (e.g., LinkedIn Logo)
- Title (e.g., "LinkedIn Post 1")
- Status Badge (Generating / Ready / Needs Review)
- Actions: `Copy`, `Download`, `Regenerate`, `History`

**Body:**
- **Text:** Rich text editor preview (rendering Markdown/HTML).
- **Image:** Full-width high-res preview.
- **Video:** Player.

**Footer (The "Remix" Bar):**
- "Remix this into..." (Dropdown)
- "Rewrite as..." (Dropdown)
- "Edit Input" (Reveals the upstream dependency, e.g., the transcript used to generate this).

### 2. The "Context Rail" (Left Sidebar)
Visualizes the DAG dependencies implicitly.
- "Source: My Video.mp4" (Top)
- Line connecting down to...
- "Asset 1: Thumbnail"
- "Asset 2: Blog Post"

### 3. "Magic Actions" (DAG Operations in Disguise)

| User Action | System Action (DAG Operation) |
| ----------- | ----------------------------- |
| **"Remix into Tweet"** | `spawnNode('tweet', parentId=currentId)` |
| **"Make 3 Variations"** | `updateConfig({ n: 3 }); triggerGeneration()` |
| **"Change Tone to Professional"** | `updateConfig({ tone: 'professional' }); triggerGeneration()` |
| **"Fix this sentence"** | `addRefinementNode(parentId=currentId, prompt="Fix sentence...")` |

## UX Interaction Model

1.  **Input State:** User sees a "Wizard" or "Input Form" (e.g., "Paste YouTube URL").
2.  **Processing State:** User sees "Ghost Cards" or "Skeleton Loaders" appearing in the feed.
    *   *System:* The DAG is topologically sorting and executing.
3.  **Review State:** Cards populate with content.
    *   *User:* Clicks into a card to edit text.
    *   *System:* Updates the `draft` field in the node.
4.  **Iterate State:** User clicks "Remix".
    *   *System:* Adds a new node to the DAG, auto-layouts, and scrolls the Feed to the new card.

## Implementation Strategy (No Code Changes Yet)

1.  **Shared State:** Both "Canvas" and "Feed" subscribe to the same `useCanvasNodes()` hook.
2.  **View Toggle:** A simple toggle in the header: `[ Architecture | Results ]`.
3.  **Mapping:**
    *   `AgentNode` -> `AssetCard`
    *   `Edge` -> `DependencyIndicator`
    *   `Workflow` -> `AssetCollection`

## PRD Requirements

- **Must Have:**
    - "Download All" button (zips all asset outputs).
    - Rich Text Editing for text assets directly in the card.
    - "Regenerate" button per card.
- **Should Have:**
    - "Version History" (undo/redo for individual assets).
    - "Approve" status (locks the card).
- **Nice to Have:**
    - "Share to Client" (public read-only link of the Feed view).

