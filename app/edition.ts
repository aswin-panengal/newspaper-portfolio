export type Project = {
  id: string;
  name: string;
  desk: string;
  headline: string;
  description: string;
  stack: string;
  image: { src: string; alt: string; caption: string };
  repository?: string;
  action?: { label: string; url: string };
  dispatch?: { headline: string; summary: string };
  paperclip?: boolean;
};

type Edition = {
  name: string;
  shortName: string;
  age: number;
  paper: string;
  location: string;
  timeZone: string;
  established: number;
  volume: string;
  issue: string;
  email: string;
  portrait: { src: string; alt: string };
  frontPageDeck: string;
  introduction: string;
  pullQuote: string;
  availability: string;
  story: { headline: string; subheadline: string; quoteCredit: string };
  seo: {
    description: string;
    socialImage: { src: string; alt: string; width: number; height: number };
  };
  profile: readonly string[];
  links: readonly { label: string; url: string }[];
  projects: readonly [Project, ...Project[]];
  experience: readonly {
    date: string;
    role: string;
    organization: string;
    detail: string;
  }[];
  education: readonly { year: string; detail: string }[];
  skills: readonly { name: string; tools: string }[];
};

// Start here when making your own edition. See README.md for the image and project fields.
export const edition: Edition = {
  // Masthead, portrait and front-page copy. The dateline uses an IANA time zone.
  name: "Aswin Panengal",
  shortName: "Aswin",
  age: 24,
  paper: "Aswin Panengal",
  location: "Kerala, India",
  timeZone: "Asia/Kolkata",
  established: 2026,
  volume: "I",
  issue: "001",
  email: "aswinpanengal@gmail.com",
  portrait: {
    src: "/images/aswin-lineup.webp",
    alt: "Staged portrait of Aswin Panengal in a jumpsuit marked 007, holding an Aswin name board with cuffed wrists",
  },
  frontPageDeck: "“Found guilty of turning ideas into software.”",
  introduction:
    "In Kerala, Aswin Panengal builds AI tools and full-stack applications. His projects span office automation and a drifting game inside VS Code.",
  pullQuote: "I build RAG pipelines and automate repetitive workflows.",
  availability: "Open for freelance projects",
  story: {
    headline: "The man behind the code",
    subheadline: "One developer. An unreasonable amount of curiosity.",
    quoteCredit: "Aswin Panengal, from his portfolio",
  },
  profile: [
    "Aswin studied computer applications at Calicut University and went on to complete his master’s at Pondicherry University. For his final-year project, ResumeLens, he used semantic search to match résumés to job descriptions and generative AI to give students feedback before they apply.",
    "At JAKS & Associates in Kochi, he took an internal workflow from requirements to deployment with Python, Django and MySQL. In his independent work, he uses TypeScript and Next.js for interfaces and tools like LangGraph and FastAPI to build the systems behind them.",
  ],
  links: [
    { label: "GitHub", url: "https://github.com/aswin-panengal" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/aswinpanengal/" },
    { label: "Instagram", url: "https://www.instagram.com/aswinpanengal/" },
  ],
  // The first project is featured on the front page and leads Selected Work.
  // Use unique IDs such as "my-project". Dispatch copy and project links are optional.
  projects: [
    {
      id: "drift-68",
      name: "Drift 68",
      desk: "From the arcade",
      headline: "A developer brings drifting to the code editor",
      description:
        "Drift 68 brings 3D racing to VS Code. Drive untimed, chase a lap record offline, or race a friend online.",
      stack: "TypeScript · VS Code Extension API · WebGL",
      dispatch: {
        headline: "Drift 68 takes a corner",
        summary: "A racing break, right inside VS Code.",
      },
      image: {
        src: "/images/drift.webp",
        alt: "A yellow car sliding around a bend in Drift 68",
        caption: "Drift 68 in motion, from the game’s title screen.",
      },
      repository: "https://github.com/aswin-panengal/drift-68",
      action: {
        label: "Get the VS Code release",
        url: "https://github.com/aswin-panengal/drift-68/releases/latest",
      },
    },
    {
      id: "smartops",
      name: "SmartOps",
      desk: "Applied AI",
      headline: "One desk for spreadsheets and PDFs",
      description:
        "SmartOps uses LangGraph to send CSV questions to a Pandas calculation engine and PDF questions to semantic search. Each workspace keeps its documents and conversation separate.",
      stack: "Next.js · FastAPI · LangGraph · Pandas · Qdrant",
      paperclip: true,
      image: {
        src: "/images/smartops.webp",
        alt: "A paper ledger and a stack of typed reports under a desk lamp",
        caption: "Editorial cover for SmartOps.",
      },
      repository: "https://github.com/aswin-panengal/SmartOps",
      action: {
        label: "Open the live app",
        url: "https://smart-ops-eight.vercel.app/",
      },
    },
    {
      id: "resumelens",
      name: "ResumeLens",
      desk: "University placements",
      headline: "A closer read of the résumé",
      description:
        "A placement platform that ranks résumés by how closely they match a job description. Students can get feedback on their applications, and placement teams can query candidate documents.",
      stack: "Python · Django · Sentence Transformers · ChromaDB · Gemini",
      image: {
        src: "/images/resumelens.webp",
        alt: "A brass magnifying glass enlarging the lines on a résumé",
        caption: "Editorial cover for ResumeLens.",
      },
      repository: "https://github.com/aswin-panengal/ResumeLens",
      action: {
        label: "Watch the demo",
        url: "https://www.loom.com/share/edaf4624a1364f6f98a20c7f1ce7cb69",
      },
    },
  ],
  experience: [
    {
      date: "Aug. 2026 — Present",
      role: "Software Developer & AI Intern",
      organization: "JAKS & Associates · Kochi",
      detail:
        "Gathered requirements and shipped a Django/MySQL workflow app to a VPS. The team estimated monthly processing fell from 60 hours to 10 minutes.",
    },
    {
      date: "Ongoing",
      role: "Freelance Web Developer",
      organization: "Independent client work",
      detail: "Builds and delivers websites for clients.",
    },
    {
      date: "Sept. 2023 — Mar. 2024",
      role: "Data Science Intern",
      organization: "AI Variant · Remote",
      detail: "Completed a six-month internship in data science.",
    },
  ],
  education: [
    { year: "2026", detail: "MCA · Pondicherry University" },
    { year: "2023", detail: "BCA · Calicut University" },
    { year: "NPTEL", detail: "Foundations of R Software · Elite certificate" },
  ],
  skills: [
    {
      name: "AI & retrieval",
      tools: "RAG, LLMs, LangChain, LangGraph, Sentence Transformers, RAGAS",
    },
    {
      name: "Web & APIs",
      tools:
        "Python, TypeScript, React, Next.js, Tailwind CSS, Django, FastAPI",
    },
    {
      name: "Data & delivery",
      tools:
        "PostgreSQL, MySQL, Qdrant, ChromaDB, Pandas, scikit-learn, Docker, Git, Playwright",
    },
  ],
  // Browser sharing cards use this image and description.
  seo: {
    description:
      "An independent digital newspaper featuring Aswin Panengal’s work in AI, full-stack development, and creative software.",
    socialImage: {
      src: "/images/edition-social.jpg",
      alt: "Aswin Panengal on the front page of his Independent Portfolio Edition",
      width: 1200,
      height: 630,
    },
  },
};

// The printed intro and the live front page share the same featured story.
export const [featuredProject, ...otherProjects] = edition.projects;
export const frontPageDispatch = featuredProject.dispatch ?? {
  headline: featuredProject.headline,
  summary: featuredProject.description,
};
