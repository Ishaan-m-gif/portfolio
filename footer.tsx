"use client";

import { ArrowUp } from "lucide-react";
import { navItems, site } from "@/lib/site";

type FooterProps = {
  onNavigateHome: () => void;
};

export function Footer({ onNavigateHome }: FooterProps) {
  const year = new Date().getFullYear();

  const handleAnchor = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      role="contentinfo"
      className="mt-auto border-t border-border bg-background"
    >
      <div className="container-grid py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={onNavigateHome}
              className="group flex items-center gap-3 mb-4 focus-visible:outline-none"
              aria-label="Back to top"
            >
              <span
                aria-hidden
                className="grid place-items-center h-9 w-9 border border-white/20 text-[11px] font-semibold tracking-wider transition-colors duration-300 group-hover:bg-white group-hover:text-black"
              >
                IG
              </span>
              <span className="flex flex-col leading-tight text-left">
                <span className="text-base font-medium tracking-tight">
                  {site.name}
                </span>
                <span className="text-[10px] tracking-[0.14em] text-muted-foreground">
                  {site.role}
                </span>
              </span>
            </button>
          </div>

          {/* Nav */}
          <nav
            className="md:col-span-3 md:col-start-7"
            aria-label="Footer"
          >
            <p className="eyebrow mb-4">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => handleAnchor(item.href)}
                    className="link-underline text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="md:col-span-3">
            <p className="eyebrow mb-4">Direct</p>
            <ul className="space-y-2">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="link-underline text-sm text-muted-foreground hover:text-foreground transition-colors break-all"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {site.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline my-8 md:my-10" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="text-xs text-muted-foreground">
            © {year} {site.name}.
          </p>
          <p className="text-xs text-muted-foreground">
            {site.domain}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors self-start md:self-auto"
            aria-label="Back to top"
          >
            Back To Top
            <span
              aria-hidden
              className="grid place-items-center h-8 w-8 border border-border transition-all duration-300 group-hover:bg-white group-hover:text-black group-hover:border-white"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
