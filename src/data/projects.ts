import type { Project } from "../types/Project";

/** In display order: the strongest, most recent work first. */
export const projects: Project[] = [
  {
    id: "bandledger",
    title: "BandLedger",
    tagline: "Gig money for bandleaders, church music teams and event planners: who owes what, and who's been paid.",
    status: "in-progress",
    stack: ["ASP.NET Core", "Entity Framework Core", "Azure SQL", "Angular", "Stripe", "Paystack", "Azure", "GitHub Actions"],
    categories: ["web", "api"],
    highlights: [
      "Live with pilot users: client payments, player payouts, expenses and PDF statements",
      "Each team's data isolated by global query filters; another team's records return 404",
      "Money is derived, never typed; voided not deleted, audited, never summed across ₦, C$ and US$"
    ],
    image: { src: "projects/bandledger.jpg", alt: "BandLedger home page: every gig and service, settled; everyone paid" },
    note: "The code is private because it's a live product. I'm happy to walk through it in an interview.",
    links: [
      { label: "Live site", url: "https://bandledgerapp.com", kind: "demo" }
    ]
  },
  {
    id: "advisorflow-crm",
    title: "AdvisorFlow CRM",
    tagline: "Advisory CRM on Salesforce, with an ASP.NET Core API and an Angular app.",
    status: "in-progress",
    stack: [
      "Salesforce",
      "Apex",
      "Flow",
      "LWC",
      "SOQL",
      "ASP.NET Core",
      "Angular",
      "Microsoft Entra ID",
      "Azure",
      "GitHub Actions"
    ],
    categories: ["salesforce", "web", "api"],
    highlights: [
      "A stage change in the app triggers a Salesforce Flow; Apex tests incl. bulk",
      "Microsoft Entra sign-in: only Advisors can edit, and every edit is audited",
      "CI runs all Apex tests as a least-privilege user before each Azure deploy"
    ],
    image: { src: "projects/advisorflow.jpg", alt: "AdvisorFlow household view with members, an opportunity and an automatic follow-up" },
    note: "Opens view-only, no sign-in needed. The first load can take about 15 seconds.",
    links: [
      { label: "Live demo", url: "https://zealous-pebble-02abce610.4.azurestaticapps.net", kind: "demo" },
      { label: "Web code", url: "https://github.com/eeluwole1/advisorflow-web", kind: "code" },
      { label: "API code", url: "https://github.com/eeluwole1/advisorflow-api", kind: "code" }
    ]
  },
  {
    id: "royalwolesax-web",
    title: "Royal WoleSax Website",
    tagline: "Full-stack platform for the Royal WoleSax brand: Next.js and a custom Node.js API.",
    status: "completed",
    stack: ["Next.js", "TypeScript", "TailwindCSS", "Node.js", "Express", "PostgreSQL"],
    categories: ["web"],
    highlights: [
      "Next.js front end with a responsive design for desktop and mobile",
      "Custom Node.js/Express API (private) handles bookings, RSVP tickets and events",
      "JWT-authenticated admin access on the API, backed by PostgreSQL (Neon)"
    ],
    image: { src: "projects/royalwolesax.jpg", alt: "Royal WoleSax home page with a saxophonist on stage" },
    links: [
      { label: "Live site", url: "https://www.royalwolesax.com/", kind: "demo" },
      { label: "GitHub", url: "https://github.com/eeluwole1/royalwolesax-web", kind: "code" }
    ]
  },
  {
    id: "finance-api",
    title: "Priscilla Trust Insurance API",
    tagline: "Insurance and wealth-management backend, scoped entirely to the client who owns it.",
    status: "in-progress",
    stack: ["Java", "Spring Boot", "PostgreSQL", "Spring Security", "JWT", "Swagger/OpenAPI", "Azure App Service", "GitHub Actions"],
    categories: ["api"],
    highlights: [
      "Ownership guard on every domain prevents IDOR access beyond role-based auth alone",
      "Money modeled as BigDecimal, not Double, avoiding floating-point drift in balances",
      "Deployed to Azure App Service via GitHub Actions CI/CD, on managed PostgreSQL"
    ],
    note: "Fictional company. The API is built and deployed; a web front end for clients is in progress.",
    links: [{ label: "GitHub", url: "https://github.com/eeluwole1/finance-api", kind: "code" }]
  }
];
