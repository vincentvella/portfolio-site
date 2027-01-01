// Everything the site says about Vince apart from projects and jobs, which come from the board (see lib/showcase.ts).

export type ContactMethod = {
  title: string;
  type: "contact" | "social";
  url: string;
};

export const contactMethods: ContactMethod[] = [
  {
    title: "Email",
    type: "contact",
    url: "mailto:vincevella0@gmail.com",
  },
  {
    title: "Phone",
    type: "contact",
    url: "tel:1-302-993-6460",
  },
  {
    title: "Github",
    type: "social",
    url: "https://github.com/vincentvella",
  },
  {
    title: "X",
    type: "social",
    url: "https://twitter.com/vellapps",
  },
  {
    title: "Linkedin",
    type: "social",
    url: "https://www.linkedin.com/in/vincent-vella",
  },
  {
    title: "Vellapps",
    type: "social",
    url: "https://vellapps.com",
  },
];

/** The home page intro. [email] becomes a link. */
export const intro =
  "I make things. Mobile apps, web apps, hacked-together electronics, mechanical keyboards I've sunk too many hours into. Drop me an [email] if you've got an idea worth building.";

/** The sticker on the home page. */
export const currently =
  "Building devloop — browser control + dev-server logs on one correlated timeline for AI agents.";

/** The top of the resume. {years} is filled in from the jobs. */
export const resumeSummary =
  "Lead Software Engineer with {years}+ years shipping cross-platform applications — single codebases powering iOS, Android, and web, backed by services handling tens of millions of requests a day. Reach for React, React Native, TypeScript, and Go; build the tooling I need when it doesn't already exist.";

export const education = [
  {
    title: "Pennsylvania State University",
    location: "State College, PA",
    degree:
      "B.S., Information Sciences & Technology, Systems Design and Development Option",
  },
];

export const skills = [
  "Cross-Platform Mobile Development",
  "Project Design and Review",
  "Full-Stack Development",
  "Technical/Non-Technical Briefings",
  "Dynamic Content Presentation",
  "Application Testing & Maintenance",
  "Team Leadership",
  "Continuous Integration & Deployment",
];

export const languages = [
  {
    level: "Advanced",
    names: ["Typescript", "Javascript", "GraphQL"],
  },
  {
    level: "Intermediate",
    names: [
      "Go",
      "Swift",
      "Objective-C",
      "Kotlin",
      "Java",
      "Rust",
      "Erlang",
      "Ruby",
      "SQL",
      "Lua",
    ],
  },
  {
    level: "Beginner",
    names: ["Python", "C#"],
  },
];

export const tools = [
  "Expo",
  "GraphQL Federation",
  "React",
  "React Native",
  "NextJS",
  "Kubernetes",
  "Neovim",
  "Terraform",
  "Elixir",
  "Ruby on Rails",
  "Koa",
  "Github Actions",
  "AWS",
  "Git",
  "Azure",
];

export const hobbies = [
  "Mechanical Keyboards",
  "Fixing/Modifying Electronics",
  "Trumpet Playing",
  "City Planning Games",
  "Woodworking",
  "Skiing",
  "Hiking",
];

/** Newest first. */
export const press = [
  {
    title: "Giving back to the arts community through PACalendar",
    description:
      "App makes it easy for users to find arts events on the University Park campus",
    url: "https://www.psu.edu/news/arts-and-entertainment/story/giving-back-arts-community-through-pacalendar-app",
    image: "/images/pac-izmj-I2MT.jpg",
    publishedAt: "2018-11-02T03:37:37.000Z",
  },
  {
    title: "First-of-its-kind app centralizes campus arts' event calendars",
    description:
      "Vincent Vella, a 2018 graduate from the College of Information Sciences and Technology, develops code for a new app that will help the University community explore upcoming arts events on campus.",
    url: "https://www.psu.edu/news/arts-and-entertainment/story/first-its-kind-app-centralizes-campus-arts-event-calendars",
    image: "/images/vince_vella-k3OT.jpg",
    publishedAt: "2018-05-11T03:31:52.000Z",
  },
  {
    title: "PAC App Aims To Connect Arts Community To Events And Shows",
    description:
      "The PSU PAC Events app is Vella’s first app, and will certainly provide a nice launching point for his professional career.",
    url: "https://onwardstate.com/2018/05/07/pac-app-aims-connect-arts-community-events-shows",
    image: "/images/arts-app-e1525650334155-iwnt-E4OD.webp",
    publishedAt: "2018-05-09T03:39:45.000Z",
  },
  {
    title: "First Public Demo of the ARI Driving Simulator",
    description:
      "Demonstrating the experience of driving with safety devices in the vehicle.",
    url: "https://www.linkedin.com/posts/rmarredondo_many-thanks-to-susan-deanour-host-today-activity-6334876674357817344-MHEq",
    image: "/images/driving-simulator-M3MD.jpeg",
    publishedAt: "2017-11-12T04:35:50.000Z",
  },
];
