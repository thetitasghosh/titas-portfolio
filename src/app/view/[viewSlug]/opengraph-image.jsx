import { ImageResponse } from "next/og";
import {
  readViewPostSource,
  parseViewFrontmatter,
  resolveViewCoverImage,
  loadPublicImageAsDataUri,
} from "@/lib/view-posts";

export const alt = "Titas Ghosh — Views";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage({ params }) {
  let title = "Views";
  let description = "Reflections on building, mindset, and clarity.";
  let date = "";
  let coverDataUri = null;

  try {
    const source = await readViewPostSource(params.viewSlug);
    const frontmatter = parseViewFrontmatter(source);
    title = frontmatter.title || title;
    description = frontmatter.description || description;
    date = frontmatter.date || "";

    const coverPath = resolveViewCoverImage(source, frontmatter);
    coverDataUri = await loadPublicImageAsDataUri(coverPath);
  } catch {
    // Fall back to default card text if file cannot be read
  }

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          backgroundColor: "#FAF9F6",
          color: "#171717",
          padding: "56px",
          justifyContent: "space-between",
          alignItems: "stretch",
          gap: "44px",
          fontFamily: "sans-serif",
          border: "1px solid #E5E5E0",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 20,
              color: "#737373",
              letterSpacing: "0.02em",
            }}
          >
            <span>titasghosh.com/view</span>
            {date ? <span>{date}</span> : null}
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            <div
              style={{
                fontSize: coverDataUri ? 48 : 60,
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                color: "#171717",
              }}
            >
              {title}
            </div>
            {description ? (
              <div
                style={{
                  fontSize: 22,
                  lineHeight: 1.45,
                  color: "#525252",
                  maxWidth: coverDataUri ? "540px" : "900px",
                }}
              >
                {description}
              </div>
            ) : null}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 20,
              fontWeight: 600,
              color: "#262626",
            }}
          >
            Titas Ghosh
          </div>
        </div>

        {coverDataUri ? (
          <div
            style={{
              display: "flex",
              width: "460px",
              height: "100%",
              borderRadius: "16px",
              overflow: "hidden",
              border: "1px solid #E5E5E0",
              backgroundColor: "#F3F2EE",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={coverDataUri}
              alt={title}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
        ) : null}
      </div>
    ),
    {
      ...size,
    },
  );
}
