/** A link on a project card: a live site, API docs, or source code. */
export type ProjectLink = {
  label: string;
  url: string;
  kind: "demo" | "code";
};

export type Project = {
  id: string;
  title: string;
  tagline: string;
  status: "completed" | "in-progress";
  stack: string[];
  /** Filter tabs this project appears under (lowercase): "salesforce", "web", "api". */
  categories: string[];
  highlights?: string[];
  /** Screenshot under public/, e.g. "projects/bandledger.jpg" (720×450). */
  image?: { src: string; alt: string };
  /** Shown under the buttons, e.g. that a free-tier demo is slow to wake. */
  note?: string;
  links: ProjectLink[];
};
