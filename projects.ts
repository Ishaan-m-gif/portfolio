export type ProjectSection = {
  heading: string;
  body: string;
};

/**
 * A real, uploaded asset. `src` is the public URL of the designer's actual
 * artwork — never AI-generated, never stock. `alt` describes the asset for
 * accessibility and SEO. `aspect` is the intrinsic image aspect ratio, used to
 * reserve layout space and avoid CLS.
 */
export type ProjectImage = {
  src: string;
  alt: string;
  label: string;
  caption?: string;
  aspect: "square" | "portrait" | "video" | "wide";
};

/**
 * Real artwork for a project. When present, the project detail view renders
 * these uploaded assets instead of the placeholder panels.
 */
export type ProjectAssets = {
  /** Hero / cover image used in the Selected Work list and project hero. */
  hero: ProjectImage;
  /** Ordered gallery of all uploaded assets for the project. */
  gallery: ProjectImage[];
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  tools: string[];
  /**
   * When true, this project has real uploaded artwork attached via `assets`.
   * When false, the project is a structural template using placeholder panels.
   */
  hasRealAssets: boolean;
  assets?: ProjectAssets;
  sections: {
    overview: ProjectSection;
    problem: ProjectSection;
    research: ProjectSection;
    process: ProjectSection;
    dieline: ProjectSection;
    label: ProjectSection;
    mockups: ProjectSection;
    gallery: ProjectSection;
    outcome: ProjectSection;
  };
};

/**
 * Reusable project system.
 *
 * The first entry — LUMA — is a real design project backed by the designer's
 * own uploaded artwork (`hasRealAssets: true`). All five assets are used as
 * provided; no AI-generated or stock imagery is substituted.
 *
 * The remaining entries are structural templates demonstrating the layout of a
 * project case study. Their image areas render the placeholder "Project Image
 * Coming Soon" until the designer uploads their own artwork. No client names,
 * dates, or outcomes have been fabricated for the templates.
 */
export const projects: Project[] = [
  {
    slug: "luma-premium-nourishing-shampoo",
    index: "01",
    title: "LUMA — Premium Nourishing Shampoo",
    category: "Packaging Design",
    year: "—",
    summary:
      "A Premium Nourishing Shampoo Packaging Concept Built Around A Black And Gold Visual Direction — Covering The Brand Mark, Bottle Label, Outer Carton, And Print-Ready Dieline.",
    tools: ["CorelDRAW", "Adobe Illustrator", "Adobe Photoshop", "AI Tools"],
    hasRealAssets: true,
    assets: {
      hero: {
        src: "/projects/luma/01-final-mockup.jpg",
        alt: "LUMA Premium Nourishing Shampoo final packaging mockup — dark amber bottle with gold pump and matching black box on a marble surface",
        label: "Final Packaging Mockup",
        caption:
          "Final packaging mockup — bottle label and carton presented together on a marble surface.",
        aspect: "portrait",
      },
      gallery: [
        {
          src: "/projects/luma/01-final-mockup.jpg",
          alt: "LUMA Premium Nourishing Shampoo final packaging mockup with bottle, box, and natural ingredients on a marble surface",
          label: "Final Packaging Mockup",
          caption:
            "The final packaging mockup brings the bottle label and outer carton together with the brand's ingredient story.",
          aspect: "portrait",
        },
        {
          src: "/projects/luma/02-logo-dark.jpg",
          alt: "LUMA logo on a solid black background — floral emblem with the LUMA wordmark in white",
          label: "LUMA Logo — Dark Version",
          caption:
            "Dark version of the LUMA brand mark, intended for application on the carton and bottle label.",
          aspect: "square",
        },
        {
          src: "/projects/luma/03-logo-light.jpg",
          alt: "LUMA logo on a clean white background — floral emblem with the LUMA wordmark in black",
          label: "LUMA Logo — Light Version",
          caption:
            "Light version of the LUMA brand mark, used on light surfaces and supporting applications.",
          aspect: "square",
        },
        {
          src: "/projects/luma/04-dieline.jpg",
          alt: "LUMA shampoo carton packaging dieline — unfolded flat technical layout showing front, side, back, and top panels with cut and fold structure",
          label: "Packaging Dieline",
          caption:
            "The dieline translates the visual identity into a structured carton layout — front, side, and supporting information panels on a single flat artwork.",
          aspect: "video",
        },
        {
          src: "/projects/luma/05-detail-presentation.jpg",
          alt: "LUMA detailed product presentation — bottle and box with promotional copy highlighting deep nourishment with argan oil and keratin",
          label: "Packaging Detail & Product Presentation",
          caption:
            "Supporting presentation design showing how the visual language, product benefits, and brand elements work together.",
          aspect: "portrait",
        },
      ],
    },
    sections: {
      overview: {
        heading: "Project Introduction",
        body: "LUMA Is A Premium Nourishing Shampoo Packaging Concept Built Around A Black And Gold Visual Direction. The Project Covers The Brand Mark, Bottle Label, Outer Carton, And Print-Ready Dieline.",
      },
      problem: {
        heading: "Packaging Scope",
        body: "The Packaging Covers Two Surfaces Working As A System — A Shampoo Outer Carton And A Bottle Label. Together They Read As One Product At Retail.",
      },
      research: {
        heading: "Design Approach",
        body: "The Visual Direction Uses A Black And Gold Palette To Create A Premium Product Presence. The LUMA Identity Pairs A Floral-Inspired Symbol With A Minimal Wordmark That Works Across Both Packaging Surfaces.",
      },
      process: {
        heading: "Brand Mark",
        body: "Two Logo Applications Were Developed For Flexibility Across Dark And Light Backgrounds. The Dark Version Sits On The Carton And Bottle Label; The Light Version Supports Lighter Surfaces.",
      },
      dieline: {
        heading: "Packaging Dieline",
        body: "The Dieline Translates The Visual Identity Into A Structured Carton Layout. The Front Panel Carries The Brand Mark And Product Name, With Benefits, Ingredients, And Sourcing Information Distributed Across The Side And Back Panels.",
      },
      label: {
        heading: "Packaging Details",
        body: "The Detail View Shows The Bottle And Carton In Context With The Ingredient Story And Benefit-Led Copy, Confirming That The Hierarchy Holds Up In The Final Presentation.",
      },
      mockups: {
        heading: "Final Design Gallery",
        body: "The Gallery Collects All Five Project Assets — The Final Mockup, Both Logo Versions, The Dieline, And The Detailed Presentation. Open Any Image In The Lightbox To View It At Full Fidelity.",
      },
      gallery: {
        heading: "Final Design Gallery",
        body: "The Complete Set Of Uploaded Artwork For The LUMA Project, Presented In Review Order: Final Mockup, Brand Mark, Dieline, And Detail Presentation.",
      },
      outcome: {
        heading: "Project Summary",
        body: "LUMA Demonstrates A Complete Packaging Workflow On A Single Product — Brand Mark, Carton And Bottle Label, Print-Ready Dieline, And Final Presentation.",
      },
    },
  },
  {
    slug: "project-02-label-design",
    index: "02",
    title: "Project 02 — Label Design",
    category: "Label Design",
    year: "—",
    summary:
      "A Label Design Project Focused On Creating A Clear, Visually Distinctive, And Production-Aware Packaging Presentation — Covering The Final Mockup, The Flat Label Artwork, And Supporting Design Details.",
    tools: ["CorelDRAW", "Adobe Illustrator", "Adobe Photoshop", "AI Tools"],
    hasRealAssets: true,
    assets: {
      hero: {
        src: "/projects/project-02-label-design/01-final-mockup.jpg",
        alt: "Final packaging mockup for a coffee product — a slim can surrounded by splashing coffee, ice cubes, and roasted coffee beans on a warm two-tone background",
        label: "Final Packaging Mockup",
        caption:
          "The final packaging mockup presents the product in a realistic retail context with the label artwork applied to the primary pack.",
        aspect: "portrait",
      },
      gallery: [
        {
          src: "/projects/project-02-label-design/01-final-mockup.jpg",
          alt: "Final packaging mockup showing a coffee can with splash, ice, and coffee beans, with the headline copy visible alongside the pack",
          label: "Final Packaging Mockup",
          caption:
            "The final mockup shows the label artwork applied to the pack, surrounded by ingredients and splash elements that reinforce the product story.",
          aspect: "portrait",
        },
        {
          src: "/projects/project-02-label-design/02-label-design.jpg",
          alt: "Flat label design artwork for a coffee product — a three-panel layout with a dark centre panel carrying the product name and a vintage coffee cup illustration, flanked by cream panels carrying ingredients and commercial information",
          label: "Label Design",
          caption:
            "The flat label artwork shows the full three-panel layout — centre brand panel, ingredients panel, and commercial information panel — as a single print-ready artwork.",
          aspect: "wide",
        },
        {
          src: "/projects/project-02-label-design/03-detail.jpg",
          alt: "Design detail showing two coffee cans — one upright and one on its side — presenting the front label and the side information panel together on a warm surface with coffee beans",
          label: "Design Details",
          caption:
            "The detail view shows the front and side of the pack together, confirming that the label hierarchy holds across both the brand panel and the information panel.",
          aspect: "wide",
        },
      ],
    },
    sections: {
      overview: {
        heading: "Project Introduction",
        body: "A Label Design Project Focused On Creating A Clear, Visually Distinctive, And Production-Aware Packaging Presentation. The Work Covers The Final Mockup, The Flat Label Artwork, And Supporting Design Details.",
      },
      problem: {
        heading: "Final Packaging Mockup",
        body: "The Final Packaging Mockup Presents The Label Artwork Applied To The Primary Pack In A Realistic Setting, Confirming How The Brand Panel And Supporting Copy Read Together At Retail Scale.",
      },
      research: {
        heading: "Design Approach",
        body: "The Label Uses A Dark Central Panel For The Product Name And Illustration, Flanked By Lighter Panels For Ingredients And Commercial Information. This Separation Gives The Brand Panel Shelf Presence While Keeping Detail Copy Legible.",
      },
      process: {
        heading: "Label Design",
        body: "The Flat Label Artwork Shows The Complete Three-Panel Layout As A Single Print-Ready File. The Centre Panel Carries The Product Name And Illustration; The Side Panels Carry Ingredients, Claims, And Commercial Information.",
      },
      dieline: {
        heading: "Design Details",
        body: "The Detail View Shows The Label Applied To The Pack From Two Angles — Front And Side — Confirming That The Hierarchy Holds Across Both The Brand Panel And The Information Panel.",
      },
      label: {
        heading: "Label Design",
        body: "The Label Artwork Is Presented As Uploaded. Open It In The Lightbox To View The Typography, Illustration, And Information Layout At Full Fidelity.",
      },
      mockups: {
        heading: "Final Design Gallery",
        body: "The Gallery Collects The Final Packaging Mockup, The Flat Label Artwork, And The Design Detail Into A Single Visual Record.",
      },
      gallery: {
        heading: "Final Design Gallery",
        body: "The Complete Set Of Uploaded Artwork For This Project: Final Mockup, Flat Label Artwork, And Supporting Design Detail.",
      },
      outcome: {
        heading: "Project Summary",
        body: "This Project Demonstrates A Label Design Workflow On A Single Product — Final Mockup, Flat Label Artwork, And Supporting Detail.",
      },
    },
  },
  {
    slug: "project-03-packaging-design",
    index: "03",
    title: "Project 03 — Packaging Design",
    category: "Packaging Design · Label Design",
    year: "—",
    summary:
      "A Packaging Design Project Focused On Developing A Clear And Visually Distinctive Label System And Presenting It Through A Refined Final Product Mockup.",
    tools: ["CorelDRAW", "Adobe Illustrator", "Adobe Photoshop", "AI Tools"],
    hasRealAssets: true,
    assets: {
      hero: {
        src: "/projects/project-03-packaging-design/01-final-mockup.jpg",
        alt: "Final packaging mockup for FRESH DROP orange juice — a clear glass bottle filled with orange juice on a dark wet surface, flanked by whole and halved oranges with green leaves",
        label: "Final Packaging Mockup",
        caption:
          "The final packaging mockup presents the label artwork applied to the bottle in a realistic setting with the product's ingredient cues.",
        aspect: "portrait",
      },
      gallery: [
        {
          src: "/projects/project-03-packaging-design/01-final-mockup.jpg",
          alt: "Final packaging mockup showing the FRESH DROP orange juice bottle with oranges and leaves arranged around it on a dark surface",
          label: "Final Packaging Mockup",
          caption:
            "The final mockup shows the label artwork applied to the bottle, surrounded by the fresh fruit cues that reinforce the product story.",
          aspect: "portrait",
        },
        {
          src: "/projects/project-03-packaging-design/02-label-design.jpg",
          alt: "Flat label design artwork for FRESH DROP orange juice — a vertical label with the brand name in bold white caps, a tagline, an orange illustration with juice splash, a 500 ML volume badge, and a 100% orange juice callout",
          label: "Label Design",
          caption:
            "The flat label artwork shows the complete layout — brand name, tagline, product illustration, volume, and content claim — as a single print-ready artwork.",
          aspect: "portrait",
        },
      ],
    },
    sections: {
      overview: {
        heading: "Project Introduction",
        body: "A Packaging Design Project Focused On Developing A Clear And Visually Distinctive Label System And Presenting It Through A Refined Final Product Mockup.",
      },
      problem: {
        heading: "Final Packaging Mockup",
        body: "The Final Packaging Mockup Presents The Label Artwork Applied To The Bottle In A Realistic Setting, Confirming How The Brand Name, Illustration, And Supporting Copy Read Together At Retail Scale.",
      },
      research: {
        heading: "Design Approach",
        body: "The Label Uses A Dark Ground To Carry The Brand Name In Bold White Capitals, With A Vibrant Orange Illustration Providing The Appetite Cue. Volume And Content Claims Sit In Dedicated Orange Badges As Secondary Information.",
      },
      process: {
        heading: "Label Design",
        body: "The Flat Label Artwork Shows The Complete Layout As A Single Print-Ready File: Brand Name, Tagline, Central Orange Illustration, And A Lower Zone For The Product Descriptor, Volume, And Content Claim.",
      },
      dieline: {
        heading: "Label Design",
        body: "The Label Artwork Is Presented As Uploaded. Open It In The Lightbox To View The Typography, Illustration, And Information Layout At Full Fidelity.",
      },
      label: {
        heading: "Label Design",
        body: "The Label Artwork Is Presented As Uploaded. Open It In The Lightbox To View The Typography, Illustration, And Information Layout At Full Fidelity.",
      },
      mockups: {
        heading: "Final Design Gallery",
        body: "The Gallery Collects The Final Packaging Mockup And The Flat Label Artwork Into A Single Visual Record.",
      },
      gallery: {
        heading: "Final Design Gallery",
        body: "The Complete Set Of Uploaded Artwork For This Project: Final Mockup And Flat Label Artwork.",
      },
      outcome: {
        heading: "Project Summary",
        body: "This Project Demonstrates A Packaging Design Workflow On A Single Product — Label Artwork And Final Pack Presentation.",
      },
    },
  },
];

export const getProjectBySlug = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const getNextProject = (slug: string) => {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return projects[0];
  return projects[(idx + 1) % projects.length];
};

/**
 * Returns the previous real-asset project (hasRealAssets === true) strictly
 * before the given slug in the projects array, or null if there is none.
 *
 * Used for the "Previous Project" navigation link at the bottom of a real
 * project case study.
 */
export const getPrevRealProject = (slug: string): Project | null => {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx <= 0) return null;
  for (let i = idx - 1; i >= 0; i--) {
    if (projects[i].hasRealAssets) return projects[i];
  }
  return null;
};

/**
 * Returns the next real-asset project (hasRealAssets === true) strictly after
 * the given slug in the projects array, or null if there is none.
 *
 * Used for the "Next Project" navigation link at the bottom of a real project
 * case study. When null, the UI renders "More Projects Coming Soon".
 */
export const getNextRealProject = (slug: string): Project | null => {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return null;
  for (let i = idx + 1; i < projects.length; i++) {
    if (projects[i].hasRealAssets) return projects[i];
  }
  return null;
};
