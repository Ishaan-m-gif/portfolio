"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, FileDown, Mail } from "lucide-react";
import { site } from "@/lib/site";

type HeroProps = {
  onViewWork: () => void;
  onContact: () => void;
  onResume: () => void;
};

const easing = [0.22, 1, 0.36, 1] as const;

export function Hero({ onViewWork, onContact, onResume }: HeroProps) {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.08, delayChildren: 0.2 } },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easing } },
  };

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative min-h-screen flex flex-col justify-end pb-12 md:pb-20 pt-28 md:pt-32"
    >
      {/* Top metadata row */}
      <div className="container-grid">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 md:grid-cols-12 gap-4 md:gap-6 mb-10 md:mb-16 items-start"
        >
          <motion.div variants={item} className="col-span-2 md:col-span-3">
            <p className="eyebrow mb-2">Currently</p>
            <p className="text-sm text-foreground">
              Available For Hire &amp; Freelance
            </p>
          </motion.div>
          <motion.div variants={item} className="col-span-1 md:col-span-3">
            <p className="eyebrow mb-2">Based In</p>
            <p className="text-sm text-foreground">{site.location}</p>
          </motion.div>
          <motion.div variants={item} className="col-span-1 md:col-span-3">
            <p className="eyebrow mb-2">Focus</p>
            <p className="text-sm text-foreground">
              Packaging · Labels · Dielines
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          className="hairline mb-10 md:mb-16"
          variants={item}
          initial="hidden"
          animate="show"
        />
      </div>

      {/* Centered portrait — larger, horizontally centered */}
      <div className="container-grid mb-8 md:mb-12">
        <motion.figure
          initial={reduce ? false : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: easing, delay: 0.4 }}
          className="relative mx-auto w-48 sm:w-64 md:w-80 lg:w-96 aspect-[3/4] overflow-hidden border border-white/12 bg-[#0F0F0F] transition-colors duration-500 hover:border-white/30"
        >
          <Image
            src="/profile/ishaan-gupta.jpg"
            alt="Portrait of Ishaan Gupta, Packaging Designer"
            fill
            sizes="(max-width: 640px) 192px, (max-width: 768px) 256px, (max-width: 1024px) 320px, 384px"
            className="object-cover object-center"
            priority
          />
        </motion.figure>
      </div>

      {/* Headline */}
      <div className="container-grid">
        <motion.h1
          variants={container}
          initial="hidden"
          animate="show"
          className="display-1 text-foreground"
          aria-label={site.headline}
        >
          <span className="sr-only">{site.headline}</span>
          <span aria-hidden className="block">
            {["Packaging", "Designer"].map((word, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span
                  variants={item}
                  className="block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
            <span className="block overflow-hidden">
              <motion.span variants={item} className="block text-muted-foreground">
                Crafting Products
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span variants={item} className="block text-muted-foreground">
                That Stand Out.
              </motion.span>
            </span>
          </span>
        </motion.h1>
      </div>

      {/* Sub row */}
      <div className="container-grid mt-10 md:mt-16">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-end"
        >
          <motion.p
            variants={item}
            className="md:col-span-5 lg:col-span-4 lead text-muted-foreground"
          >
            Available For Hire &amp; Freelance.
          </motion.p>

          <motion.div
            variants={item}
            className="md:col-span-7 lg:col-span-8 flex flex-wrap items-center gap-3 md:justify-end"
          >
            <button
              type="button"
              onClick={onViewWork}
              className="group inline-flex items-center gap-2 h-12 px-6 bg-white text-black text-sm font-medium hover:bg-white/85 transition-colors duration-300"
            >
              View My Work
              <ArrowDown
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden
              />
            </button>
            <button
              type="button"
              onClick={onResume}
              className="group inline-flex items-center gap-2 h-12 px-6 border border-border text-sm font-medium hover:border-white/40 hover:bg-white/[0.03] transition-colors duration-300"
            >
              Download Resume
              <FileDown
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden
              />
            </button>
            <button
              type="button"
              onClick={onContact}
              className="group inline-flex items-center gap-2 h-12 px-6 border border-border text-sm font-medium hover:border-white/40 hover:bg-white/[0.03] transition-colors duration-300"
            >
              Contact Me
              <Mail
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
                aria-hidden
              />
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="container-grid mt-16 md:mt-24 flex items-center justify-between"
      >
        <p className="eyebrow">Scroll To Explore</p>
        <motion.div
          animate={reduce ? {} : { y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex items-center gap-2 text-muted-foreground"
          aria-hidden
        >
          <span className="h-px w-10 bg-current" />
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
