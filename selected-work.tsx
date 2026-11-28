"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/lib/projects";
import { FadeIn, RevealText } from "./animations";

type SelectedWorkProps = {
  onOpenProject: (slug: string) => void;
};

export function SelectedWork({ onOpenProject }: SelectedWorkProps) {
  return (
    <section
      id="work"
      aria-label="Selected Work"
      className="relative py-20 md:py-28 border-t border-border"
    >
      <div className="container-grid">
        {/* Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-12 md:mb-16">
          <FadeIn className="md:col-span-3">
            <p className="eyebrow">(Selected Work)</p>
          </FadeIn>
          <FadeIn className="md:col-span-9" delay={0.05}>
            <RevealText
              as="h2"
              className="display-3 text-foreground"
              text="Selected Work."
            />
          </FadeIn>
        </div>

        {/* Featured projects — all real projects shown as compact cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {projects
            .filter((p) => p.hasRealAssets && p.assets)
            .map((project) => (
              <FeaturedProjectCard
                key={project.slug}
                project={project}
                onOpen={() => onOpenProject(project.slug)}
              />
            ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Featured Project Card — compact thumbnail + title + category + CTA        */
/* -------------------------------------------------------------------------- */

function FeaturedProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  const hero = project.assets!.hero;
  const tags = projectTags(project);
  return (
    <FadeIn>
      <button
        type="button"
        onClick={onOpen}
        className="group block w-full text-left focus-visible:outline-none"
        aria-label={`View Case Study: ${project.title}`}
      >
        {/* Thumbnail */}
        <div className="relative w-full aspect-[4/3] overflow-hidden border border-border bg-[#0F0F0F]">
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            priority
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        </div>

        {/* Meta — compact */}
        <div className="pt-5">
          <p className="eyebrow mb-2">
            {project.index} · {project.category}
          </p>
          <h3 className="text-xl md:text-2xl font-medium tracking-tight text-foreground mb-3 transition-colors duration-500 group-hover:text-white">
            {project.title}
          </h3>
          <div className="flex flex-wrap gap-2 mb-5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center text-[10px] tracking-[0.12em] text-muted-foreground border border-border px-2.5 py-1"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="group/cta inline-flex items-center gap-2 h-11 px-5 bg-white text-black text-sm font-medium hover:bg-white/85 transition-colors duration-300">
            View Case Study
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
              aria-hidden
            />
          </span>
        </div>
      </button>
    </FadeIn>
  );
}

/* -------------------------------------------------------------------------- */
/*  Per-project discipline tags                                                */
/* -------------------------------------------------------------------------- */

function projectTags(project: Project): string[] {
  switch (project.slug) {
    case "luma-premium-nourishing-shampoo":
      return ["Label Design", "Branding", "Dieline"];
    case "project-02-label-design":
      return ["Label Design", "Packaging Design", "Print Artwork"];
    case "project-03-packaging-design":
      return ["Packaging Design", "Label Design", "Brand Presentation"];
    default:
      return [project.category];
  }
}
