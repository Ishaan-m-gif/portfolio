"use client";

import { FadeIn, RevealText, Stagger } from "./animations";

const skills = [
  { name: "Packaging Design", level: "Focused Practice" },
  { name: "Label Design", level: "Daily Discipline" },
  { name: "Dieline Creation", level: "Production-Ready" },
  { name: "Brand Identity", level: "Working Knowledge" },
  { name: "Print Preparation", level: "Print-Ready Output" },
  { name: "Typography", level: "Core Skill" },
  { name: "Color Theory", level: "Core Skill" },
];

export function Skills() {
  return (
    <section
      id="skills"
      aria-label="Skills"
      className="relative py-20 md:py-28 border-t border-border"
    >
      <div className="container-grid">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-10 md:mb-14">
          <FadeIn className="md:col-span-3">
            <p className="eyebrow">(Skills)</p>
          </FadeIn>
          <FadeIn className="md:col-span-9" delay={0.05}>
            <RevealText
              as="h2"
              className="display-3 text-foreground"
              text="Skills."
            />
          </FadeIn>
        </div>

        <Stagger
          className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0"
          stagger={0.06}
        >
          {skills.map((skill, i) => (
            <div
              key={skill.name}
              className="group flex items-center justify-between py-5 border-b border-border"
            >
              <div className="flex items-baseline gap-4">
                <span className="text-xs text-muted-foreground tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg md:text-xl font-medium tracking-tight text-foreground transition-transform duration-500 group-hover:translate-x-1">
                  {skill.name}
                </h3>
              </div>
              <span className="text-xs tracking-[0.12em] text-muted-foreground">
                {skill.level}
              </span>
            </div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
