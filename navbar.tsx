"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems, site } from "@/lib/site";
import { cn } from "@/lib/utils";

type NavbarProps = {
  onNavigateHome: () => void;
  isProjectView: boolean;
};

export function Navbar({ onNavigateHome, isProjectView }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleAnchor = (href: string) => {
    setOpen(false);
    if (isProjectView) {
      onNavigateHome();
      // Home view mounts after the project exit animation completes.
      // Poll for the target element until it appears, then scroll.
      let attempts = 0;
      const tryScroll = () => {
        attempts += 1;
        const el = document.querySelector(href);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
          return;
        }
        if (attempts < 20) {
          setTimeout(tryScroll, 80);
        }
      };
      setTimeout(tryScroll, 400);
      return;
    }
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-border"
            : "bg-transparent border-b border-transparent"
        )}
      >
        <nav
          className="container-grid flex items-center justify-between h-16 md:h-20"
          aria-label="Primary"
        >
          <button
            type="button"
            onClick={onNavigateHome}
            className="group flex items-center gap-3 focus-visible:outline-none"
            aria-label="Go to top of page"
          >
            <span
              className="grid place-items-center h-8 w-8 md:h-9 md:w-9 border border-white/20 text-[11px] font-semibold tracking-wider transition-colors duration-300 group-hover:bg-white group-hover:text-black"
              aria-hidden
            >
              IG
            </span>
            <span className="hidden sm:flex flex-col leading-tight">
              <span className="text-sm font-medium tracking-tight">
                {site.name}
              </span>
              <span className="text-[10px] tracking-[0.14em] text-muted-foreground">
                {site.role}
              </span>
            </span>
          </button>

          <ul className="hidden lg:flex items-center gap-7" role="menubar">
            {navItems.map((item) => (
              <li key={item.href} role="none">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleAnchor(item.href)}
                  className="link-underline text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleAnchor("#contact")}
              className="hidden md:inline-flex items-center h-10 px-5 text-sm font-medium bg-white text-black hover:bg-white/85 transition-colors duration-300"
            >
              Start A Project
            </button>

            <button
              type="button"
              className="lg:hidden grid place-items-center h-10 w-10 border border-border text-foreground"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-background lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="container-grid flex items-center justify-between h-16 md:h-20">
              <span className="text-sm font-medium tracking-tight">
                {site.name}
              </span>
              <button
                type="button"
                className="grid place-items-center h-10 w-10 border border-border"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <motion.ul
              className="container-grid mt-8 flex flex-col gap-2"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
              }}
            >
              {navItems.map((item) => (
                <motion.li
                  key={item.href}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0 },
                  }}
                >
                  <button
                    type="button"
                    onClick={() => handleAnchor(item.href)}
                    className="w-full text-left py-4 border-b border-border text-2xl font-medium tracking-tight"
                  >
                    {item.label}
                  </button>
                </motion.li>
              ))}
              <motion.li
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0 },
                }}
                className="mt-6"
              >
                <button
                  type="button"
                  onClick={() => handleAnchor("#contact")}
                  className="w-full h-12 bg-white text-black font-medium"
                >
                  Start A Project
                </button>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
