"use client";

import { FadeIn, RevealText } from "./animations";

const steps = [
  {
    no: "01",
    title: "Brief & Discovery",
    body: "Every Engagement Begins With A Written Brief Covering Product, Audience, Retail Context, And Production Constraints.",
  },
  {
    no: "02",
    title: "Research & Reference",
    body: "A Short Research Phase Surveys Competing Work, Regulatory Requirements, And Reference From Adjacent Categories.",
  },
  {
    no: "03",
    title: "Dieline & Structure",
    body: "Before Surface Artwork, The Structure Is Signed Off. Dielines Are Drawn With Separate Cut, Fold, Glue, And Bleed Layers.",
  },
  {
    no: "04",
    title: "Artwork & Typography",
    body: "Surface Artwork Is Built On Top Of The Approved Structure. Typographic Hierarchy And Brand Mark Placement Are Resolved In Vector Software.",
  },
  {
    no: "05",
    title: "Mockup & Validation",
    body: "Artwork Is Validated Against The Assembled Pack Under Realistic Lighting. Mockups Serve As The Primary Review Artifact.",
  },
  {
    no: "06",
    title: "Print-Ready Handover",
    body: "The Engagement Closes With A Print-Ready Artwork Package — Vector Files, Dielines, Mockups, And A Short Specification Document.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      aria-label="Design Process"
      className="relative py-20 md:py-28 border-t border-border"
    >
      <div className="container-grid">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-10 md:mb-14">
          <FadeIn className="md:col-span-3">
            <p className="eyebrow">(Process)</p>
          </FadeIn>
          <FadeIn className="md:col-span-9" delay={0.05}>
            <RevealText
              as="h2"
              className="display-3 text-foreground"
              text="Design Process."
            />
          </FadeIn>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border">
          {steps.map((step) => (
            <li
              key={step.no}
              className="bg-background p-5 md:p-8 flex flex-col gap-3 min-h-[160px]"
            >
              <span className="text-xs text-muted-foreground tabular-nums tracking-wider">
                {step.no}
              </span>
              <h3 className="text-xl md:text-2xl font-medium tracking-tight text-foreground mt-1">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
