"use client";

import { FadeIn, RevealText } from "./animations";

export function About() {
  return (
    <section
      id="about"
      aria-label="About Ishaan Gupta"
      className="relative py-20 md:py-28 border-t border-border"
    >
      <div className="container-grid">
        {/* Section header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-10 md:mb-14">
          <FadeIn className="md:col-span-3">
            <p className="eyebrow">(About)</p>
          </FadeIn>
          <FadeIn className="md:col-span-9" delay={0.05}>
            <RevealText
              as="h2"
              className="display-3 text-foreground"
              text="Packaging Designer."
            />
          </FadeIn>
        </div>

        {/* Body — short, direct professional introduction */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          <FadeIn className="md:col-span-8 md:col-start-4 space-y-4" delay={0.1}>
            <p className="lead text-foreground">
              I Am Ishaan Gupta, A Packaging Designer Based In Bhilai,
              Chhattisgarh, With Eight Months Of Experience. I Focus On
              Packaging Design, Label Design, Dielines, And Print-Ready
              Artwork.
            </p>

            <p className="text-base text-muted-foreground leading-relaxed">
              I Work With CorelDRAW, Adobe Illustrator, Adobe Photoshop, And
              AI Tools To Create Clear And Practical Packaging Designs.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
