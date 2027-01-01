import React from "react";
import { compileMDX } from "next-mdx-remote/rsc";
import { readViewPostSource } from "@/lib/view-posts";

// Optional: import your custom MDX components
import { Quote } from "@/components/Md/Quote";
import { Image } from "@/components/Md/Image";
import { Callout } from "@/components/Md/Callout";
import { Highlight } from "@/components/Md/Highlight";
import { ArrowUpLeft } from "lucide-react";
import { Link } from "next-view-transitions";
export async function generateMetadata({ params }) {
  const fileContent = await readViewPostSource(params.viewSlug);

  const { frontmatter } = await compileMDX({
    source: fileContent,
    options: { parseFrontmatter: true },
  });

  return {
    title: frontmatter.title,
    description: frontmatter.description,
    openGraph: {
      title: frontmatter.title,
      description: frontmatter.description,
      type: "article",
      url: `/view/${params.viewSlug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: frontmatter.title,
      description: frontmatter.description,
    },
  };
}
const ViewPost = async ({ params }) => {
  const { viewSlug } = params;

  const fileContent = await readViewPostSource(viewSlug);

  const { content, frontmatter } = await compileMDX({
    source: fileContent,
    options: {
      parseFrontmatter: true,
    },
    components: {
      Quote,
      Image,
      Callout,
      Highlight,
    },
  });

  return (
    <div className="mt-20 pt-20 flex min-h-screen w-full items-center justify-center laptop:mt-10">
      <div className="redd tablet:pt-0 pt-10 container relative flex flex-col gap-6 px-6 text-left tablet:px-[10%] laptop:px-[15%] desktop:px-[20%]">
        <Link href={"/view"}>
          <div className="absolute left-5 top-5">
            <ArrowUpLeft className="transition-all duration-500 hover:-translate-x-1 hover:-translate-y-1" />
          </div>
        </Link>
        <h1 className="text-3xl font-semibold">{frontmatter.title}</h1>
        <article className="prose dark:prose-invert space-y-1.5">
          {content}
        </article>
      </div>
    </div>
  );
};

export default ViewPost;
