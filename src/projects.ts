export type Engineering = {
  groups: { title: string; items: string[] }[];
};

export type Project = {
  name: string;
  description: string;
  tags: string[];
  // Served from public/videos/, e.g. "/videos/autorepconnect.mp4"
  videoUrl?: string;
  posterUrl?: string;
  projectUrl?: string;
  githubUrl?: string;
  howItWorksUrl?: string;
  engineering?: Engineering;
};

const autoRepConnectGroups = [
  {
    title: "Security",
    items: [
      "Auth0 login with Authorization Code + PKCE",
      "API verifies token signature, issuer and audience",
      "User id comes only from the verified token",
      "Helmet headers, CORS locked to the app origin",
      "Parameterised SQL and Zod validation on every input",
    ],
  },
  {
    title: "Privacy and data",
    items: [
      "Public URLs use random ids, never the login id",
      "Rep email addresses are never exposed by the public API",
      "Email verification tokens are hashed, expiring and tied to one address",
    ],
  },
  {
    title: "Quality and delivery",
    items: [
      "GitHub Actions CI: typecheck, build, lint, tests and a weekly dependency audit",
      "Unit and regression tests on both frontend and backend",
      "Secrets kept out of the repo, with only .env.example committed",
      "Accessibility basics: skip link, labelled forms, live status messages",
    ],
  },
];

export const projects: Project[] = [
  {
    name: "AutoRepConnect",
    description:
      "Connects car buyers with sales reps for free. A full-stack demo with search, enquiries and secure sign-in.",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "TanStack Query",
      "Express",
      "PostgreSQL",
      "Auth0",
      "Vitest",
      "GitHub Actions",
    ],
    videoUrl: "/videos/autorepconnect.mp4",
    githubUrl: "https://github.com/crlzr/autorepconnect-ts",
    howItWorksUrl:
      "https://github.com/crlzr/autorepconnect-ts/blob/main/docs/how-it-works.md",
    engineering: {
      groups: autoRepConnectGroups,
    },
  },
  {
    name: "This portfolio",
    description:
      "This portfolio reflects how I approach development:  responsive design, accessibility and reliable, well-tested code.",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Vitest",
      "React Testing Library",
    ],
    githubUrl: "https://github.com/crlzr/portfolio",
  },
];
