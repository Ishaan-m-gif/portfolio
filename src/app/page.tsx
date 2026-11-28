"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Navbar } from "@/components/portfolio/navbar";
import { Hero } from "@/components/portfolio/hero";
import { About } from "@/components/portfolio/about";
import { SelectedWork } from "@/components/portfolio/selected-work";
import { ProjectDetail } from "@/components/portfolio/project-detail";
import { LumaProjectDetail } from "@/components/portfolio/luma-project-detail";
import { Project02Detail } from "@/components/portfolio/project-02-detail";
import { Project03Detail } from "@/components/portfolio/project-03-detail";
import { Services } from "@/components/portfolio/services";
import { Process } from "@/components/portfolio/process";
import { Skills } from "@/components/portfolio/skills";
import { Tools } from "@/components/portfolio/tools";
import { Experience } from "@/components/portfolio/experience";
import { Resume } from "@/components/portfolio/resume";
import { Contact } from "@/components/portfolio/contact";
import { Footer } from "@/components/portfolio/footer";
import { getProjectBySlug, projects } from "@/lib/projects";

type View =
  | { kind: "home" }
  | { kind: "project"; slug: string };

const easing = [0.22, 1, 0.36, 1] as const;

export default function Home() {
  const [view, setView] = useState<View>({ kind: "home" });
  const didInit = useRef(false);

  const openProject = useCallback((slug: string) => {
    setView({ kind: "project", slug });
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const goHome = useCallback(() => {
    setView({ kind: "home" });
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  // Single effect: on first mount, hydrate view from URL hash; afterwards,
  // keep the URL hash in sync with the current view.
  useEffect(() => {
    if (!didInit.current) {
      didInit.current = true;
      const hash = window.location.hash;
      if (hash.startsWith("#work/")) {
        const slug = hash.replace("#work/", "");
        if (getProjectBySlug(slug)) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setView({ kind: "project", slug });
          return; // Skip sync this run — view will update on next render.
        }
      }
    }

    if (view.kind === "project") {
      window.history.replaceState(null, "", `#work/${view.slug}`);
    } else if (window.location.hash.startsWith("#work/")) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, [view]);

  // Keyboard: Escape exits project view.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && view.kind === "project") {
        goHome();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view, goHome]);

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const handleResume = () => {
    // Trigger direct PDF download.
    const a = document.createElement("a");
    a.href = "/resume.pdf";
    a.download = "Ishaan-Gupta-Resume.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const project = view.kind === "project" ? getProjectBySlug(view.slug) : null;
  const projectExists = view.kind === "project" && project;

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar
        onNavigateHome={goHome}
        isProjectView={view.kind === "project"}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {projectExists ? (
            <motion.div
              key={`project-${view.slug}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: easing }}
            >
              {project!.hasRealAssets && project!.assets ? (
                project!.slug === "project-02-label-design" ? (
                  <Project02Detail
                    project={project!}
                    onBack={goHome}
                    onOpenProject={openProject}
                  />
                ) : project!.slug === "project-03-packaging-design" ? (
                  <Project03Detail
                    project={project!}
                    onBack={goHome}
                    onOpenProject={openProject}
                  />
                ) : (
                  <LumaProjectDetail
                    project={project!}
                    onBack={goHome}
                    onOpenProject={openProject}
                  />
                )
              ) : (
                <ProjectDetail
                  project={project!}
                  onBack={goHome}
                  onOpenProject={openProject}
                />
              )}
            </motion.div>
          ) : (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: easing }}
            >
              <Hero
                onViewWork={() => scrollTo("#work")}
                onContact={() => scrollTo("#contact")}
                onResume={handleResume}
              />
              <About />
              <SelectedWork onOpenProject={openProject} />
              <Services />
              <Process />
              <Skills />
              <Tools />
              <Experience />
              <Resume onResume={handleResume} />
              <Contact />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer onNavigateHome={goHome} />
    </div>
  );
}
