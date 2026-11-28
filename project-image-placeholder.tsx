"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type ProjectImagePlaceholderProps = {
  label?: string;
  aspect?: "video" | "square" | "portrait" | "wide";
  className?: string;
  caption?: string;
};

const aspectMap: Record<NonNullable<ProjectImagePlaceholderProps["aspect"]>, string> = {
  video: "aspect-[16/9]",
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  wide: "aspect-[21/9]",
};

/**
 * Placeholder for project imagery. Renders a clean, grid-texured panel reading
 * "Project Image Coming Soon" until the designer uploads real artwork.
 * No AI-generated imagery is ever used.
 */
export function ProjectImagePlaceholder({
  label = "Project Image Coming Soon",
  aspect = "video",
  className,
  caption,
}: ProjectImagePlaceholderProps) {
  const reduce = useReducedMotion();
  return (
    <figure className={cn("w-full", className)}>
      <div
        role="img"
        aria-label={label}
        className={cn(
          "relative w-full overflow-hidden border border-border bg-[#0F0F0F] placeholder-grid",
          aspectMap[aspect]
        )}
      >
        {/* Soft center content */}
        <div className="absolute inset-0 grid place-items-center p-6">
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-3 text-center"
          >
            <span
              aria-hidden
              className="grid place-items-center h-10 w-10 border border-white/15 text-white/40"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                className="h-5 w-5"
              >
                <rect x="3" y="3" width="18" height="18" rx="1" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="m21 15-5-5L5 21" />
              </svg>
            </span>
            <span className="text-[11px] md:text-xs tracking-[0.16em] text-muted-foreground">
              {label}
            </span>
          </motion.div>
        </div>
        {/* Corner ticks */}
        <span aria-hidden className="absolute top-3 left-3 h-2 w-2 border-t border-l border-white/20" />
        <span aria-hidden className="absolute top-3 right-3 h-2 w-2 border-t border-r border-white/20" />
        <span aria-hidden className="absolute bottom-3 left-3 h-2 w-2 border-b border-l border-white/20" />
        <span aria-hidden className="absolute bottom-3 right-3 h-2 w-2 border-b border-r border-white/20" />
      </div>
      {caption ? (
        <figcaption className="mt-3 text-xs text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
