---
name: portfolio-project-manager
description: Adding, modifying, or managing portfolio work items/projects, including mapping colors, files, pages, and assets in this repository.
---

# Portfolio Project Manager

Use this skill when you need to add a new project, edit an existing project, or manage work items and media assets for the portfolio.

## Repository Structure

The portfolio projects are powered by a central JSON/JS database, dynamic Next.js routing, custom preview components, and structured asset directories.

```mermaid
graph TD
    Data[src/data/workData.js] -->|Populates list| ListPage[src/components/pages/work-list-page.jsx]
    Data -->|Dynamic slug matching| DynamicRoute[src/app/work/[workID]/page.jsx]
    DynamicRoute -->|Passes workitem data| DetailPage[src/components/pages/work-detail-page.jsx]
    Assets[public/assets/works/slug] -->|Provides covers & mockups| DetailPage
```

### 1. Database Configuration
File: [workData.js](file:///d:/Documents/titas-portfolio/src/data/workData.js)
Contains the array of project metadata (`WORKS`). To maintain design consistency and grid balance on the portfolio pages, **always restrict mock list sizes**:
- **Desktop Mocks (`desktop_mock`)**: Max 2 images.
- **Laptop Mocks (`laptop_mock`)**: Max 2 images.
- **Mobile Mocks (`mobile_mock`)**: Max 3 images (prevents wrapping layout issues).

```javascript
{
  id: 2, // Unique numeric ID
  slug: "your-project-slug", // URL slug
  site: "https://example.com/", // Live website URL
  title: "Project Title", // Display Title
  service: "Service Provided", // e.g. "Design & Development"
  date: "2026", // Project year
  color: "brand-color-key", // Key mapped in files below
  cover_img: "/assets/works/your-project-slug/hero_section.png",
  cover_video: "/assets/works/your-project-slug/cover.webm", // Plays on list hover
  desktop_mock: [
    "/assets/works/your-project-slug/desktop_1.png",
    "/assets/works/your-project-slug/desktop_2.png"
  ],
  laptop_mock: [
    "/assets/works/your-project-slug/laptop_1.png",
    "/assets/works/your-project-slug/laptop_2.png"
  ],
  mobile_mock: [
    "/assets/works/your-project-slug/m1.png",
    "/assets/works/your-project-slug/m2.png",
    "/assets/works/your-project-slug/m3.png"
  ]
}
```

### 2. Assets Folder
Directory: `public/assets/works/<slug>/`
Store all assets corresponding to the project here:
- **Hero Image**: Aspect ratio 16:9, typically `hero_section.png`. Used as `cover_img`.
- **Hover Preview Video**: Under 5MB, `.webm` format, typically `<slug>-cover.webm`. Used as `cover_video` on the List View hover.
- **Desktop mockups**: Desktop web view screenshots (rendered inside a browser chrome wrapper in details page).
- **Laptop mockups**: Screen captures (rendered side-by-side on laptop container).
- **Mobile mockups**: Portrait orientation screenshots (rendered inside aspect-based mobile wrappers).

### 3. Dynamic Detail Page and Brand Colors
File: [work-detail-page.jsx](file:///d:/Documents/titas-portfolio/src/components/pages/work-detail-page.jsx)
When adding a new project, map the `color` key defined in `workData.js` to a hex color value in the `colorMap` inside this file:
```javascript
const colorMap = {
  yourmaker: "#f26522",
  "brand-color-key": "#HEX_CODE", // Add your new brand color here
};
```
This dynamic mapping changes the background glowing radial gradient and button accents to match the project's brand color.

### 4. Tailwind Configuration
File: [tailwind.config.ts](file:///d:/Documents/titas-portfolio/tailwind.config.ts)
Register the new brand color identifier under `theme.extend.colors` so tailwind classes can compile it:
```typescript
colors: {
  yourmaker: "#f26522",
  "brand-color-key": "#HEX_CODE",
}
```

### 5. Hover Cursor Configuration
File: [cursor.jsx](file:///d:/Documents/titas-portfolio/src/components/extensions/cursor.jsx)
Map the project key to a cursor hover background color matching the branding:
```javascript
className={cn(
  ...,
  {
    "bg-orange-500": Color === "yourmaker",
    "bg-green-600": Color === "brand-color-key",
  }
)}
```

### 6. Card Gradient Background Configuration
File: [work-frame.jsx](file:///d:/Documents/titas-portfolio/src/components/Card/work-frame.jsx)
Map a customized diagonal background gradient matching the brand's primary color:
```javascript
className={cn(
  ...,
  {
    "to-030% bg-gradient-to-tr from-white from-20% via-yourmaker via-50% to-white":
      Color === "yourmaker",
    "to-030% bg-gradient-to-tr from-white from-20% via-brand-color-key via-50% to-white":
      Color === "brand-color-key",
  }
)}
```

---

## Technical Constraints & Edge Cases

### A. Video Letterbox / Embedded Black Crop Bars
If the recording workspace video has embedded black letterbox crop bars (common in screen-recordings):
1. **Landing Card Cover (`work-frame.jsx`)**: Add `scale(1.2)` (inline styles transform zoom) to zoom past the letterbox border bounds.
2. **List Page Hover Preview (`work-list-page.jsx`)**: Conditionally apply `scale(1.2)` inline transform zoom only when the active video source matches the project slug to keep other normal aspect-ratio previews uncropped:
   ```javascript
   style={activeVideo?.includes("your-project-slug") ? { transform: "scale(1.2)" } : undefined}
   ```

### B. Background-less Mockup Display Containers
To keep the presentation page look premium, **never wrap mockups inside card blocks with solid backgrounds, borders, shadows, or inner paddings**. Let screenshots display directly on the ambient page background:
1. **Desktop Mockups**: Render a flat browser header style (`bg-neutral-100 dark:bg-neutral-900`) and a thin border wrapper for the browser bounds, without outer container backgrounds or image padding.
2. **Laptop and Mobile Mockups**: Place images directly inside clean aspect-ratio boxes (`aspect-[16/10]` for laptop, `aspect-[9/16]` for mobile) without container backgrounds, borders, or card offsets.

### C. Previous/Next Footer Navigation
Always include a responsive Previous/Next dynamic navigation footer at the bottom of the work details page.
- Load `WORKS` array.
- Calculate indices dynamically using `WORKS.findIndex` (enabling infinite looping navigation).
- Wrap links inside a grid, using each destination project's `cover_img` as a background graphic layered beneath a dark transparent overlay.

---

## Step-by-Step Guide to Adding a New Project

1. **Prepare and optimize assets**:
   - Save images in `public/assets/works/<slug>/` as `.png` or optimized `.webp`. Keep lists short (2 desktop, 2 laptop, 3 mobile).
   - Keep cover video (WebM) small (usually 10-15s loop, low resolution/bitrate) for fast hover loading.
2. **Update Configurations**:
   - Add brand colors to `tailwind.config.ts` under colors.
   - Update `colorMap` inside `work-detail-page.jsx`.
   - Configure cursor color inside `cursor.jsx`.
   - Setup card background gradient in `work-frame.jsx`.
3. **Insert the project entry**:
   - Open [workData.js](file:///d:/Documents/titas-portfolio/src/data/workData.js).
   - Prepend or append the new project object containing all layout image references to the `WORKS` array.
4. **Verify**:
   - Test grid and list layouts on the work list page.
   - Click on the new work item to ensure the dynamic route loader (`/work/<slug>`) functions, metadata matches, and mocks are aligned correctly.
