"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  getNextProject,
  type Project,
  type ProjectSection,
} from "@/lib/projects";
import { FadeIn, RevealText } from "./animations";
import { ProjectImagePlaceholder } from "./project-image-placeholder";

type ProjectDetailProps = {
  project: Project;
  onBack: () => void;
  onOpenProject: (slug: string) => void;
};

const easing = [0.22, 1, 0.36, 1] as const;

export function ProjectDetail({
  project,
  onBack,
  onOpenProject,
}: ProjectDetailProps) {
  const reduce = useReducedMotion();
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: "auto", block: "start" });
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [project.slug]);

  const next = getNextProject(project.slug);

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
      <ProjectHero project={project} />

      {/* Overview */}
      <SectionBlock
        index="01"
        section={project.sections.overview}
        id="overview"
      />

      {/* Problem */}
      <SectionBlock
        index="02"
        section={project.sections.problem}
        id="problem"
        withImage
        imageAspect="wide"
        imageCaption="Problem framing — visual reference will appear here once uploaded."
      />

      {/* Research */}
      <SectionBlock
        index="03"
        section={project.sections.research}
        id="research"
      />

      {/* Design Process */}
      <SectionBlock
        index="04"
        section={project.sections.process}
        id="process"
        withImage
        imageAspect="video"
        imageCaption="Process artefacts — sketches, iterations, and final artwork will appear here."
      />

      {/* Dieline */}
      <SectionBlock
        index="05"
        section={project.sections.dieline}
        id="dieline"
        withImage
        imageAspect="portrait"
        imageCaption="Dieline flat — cut, fold, and bleed layers in their separate passes."
      />

      {/* Label Design */}
      <SectionBlock
        index="06"
        section={project.sections.label}
        id="label"
        withImage
        imageAspect="video"
        imageCaption="Label artwork — final vector file with hierarchy and regulatory copy."
      />

      {/* Packaging Mockups */}
      <SectionBlock
        index="07"
        section={project.sections.mockups}
        id="mockups"
        withImage
        imageAspect="video"
        imageCaption="Mockup render — artwork validated under realistic retail lighting."
      />

      {/* Gallery */}
      <GalleryBlock section={project.sections.gallery} />

      {/* Tools Used */}
      <ToolsBlock tools={project.tools} />

      {/* Outcome */}
      <SectionBlock
        index="10"
        section={project.sections.outcome}
        id="outcome"
      />

      {/* Next Project */}
      <NextProjectBlock
        title={next.title}
        category={next.category}
        index={next.index}
        onOpen={() => onOpenProject(next.slug)}
      />
    </motion.article>
  );
}

function ProjectHero({ project }: { project: Project }) {
  return (
    <header className="container-grid pt-12 md:pt-20 pb-20 md:pb-28">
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
          <p className="eyebrow mb-2">Year</p>
          <p className="text-sm text-foreground">{project.year}</p>
        </div>
        <div className="col-span-1 md:col-span-3 md:text-right">
          <p className="eyebrow mb-2">Case Study</p>
          <p className="text-sm text-foreground">Live Document</p>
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

      {/* Hero placeholder */}
      <FadeIn delay={0.15} className="mt-12 md:mt-16">
        <ProjectImagePlaceholder
          aspect="wide"
          label="Project Image Coming Soon"
          caption="Project hero image will appear here once artwork is uploaded."
        />
      </FadeIn>
    </header>
  );
}

function SectionBlock({
  index,
  section,
  id,
  withImage,
  imageAspect = "video",
  imageCaption,
}: {
  index: string;
  section: ProjectSection;
  id: string;
  withImage?: boolean;
  imageAspect?: "video" | "square" | "portrait" | "wide";
  imageCaption?: string;
}) {
  return (
    <section
      id={id}
      aria-label={section.heading}
      className="container-grid py-16 md:py-24 border-t border-border"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
        <FadeIn className="md:col-span-3">
          <p className="eyebrow text-muted-foreground mb-2">({index})</p>
          <h2 className="display-3 text-foreground">{section.heading}</h2>
        </FadeIn>

        <div className="md:col-span-9">
          <FadeIn delay={0.05}>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              {section.body}
            </p>
          </FadeIn>

          {withImage ? (
            <FadeIn delay={0.1} className="mt-10 md:mt-14">
              <ProjectImagePlaceholder
                aspect={imageAspect}
                caption={imageCaption}
              />
            </FadeIn>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function GalleryBlock({ section }: { section: ProjectSection }) {
  return (
    <section
      id="gallery"
      aria-label={section.heading}
      className="container-grid py-16 md:py-24 border-t border-border"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-10 md:mb-14">
        <FadeIn className="md:col-span-3">
          <p className="eyebrow text-muted-foreground mb-2">(08)</p>
          <h2 className="display-3 text-foreground">{section.heading}</h2>
        </FadeIn>
        <FadeIn className="md:col-span-9" delay={0.05}>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            {section.body}
          </p>
        </FadeIn>
      </div>

      <FadeIn delay={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <ProjectImagePlaceholder
            aspect="square"
            caption="Gallery image 01 — dieline flat."
          />
          <ProjectImagePlaceholder
            aspect="square"
            caption="Gallery image 02 — label artwork."
          />
          <ProjectImagePlaceholder
            aspect="video"
            caption="Gallery image 03 — mockup render."
          />
          <ProjectImagePlaceholder
            aspect="video"
            caption="Gallery image 04 — variant exploration."
          />
        </div>
      </FadeIn>
    </section>
  );
}

function ToolsBlock({ tools }: { tools: string[] }) {
  return (
    <section
      id="tools-used"
      aria-label="Tools Used"
      className="container-grid py-16 md:py-24 border-t border-border"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
        <FadeIn className="md:col-span-3">
          <p className="eyebrow text-muted-foreground mb-2">(09)</p>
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

function NextProjectBlock({
  title,
  category,
  index,
  onOpen,
}: {
  title: string;
  category: string;
  index: string;
  onOpen: () => void;
}) {
  return (
    <section
      aria-label="Next Project"
      className="container-grid py-16 md:py-24 border-t border-border"
    >
      <p className="eyebrow mb-6">Next Project</p>
      <button
        type="button"
        onClick={onOpen}
        className="group block w-full text-left"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-end">
          <div className="md:col-span-1">
            <span className="text-xs text-muted-foreground tabular-nums">
              {index}
            </span>
          </div>
          <div className="md:col-span-9">
            <h3 className="display-2 text-foreground transition-colors duration-500 group-hover:text-white">
              {title}
            </h3>
            <p className="mt-3 text-sm text-muted-foreground">{category}</p>
          </div>
          <div className="md:col-span-2 md:text-right">
            <span
              aria-hidden
              className="inline-grid place-items-center h-12 w-12 border border-border text-foreground transition-all duration-300 group-hover:bg-white group-hover:text-black group-hover:border-white"
            >
              <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </button>
    </section>
  );
}
