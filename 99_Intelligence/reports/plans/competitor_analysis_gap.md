# Competitor Analysis: Visual DNA & Narrative Depth

## The "Why" - Visual & Semantic Intelligence

You asked why the competitor's results seem "better" or deeper than ours. The answer lies in the **depth of analysis** and the **type of intelligence** being applied.

### 1. Narrative vs. Keyword Extraction
*   **Current System (Ours)**: Uses a "Metadata Extraction" approach. It scans the site looking for specific *keywords* (e.g., "Modern", "Blue", "Clean"). It fills in a form.
    *   *Result*: "Modern, Clean", "Blue". Accurate but shallow.
*   **Competitor (OpenAI/Brandwise)**: Uses "Narrative Analysis". It reads the *content* of the "About Us" page to synthesize a *story*.
    *   *Result*: "The brand's aesthetic blends a stark, minimalist foundation with dynamic..." It writes a paragraph because it's asking the AI to *describe* the brand, not just *tag* it.

### 2. Visual Intelligence (Computer Vision)
*   **Current System**: Likely scrapes CSS/HTML for hex codes.
*   **Competitor**: Likely takes a *screenshot* of the homepage and uses a Vision Model (like GPT-4o Vision) to analyze the "Vibe".
    *   *Result*: "Illuminated by fluid, iridescent gradients..." This description comes from *seeing* the gradients, which CSS scraping often misses (since they might be images or complex canvas elements).

### 3. Typography Detection
*   **Current System**: Detects "Inter" or defaults.
*   **Competitor**: Detects "OpenAI Sans". It likely looks at the computed font stack or uses the Vision model to identify the typeface character.

## Action Plan: The "Deep Scan" Upgrade

To beat the competitor, we need to move from **Scraping** to **Reasoning**.

### Phase 1: Schema Upgrade (Done)
We have added `visual_analysis` and `tagline` to your database schema. This allows us to store those rich, paragraph-length descriptions.

### Phase 2: The "Vision Agent" (Next Step)
We need to upgrade the `startScan` function to:
1.  **Capture a Screenshot** of the user's landing page.
2.  **Pass to GPT-4o Vision** with a prompt like:
    > "Analyze this landing page. Describe the aesthetic in a paragraph. Identify the primary feelings. Extract the Mission Statement."
3.  **Populate the new fields**: Save this rich text into `visual_analysis` and `tagline`.

### Phase 3: The UI Update
We will update the `IdentityStep` to display these rich descriptions (Markdown-supported) instead of just list tags, giving you that "Premium Agency" feel.
