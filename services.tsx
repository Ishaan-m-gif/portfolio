"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FadeIn, RevealText } from "./animations";

const services = [
  {
    no: "01",
    title: "Packaging Design",
    description:
      "End-To-End Packaging Design From Structural Dieline To Print-Ready Artwork.",
    deliverables: ["Dieline", "Surface Artwork", "Print-Ready Files"],
  },
  {
    no: "02",
    title: "Label Design",
    description:
      "Label Artwork For Beverage, Food, Cosmetic, And Consumer Product Categories.",
    deliverables: ["Master Label", "Variant System", "Mockups"],
  },
  {
    no: "03",
    title: "Product Branding",
    description:
      "Brand Identity Systems For Product Lines — Wordmark, Typography, And Packaging Application.",
    deliverables: ["Identity System", "Application Rules", "Packaging Toolkit"],
  },
  {
    no: "04",
    title: "Logo Design",
    description:
      "Logos And Wordmarks Crafted For Print And Product Application.",
    deliverables: ["Vector Logo", "Construction Guide", "Clear-Space Rules"],
  },
  {
    no: "05",
    title: "Social Media Design",
    description:
      "Social Media Templates That Extend A Product Brand Into Feed And Story Formats.",
    deliverables: ["Feed Templates", "Story Templates", "Brand Assets"],
  },
];

export function Services() {
  return (
    <section
      id="services"
      aria-label="Services"
      className="relative py-20 md:py-28 border-t border-border"
    >
      <div className="container-grid">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-10 md:mb-14">
          <FadeIn className="md:col-span-3">
            <p className="eyebrow">(Services)</p>
          </FadeIn>
          <FadeIn className="md:col-span-9" delay={0.05}>
            <RevealText
              as="h2"
              className="display-3 text-foreground"
              text="Services."
            />
          </FadeIn>
        </div>

        <ul className="divide-y divide-border border-t border-b border-border">
          {services.map((service, i) => (
            <ServiceRow key={service.no} service={service} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function ServiceRow({
  service,
  index,
}: {
  service: (typeof services)[number];
  index: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.7, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 py-6 md:py-8"
    >
      <div className="md:col-span-1">
        <span className="text-xs text-muted-foreground tabular-nums">
          {service.no}
        </span>
      </div>
      <div className="md:col-span-4">
        <h3 className="text-2xl md:text-3xl font-medium tracking-tight text-foreground transition-transform duration-500 group-hover:translate-x-1">
          {service.title}
        </h3>
      </div>
      <div className="md:col-span-7">
        <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
          {service.description}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {service.deliverables.map((d) => (
            <li
              key={d}
              className="text-[11px] tracking-[0.12em] text-muted-foreground border border-border px-3 py-1.5"
            >
              {d}
            </li>
          ))}
        </ul>
      </div>
    </motion.li>
  );
}
