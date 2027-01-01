---
name: portfolio-view-manager
description: (Recommended) Refine, structure, and create dynamic view posts (essays, reflections, thoughts) in MDX format inside the portfolio views collection. Use when processing raw thoughts or drafting a new view post.
---

# Portfolio View Manager

Use this skill when the user wants to add a new dynamic view (reflection, essay, mental model, or blog post) to their portfolio, particularly when they provide a raw, unfiltered thought, idea, or transcript.

## View Structure and Registration

Views in the portfolio are stored as `.mdx` files in the `src/contents` directory. 
The app dynamically reads and displays them on the `/view` page and renders each view dynamically at `/view/[viewSlug]` using `compileMDX`. No manual registry update is required.

### 1. Frontmatter Schema
Every MDX view file must start with a YAML frontmatter block containing exactly these parameters:

```yaml
---
title: "A Captivating, Concise Title (Title Case)"
description: "A single-sentence compelling summary or core thesis of the essay."
publishedAt: "YYYY-MM-DD" # ISO Date of publication
slug: "url-friendly-slug-in-kebab-case"
date: "DD-MM-YYYY" # Display date format
tags: ["perspective", "mindset", "theme1", "theme2"] # Array of relevant tags
image: "/images/optional-cover.png" # Optional: overrides the first <Image /> for the dynamic OG card
---
```

> [!NOTE]
> - Use the current local date (e.g. from context metadata) for the `publishedAt` and `date` fields.
> - Ensure the `slug` exactly matches the filename (e.g., `src/contents/<slug>.mdx`).
> - `image` is optional: if omitted, the dynamic OG image generator automatically picks the first `<Image src="..." />` in the post, or renders a typographic card for text-only posts.

### 2. Available Custom MDX Components
You should incorporate these custom UI components into the body of the MDX post to match the design style:

- **Quotes**: For key aphorisms or central ideas.
  ```mdx
  <Quote>
    “Originality isn’t about ownership. It’s about how you listen.”
  </Quote>
  ```
- **Highlights**: For inline or block emphasis of critical insights.
  ```mdx
  <Highlight>Growth without awareness eventually becomes endless chasing.</Highlight>
  ```
- **Callouts**: For advice, summaries, rules of thumb, or key warnings.
  ```mdx
  <Callout type="note" title="A simple rule I follow">
    Always ask: does this solve the right problem?
  </Callout>
  ```
- **Images**: For conceptual illustrations or diagrams.
  ```mdx
  <Image
    src="/images/image-filename.png"
    alt="Descriptive alt text"
    caption="A clean caption showing the concept name"
  />
  ```

---

## Tone and Style Guidelines

Titas's views are written with a distinct personal, reflective, and punchy style:
1. **First-Person Narrative**: Speak from a personal builder/designer perspective ("I used to think...", "Lately, my thinking...", "I started as...").
2. **Short, Dynamic Paragraphs**: Avoid large walls of text. Keep paragraphs to 1–3 sentences to create a clean visual rhythm and fast pacing.
3. **Philosophical yet Pragmatic**: Bridge high-level concepts (e.g. mental models, creativity, growth, AI workflow) with concrete builder realities.
4. **Strong Openers & Closers**: Begin with a striking observation or personal shift and end with a definitive, memorable conclusion.

---

## Step-by-Step Guide for Compiling Raw Thoughts

When the user provides a raw, unfiltered thought or idea and triggers this skill:

### Step 1: Analyze the Raw Concept
- Identify the core thesis, perspective, and underlying feeling.
- Determine relevant tags (e.g., `perspective`, `mindset`, `creativity`, `ai`, `workflow`, `startup`, `growth`, `performance`, `founder-thinking`).

### Step 2: Draft the Polished MDX
- Flesh out the raw thought into a cohesive, structured essay following the **Tone and Style Guidelines** above.
- Add frontmatter with the current date, appropriate title, and tag categorization.
- Integrate custom MDX components (`<Quote>`, `<Highlight>`, `<Callout>`) at natural pause points or high-impact moments.

### Step 3: Graphic / Diagram Asset (Optional/Recommended)
- If the post would benefit from a conceptual diagram or illustration (e.g. a simple diagram like `cpm-triangle.png` or a painted/sketched visual metaphor like `number-2-effect.png`):
  1. Design a prompt for a high-quality illustration.
  2. Use the `generate_image` tool to create the graphic, choosing a suitable filename, and saving it to `public/images/`.
  3. Reference the image using the `<Image />` component in the MDX file.

### Step 4: Write File
- Save the completed file as `src/contents/<slug>.mdx`.
- Confirm with the user that the view is active and ready to preview.
