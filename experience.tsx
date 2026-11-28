"use client";

import { FadeIn, RevealText } from "./animations";

const timeline = [
  {
    period: "Present",
    title: "Independent Practice",
    org: "Packaging Design — Self-Initiated",
    body: "Building A Focused Packaging Practice Around Label Design, Dielines, And Print-Ready Artwork.",
    current: true,
  },
  {
    period: "Recent",
    title: "Packaging Design — Early Practice",
    org: "Eight Months",
    body: "Eight Months Of Focused Work Across Labels, Dielines, And Surface Artwork.",
    current: false,
  },
  {
    period: "Ongoing",
    title: "Building Toward A Studio",
    org: "Long-Term Goal",
    body: "Working Toward Founding An Independent Packaging Design Company.",
    current: false,
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      aria-label="Experience"
      className="relative py-20 md:py-28 border-t border-border"
    >
      <div className="container-grid">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-10 md:mb-14">
          <FadeIn className="md:col-span-3">
            <p className="eyebrow">(Experience)</p>
          </FadeIn>
          <FadeIn className="md:col-span-9" delay={0.05}>
            <RevealText
              as="h2"
              className="display-3 text-foreground"
              text="Experience."
            />
          </FadeIn>
        </div>

        <ol className="relative">
          {timeline.map((item, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <li className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 py-8 md:py-10 border-t border-border last:border-b">
                <div className="md:col-span-3">
                  <p className="eyebrow text-muted-foreground mb-2">
                    {item.period}
                  </p>
                  {item.current ? (
                    <span className="inline-flex items-center gap-2 text-xs text-foreground">
                      <span
                        aria-hidden
                        className="h-1.5 w-1.5 rounded-full bg-white animate-pulse"
                      />
                      Active
                    </span>
                  ) : null}
                </div>
                <div className="md:col-span-9">
                  <h3 className="text-2xl md:text-3xl font-medium tracking-tight text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {item.org}
                  </p>
                  <p className="text-base text-muted-foreground leading-relaxed max-w-3xl">
                    {item.body}
                  </p>
                </div>
              </li>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
