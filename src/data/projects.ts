export type ProjectVisibility = "public" | "family";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  status: string;
  visibility: ProjectVisibility;
  href?: string;
  repo?: string;
  accent: string;
};

export const projects: Project[] = [
  {
    slug: "charlenet",
    title: "Charlenet",
    subtitle: "Photography aesthetics evaluator",
    description:
      "Scores uploaded photos from 0-10 using a custom ML model. The public page explains the model and the planned hosted inference endpoint.",
    stack: ["ML", "Image upload", "Model service"],
    status: "Planned for self-hosting",
    visibility: "public",
    accent: "#2d6cdf"
  },
  {
    slug: "faangmula",
    title: "Faangmula.fyi",
    subtitle: "Company acronym generator",
    description:
      "A Go application currently on AWS Lambda and Amplify. It will move behind the same reverse proxy as a long-running container.",
    stack: ["Go", "Docker", "Caddy"],
    status: "Migration target",
    visibility: "public",
    href: "https://faangmula.fyi",
    accent: "#0f9f6e"
  },
  {
    slug: "zeak-tier-list",
    title: "Zeak Tier List",
    subtitle: "Private family photo project",
    description:
      "A password-protected tier list for family members, with private image serving from server storage.",
    stack: ["HTML/CSS port", "Private photos", "Family auth"],
    status: "Protected v1 included",
    visibility: "family",
    href: "/family/zeak",
    accent: "#c2410c"
  }
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
