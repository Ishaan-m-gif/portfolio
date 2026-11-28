"use client";

import { FadeIn, RevealText } from "./animations";

const toolGroups = [
  {
    group: "Design Software",
    items: [
      {
        name: "CorelDRAW",
        use: "Dielines, Structural Artwork, Print-Ready Layout.",
      },
      {
        name: "Adobe Illustrator",
        use: "Label Artwork, Typographic Systems, Vector Identity.",
      },
      {
        name: "Adobe Photoshop",
        use: "Mockups, Print Finishing, Image Preparation.",
      },
    ],
  },
  {
    group: "AI Tools",
    items: [
      {
        name: "ChatGPT",
        use: "Research, Naming Exploration, Copy Refinement.",
      },
      {
        name: "Other AI Tools",
        use: "Reference Generation, Ideation Support, Drafting.",
      },
    ],
  },
];

export function Tools() {
  return (
    <section
      id="tools"
      aria-label="Tools"
      className="relative py-20 md:py-28 border-t border-border"
    >
      <div className="container-grid">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-10 md:mb-14">
          <FadeIn className="md:col-span-3">
            <p className="eyebrow">(Tools)</p>
          </FadeIn>
          <FadeIn className="md:col-span-9" delay={0.05}>
            <RevealText
              as="h2"
              className="display-3 text-foreground"
              text="Software."
            />
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {toolGroups.map((group) => (
            <FadeIn key={group.group}>
              <div className="mb-6">
                <p className="eyebrow">{group.group}</p>
              </div>
              <ul className="divide-y divide-border border-t border-border">
                {group.items.map((tool) => (
                  <li
                    key={tool.name}
                    className="py-4 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
                  >
                    <h3 className="text-lg md:text-xl font-medium tracking-tight text-foreground sm:w-1/3 shrink-0">
                      {tool.name}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {tool.use}
                    </p>
                  </li>
                ))}
              </ul>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
