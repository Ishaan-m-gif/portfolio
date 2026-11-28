"use client";

import { FadeIn, RevealText } from "./animations";
import { FileDown, ExternalLink } from "lucide-react";

type ResumeProps = {
  onResume: () => void;
};

export function Resume({ onResume }: ResumeProps) {
  return (
    <section
      id="resume"
      aria-label="Resume"
      className="relative py-20 md:py-28 border-t border-border"
    >
      <div className="container-grid">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          <FadeIn className="md:col-span-3">
            <p className="eyebrow">(Resume)</p>
          </FadeIn>

          <div className="md:col-span-9">
            <RevealText
              as="h2"
              className="display-2 text-foreground mb-8"
              text="Resume."
            />

            <FadeIn delay={0.1}>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onResume}
                  className="group inline-flex items-center gap-2 h-12 px-6 bg-white text-black text-sm font-medium hover:bg-white/85 transition-colors duration-300"
                  aria-label="Download Resume as PDF"
                >
                  Download Resume
                  <FileDown
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                    aria-hidden
                  />
                </button>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 h-12 px-6 border border-border text-sm font-medium hover:border-white/40 hover:bg-white/[0.03] transition-colors duration-300"
                  aria-label="View Resume in a new tab"
                >
                  View Resume
                  <ExternalLink
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
