"use client";

import React, { useLayoutEffect, useState } from "react";
import gsap from "gsap";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { Link } from "next-view-transitions";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function SkillsPage() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from(".skills-left-anim", {
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
      })
      .from(".skills-row-anim", {
        opacity: 0,
        y: 20,
        stagger: 0.06,
        duration: 0.8,
        ease: "power3.out",
      }, "-=0.4");
    });
    return () => ctx.revert();
  }, []);

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const skillSets = [
    {
      title: "Front End Design",
      description: "Crafting fluid, high-fidelity interfaces with creative coding, custom layouts, and interactive experiences. Bridging the gap between raw styling and visual storytelling.",
      tags: ["GSAP", "Framer Motion", "Tailwind CSS", "Creative Coding", "WebGL / Canvas"],
    },
    {
      title: "UI (User Interface)",
      description: "Designing components with strict typography hierarchies, visual balance, custom theme systems, and responsive layouts. Transforming static designs into modular code patterns.",
      tags: ["Design Systems", "Figma to Code", "Responsive Grid", "Theme Tokens", "A11y Standards"],
    },
    {
      title: "Boosts (Performance)",
      description: "Optimizing load speed, Core Web Vitals, and build pipelines. Expert in server-side rendering, code-splitting, lazy loading, caching strategies, and semantic SEO architecture.",
      tags: ["Core Web Vitals", "Next.js SSR", "Bundle Splitting", "SEO Optimization", "Asset Pipeline"],
    },
    {
      title: "Internal Tools",
      description: "Building developer toolings, monitoring interfaces, custom admin applications, and database consoles. Focused on high telemetry, data density, and operational control.",
      tags: ["Retool Apps", "Admin Consoles", "Telemetry Dashboards", "Database Tooling", "API Workspaces"],
    },
    {
      title: "AI Integrations",
      description: "Embedding large language models and intelligent agents into product interfaces. Designing prompt orchestration systems, agentic workflow pipelines, and vector semantic search.",
      tags: ["LLM Orchestration", "Vector Databases", "Prompt Engineering", "Agentic Pipelines", "JSON Schema"],
    },
    {
      title: "Marketing Systems",
      description: "Building custom marketing pipelines, conversion funnels, custom landing page builders, tracking infrastructure, and automated newsletter delivery systems.",
      tags: ["Funnels Tracking", "Analytics Pipelines", "Email Automation", "A/B Testing", "Modular Builders"],
    },
    {
      title: "Inspiration & Research",
      description: "Curating visual direction from analog print archives, brutalist editorial grids, vintage typography, and modern architectural forms. Grounding layout systems in distinct visual history.",
      tags: ["Moodboarding", "Editorial Grids", "Typography Curation", "Visual Archeology", "Aesthetic Research"],
    },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-hidden px-6 pt-24 pb-24 tablet:px-12 desktop:px-24">
      {/* Background Grid Accent */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <div className="container mx-auto h-full max-w-6xl">
        {/* Header Section (Inspired by Work & Lab Page Headers) */}
        <header className="skills-left-anim flex w-full flex-col gap-4 border-b border-neutral-100 pb-6 pt-10 dark:border-neutral-800/60 tablet:flex-row tablet:items-center tablet:justify-between mb-12">
          <h1 className="text-3xl font-normal tracking-tight tablet:text-5xl text-neutral-900 dark:text-neutral-50">
            Skills & Capabilities <span className="text-neutral-400">↴</span>
          </h1>
          <Link href="/" className="group text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors flex items-center gap-1">
            <ArrowUpLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" /> Back Home
          </Link>
        </header>

        <div className="flex w-full flex-col gap-16 laptop:flex-row justify-between items-start">
          
          {/* LEFT: Heading & Intro (Inspired by Hero Section & About Section layouts) */}
          <div className="w-full laptop:w-[40%] space-y-8 laptop:sticky laptop:top-24">
            <p className="skills-left-anim text-sm uppercase tracking-widest text-neutral-400">
              (Index)
            </p>
            
            <h1 className="skills-left-anim leading-none select-none">
              <span className="block text-6xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50 tablet:text-7xl desktop:text-8xl">
                TECH
              </span>
              <span className="block pl-10 text-6xl font-semibold italic tracking-tight text-neutral-500 dark:text-neutral-400 tablet:text-7xl desktop:text-8xl">
                STACK
              </span>
            </h1>

            <div className="skills-left-anim h-px w-24 bg-neutral-800 dark:bg-neutral-200" />

            <p className="skills-left-anim text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
              Refined competencies sitting at the intersection of design engineering, system automation, and product optimization.
            </p>

            {/* Focus Card (Inspired by Hero Section sidebar text layout) */}
            <div className="skills-left-anim border-t border-neutral-200 dark:border-neutral-800 pt-6 max-w-xs space-y-4">
              <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-50 block">
                What I work on
              </span>
              <p className="font-mono text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed border-l-2 border-neutral-200 dark:border-neutral-800 pl-4">
                Design Engineering <br />
                Performance Optimization <br />
                AI Workflow Integrations <br />
                Aesthetic Inspiration
              </p>
              <div className="pt-2">
                <Link
                  href="mailto:hello@titasghosh.com"
                  className="text-xs uppercase tracking-widest font-semibold border-b border-neutral-900 dark:border-neutral-100 pb-1 hover:text-blue-500 hover:border-blue-500 transition-colors"
                >
                  How can I help you?
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT: Interactive Accordion Row List (Inspired by Work Page List Rows) */}
          <div className="w-full laptop:w-[52%]">
            <div className="divide-y divide-neutral-100 border-t border-b border-neutral-100 dark:divide-neutral-800/40 dark:border-neutral-800/40">
              {skillSets.map((skill, index) => {
                const isExpanded = expandedIndex === index;
                const formattedIndex = String(index + 1).padStart(2, "0");
                return (
                  <div key={index} className="skills-row-anim group flex flex-col">
                    {/* Row Header Trigger */}
                    <button
                      onClick={() => toggleExpand(index)}
                      className="flex items-center justify-between py-6 text-neutral-600 transition-colors duration-300 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100 focus:outline-none w-full text-left"
                    >
                      <div className="flex items-center gap-6">
                        <span className="font-mono text-sm text-neutral-400 dark:text-neutral-600">
                          {formattedIndex}
                        </span>
                        <h2 className="text-xl font-normal tracking-tight transition-all duration-300 group-hover:translate-x-2 tablet:text-2xl text-neutral-800 dark:text-neutral-100">
                          {skill.title}
                        </h2>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="hidden font-mono text-xs text-neutral-400 opacity-60 transition-opacity duration-300 group-hover:opacity-100 dark:text-neutral-600 tablet:inline-block">
                          {skill.tags.slice(0, 3).join(" · ")}
                        </span>
                        <div className={cn(
                          "rounded-full border border-neutral-200 p-2.5 transition-all duration-300 dark:border-neutral-800/60",
                          isExpanded 
                            ? "bg-neutral-950 text-white rotate-90 dark:bg-neutral-100 dark:text-neutral-950" 
                            : "group-hover:rotate-45 group-hover:bg-neutral-950 group-hover:text-white dark:group-hover:bg-neutral-100 dark:group-hover:text-neutral-950"
                        )}>
                          <ArrowUpRight className="h-4 w-4" />
                        </div>
                      </div>
                    </button>

                    {/* Accordion Content Panel */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          key="content"
                          initial="collapsed"
                          animate="open"
                          exit="collapsed"
                          variants={{
                            open: { opacity: 1, height: "auto", marginBottom: 24 },
                            collapsed: { opacity: 0, height: 0, marginBottom: 0 }
                          }}
                          transition={{ duration: 0.35, ease: [0.04, 0.62, 0.23, 0.98] }}
                          className="overflow-hidden pl-8"
                        >
                          <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 max-w-xl">
                            {skill.description}
                          </p>
                          <div className="flex flex-wrap gap-1.5 pt-4">
                            {skill.tags.map((tag, tagIndex) => (
                              <span
                                key={tagIndex}
                                className="text-[10px] font-medium tracking-wide bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 px-2.5 py-0.5 rounded-md"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
