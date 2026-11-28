"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Maximize2 } from "lucide-react";
import type { Project, ProjectImage } from "@/lib/projects";
import { getPrevRealProject, getNextRealProject } from "@/lib/projects";
import { FadeIn, RevealText } from "./animations";
import { Lightbox } from "./lightbox";

type Project02DetailProps = {
  project: Project;
  onBack: () => void;
  onOpenProject: (slug: string) => void;
};

const easing = [0.22, 1, 0.36, 1] as const;

/**
 * Detail view for the second real project — "Project 02 — Label Design".
 *
 * Renders an editorial 6-section case study:
 *   01 — Project Introduction
 *   02 — Final Packaging Mockup
 *   03 — Label Design
 *   04 — Design Details
 *   05 — Tools Used
 *   06 — Project Summary
 *
 * Followed by Previous Project / Next Project navigation.
 *
 * Every image rendered here is the designer's own uploaded asset — never
 * AI-generated, never stock, never retouched. The lightbox preserves each
 * image's intrinsic aspect ratio (object-contain, no crop).
 */
export function Project02Detail({
  project,
  onBack,
  onOpenProject,
}: Project02DetailProps) {
  const reduce = useReducedMotion();
  const topRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: "auto", block: "start" });
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [project.slug]);

  const assets = project.assets;
  if (!assets) {
    // Defensive — should never happen because this component is only used for
    // projects with hasRealAssets === true.
    return null;
  }

  const hero = assets.hero;
  const gallery = assets.gallery;

  // Gallery order is fixed by projects.ts: [final-mockup, label-design, detail]
  const labelArtwork = gallery[1];
  const detailImage = gallery[2];

  const prevProject = getPrevRealProject(project.slug);
  const nextProject = getNextRealProject(project.slug);

  return (
    <motion.article
      ref={topRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: easing }}
      className="pt-20 md:pt-24"
      aria-label={`Project case study: ${project.title}`}
    >
      {/* Back */}
      <div className="container-grid pt-8 md:pt-12">
        <button
          type="button"
          onClick={onBack}
          className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
            aria-hidden
          />
          Back to Selected Work
        </button>
      </div>

      {/* Project Hero */}
      <ProjectHero project={project} hero={hero} />

      {/* 01 — Project Introduction */}
      <SectionBlock
        index="01"
        heading={project.sections.overview.heading}
        body={project.sections.overview.body}
        id="introduction"
      />

      {/* 02 — Final Packaging Mockup */}
      <FeaturedImageBlock
        index="02"
        heading="Final Packaging Mockup"
        body={project.sections.problem.body}
        image={hero}
        id="final-mockup"
        onOpenLightbox={() => setLightboxIndex(0)}
      />

      {/* 03 — Label Design */}
      <FeaturedImageBlock
        index="03"
        heading="Label Design"
        body={project.sections.process.body}
        image={labelArtwork}
        id="label-design"
        onOpenLightbox={() => setLightboxIndex(1)}
      />

      {/* 04 — Design Details */}
      <FeaturedImageBlock
        index="04"
        heading="Design Details"
        body={project.sections.dieline.body}
        image={detailImage}
        id="details"
        onOpenLightbox={() => setLightboxIndex(2)}
      />

      {/* 05 — Tools Used */}
      <ToolsBlock tools={project.tools} />

      {/* 06 — Project Summary */}
      <SectionBlock
        index="06"
        heading={project.sections.outcome.heading}
        body={project.sections.outcome.body}
        id="summary"
      />

      {/* Previous / Next Project navigation */}
      <ProjectNavigation
        prevProject={prevProject}
        nextProject={nextProject}
        onOpenProject={onOpenProject}
      />

      {/* Lightbox */}
      <Lightbox
        images={gallery}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </motion.article>
  );
}

/* -------------------------------------------------------------------------- */
/*  Hero                                                                       */
/* -------------------------------------------------------------------------- */

function ProjectHero({
  project,
  hero,
}: {
  project: Project;
  hero: ProjectImage;
}) {
  return (
    <header className="container-grid pt-10 md:pt-16 pb-16 md:pb-20">
      {/* Meta row */}
      <motion.div
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 md:grid-cols-12 gap-4 md:gap-6 mb-10 md:mb-14"
      >
        <div className="col-span-1 md:col-span-3">
          <p className="eyebrow mb-2">Index</p>
          <p className="text-sm text-foreground tabular-nums">{project.index}</p>
        </div>
        <div className="col-span-1 md:col-span-3">
          <p className="eyebrow mb-2">Category</p>
          <p className="text-sm text-foreground">{project.category}</p>
        </div>
        <div className="col-span-1 md:col-span-3">
          <p className="eyebrow mb-2">Discipline</p>
          <p className="text-sm text-foreground">Label Design · Packaging</p>
        </div>
        <div className="col-span-1 md:col-span-3 md:text-right">
          <p className="eyebrow mb-2">Case Study</p>
          <p className="text-sm text-foreground">Design Project</p>
        </div>
      </motion.div>

      <div className="hairline mb-10 md:mb-14" />

      <RevealText
        as="h1"
        className="display-2 text-foreground mb-8 md:mb-10"
        text={project.title}
      />

      <FadeIn delay={0.1}>
        <p className="lead text-muted-foreground max-w-3xl">{project.summary}</p>
      </FadeIn>

      {/* Hero image — large editorial presentation, aspect preserved */}
      <FadeIn delay={0.15} className="mt-12 md:mt-16">
        <figure className="relative w-full">
          <div className="relative w-full overflow-hidden border border-border bg-[#0F0F0F]">
            <Image
              src={hero.src}
              alt={hero.alt}
              width={1600}
              height={2000}
              sizes="(max-width: 768px) 100vw, (max-width: 1440px) 80vw, 1200px"
              priority
              className="w-full h-auto object-contain"
            />
          </div>
          <figcaption className="mt-3 flex items-center justify-between gap-4">
            <span className="text-xs text-muted-foreground">{hero.label}</span>
            <span className="text-xs text-muted-foreground tabular-nums">
              {project.index} / 01
            </span>
          </figcaption>
        </figure>
      </FadeIn>
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section Block — index + heading + body text only                          */
/* -------------------------------------------------------------------------- */

function SectionBlock({
  index,
  heading,
  body,
  id,
}: {
  index: string;
  heading: string;
  body: string;
  id: string;
}) {
  return (
    <section
      id={id}
      aria-label={heading}
      className="container-grid py-12 md:py-20 border-t border-border"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
        <FadeIn className="md:col-span-3">
          <p className="eyebrow text-muted-foreground mb-2">({index})</p>
          <h2 className="display-3 text-foreground">{heading}</h2>
        </FadeIn>

        <div className="md:col-span-9">
          <FadeIn delay={0.05}>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              {body}
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Featured Image Block — index + heading + body + large image               */
/* -------------------------------------------------------------------------- */

function FeaturedImageBlock({
  index,
  heading,
  body,
  image,
  id,
  onOpenLightbox,
}: {
  index: string;
  heading: string;
  body: string;
  image: ProjectImage;
  id: string;
  onOpenLightbox: () => void;
}) {
  return (
    <section
      id={id}
      aria-label={heading}
      className="container-grid py-12 md:py-20 border-t border-border"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-10 md:mb-14">
        <FadeIn className="md:col-span-3">
          <p className="eyebrow text-muted-foreground mb-2">({index})</p>
          <h2 className="display-3 text-foreground">{heading}</h2>
        </FadeIn>
        <FadeIn className="md:col-span-9" delay={0.05}>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            {body}
          </p>
        </FadeIn>
      </div>

      <FadeIn delay={0.1}>
        <button
          type="button"
          onClick={onOpenLightbox}
          className="group block w-full text-left focus-visible:outline-none"
          aria-label={`Open ${image.label} in full screen`}
        >
          <figure className="relative w-full">
            <div className="relative w-full overflow-hidden border border-border bg-[#0F0F0F]">
              <Image
                src={image.src}
                alt={image.alt}
                width={1600}
                height={2000}
                sizes="(max-width: 768px) 100vw, (max-width: 1440px) 80vw, 1200px"
                className="w-full h-auto object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.01]"
              />
              {/* Hover affordance — full-screen icon */}
              <span
                aria-hidden
                className="absolute top-4 right-4 grid place-items-center h-10 w-10 border border-white/20 bg-black/40 text-white/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <Maximize2 className="h-4 w-4" />
              </span>
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-4">
              <span className="text-xs text-muted-foreground">
                {image.label}
              </span>
              <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors inline-flex items-center gap-1.5">
                View Full Screen
                <Maximize2 className="h-3 w-3" aria-hidden />
              </span>
            </figcaption>
          </figure>
        </button>
      </FadeIn>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Tools Block                                                                */
/* -------------------------------------------------------------------------- */

function ToolsBlock({ tools }: { tools: string[] }) {
  return (
    <section
      id="tools-used"
      aria-label="Tools Used"
      className="container-grid py-12 md:py-20 border-t border-border"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
        <FadeIn className="md:col-span-3">
          <p className="eyebrow text-muted-foreground mb-2">(05)</p>
          <h2 className="display-3 text-foreground">Tools Used</h2>
        </FadeIn>

        <FadeIn className="md:col-span-9" delay={0.05}>
          <ul className="flex flex-wrap gap-3">
            {tools.map((tool, i) => (
              <li
                key={i}
                className="inline-flex items-center px-5 h-12 border border-border text-sm text-foreground"
              >
                {tool}
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Project Navigation — Previous / Next                                       */
/* -------------------------------------------------------------------------- */

function ProjectNavigation({
  prevProject,
  nextProject,
  onOpenProject,
}: {
  prevProject: Project | null;
  nextProject: Project | null;
  onOpenProject: (slug: string) => void;
}) {
  return (
    <section
      aria-label="Project Navigation"
      className="container-grid py-12 md:py-20 border-t border-border"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border">
        {/* Previous Project */}
        <div className="bg-background p-6 md:p-10 flex flex-col gap-3 min-h-[180px]">
          <p className="eyebrow">Previous Project</p>
          {prevProject ? (
            <button
              type="button"
              onClick={() => onOpenProject(prevProject.slug)}
              className="group block text-left mt-1 focus-visible:outline-none"
              aria-label={`Open previous project: ${prevProject.title}`}
            >
              <h3 className="text-xl md:text-2xl font-medium tracking-tight text-foreground transition-colors duration-500 group-hover:text-white">
                {prevProject.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {prevProject.category}
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
                View Previous
              </span>
            </button>
          ) : (
            <div className="mt-1">
              <h3 className="text-xl md:text-2xl font-medium tracking-tight text-muted-foreground">
                First Project
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                This is the first project in the portfolio.
              </p>
            </div>
          )}
        </div>

        {/* Next Project */}
        <div className="bg-background p-6 md:p-10 flex flex-col gap-3 min-h-[180px] md:text-right md:items-end">
          <p className="eyebrow">Next Project</p>
          {nextProject ? (
            <button
              type="button"
              onClick={() => onOpenProject(nextProject.slug)}
              className="group block text-left md:text-right mt-1 focus-visible:outline-none"
              aria-label={`Open next project: ${nextProject.title}`}
            >
              <h3 className="text-xl md:text-2xl font-medium tracking-tight text-foreground transition-colors duration-500 group-hover:text-white">
                {nextProject.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {nextProject.category}
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                View Next
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </span>
            </button>
          ) : (
            <FadeIn>
              <div className="mt-1 md:text-right">
                <h3 className="text-xl md:text-2xl font-medium tracking-tight text-muted-foreground">
                  More Projects Coming Soon
                </h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-xs md:ml-auto">
                  Additional packaging work will be added here as it is
                  completed and photographed.
                </p>
              </div>
            </FadeIn>
          )}
        </div>
      </div>
    </section>
  );
}
