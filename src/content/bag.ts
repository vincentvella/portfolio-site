export type Bag = {
  year: number;
  tagline: string;
  intro: string;
  categories: {
    title: string;
    items: { name: string; note?: string; href?: string }[];
  }[];
};

/** Newest first: /bag shows the first one, and the rest are its archive. */
export const bags: Bag[] = [
  {
    year: 2026,
    tagline: "What I am actually using this year.",
    intro:
      "The honest version, not the aspirational one. Pulled from the things I have actually shipped to in the last twelve months. Updated annually — anything older lives in the archive.",
    categories: [
      {
        title: "Languages",
        items: [
          {
            name: "TypeScript",
            note: "the default for almost everything I build. Strict mode, no exceptions. If a type is not derived from a DB schema or inferred from a source of truth I control, it does not belong in my stack. tRPC and GraphQL have both filled this role on past projects.",
          },
          {
            name: "Go",
            note: "when I want a single binary, predictable concurrency, and no runtime to babysit. Togglez is in Go.",
          },
          {
            name: "Zig",
            note: "picked it up in 2025 to write velk. Painful in the best way; it's the language I think about most when I'm not writing it.",
          },
          {
            name: "Swift, Kotlin, Obj-C",
            note: "when an Expo module needs to drop into the platform layer or I have to debug something the JS side can't see.",
          },
          {
            name: "Lua",
            note: "only because Neovim config.",
          },
        ],
      },
      {
        title: "Editor and tools",
        items: [
          {
            name: "Neovim",
            href: "https://neovim.io",
            note: "LazyVim base, my own plugin set on top. Tracked in a private dotfiles-style repo so I can roll forward across machines.",
          },
          {
            name: "cmux",
            href: "https://cmux.com/",
            note: "primary terminal day-to-day. Tuned around agentic coding patterns with Claude Code — notifications when an agent finishes, parallel sessions, the things plain terminals make awkward.",
          },
          {
            name: "Helium",
            href: "https://helium.computer/",
            note: "browser of choice, with Chrome's vertical tabs.",
          },
          {
            name: "Zsh + Oh My Zsh",
            note: "fzf, nvm auto-use, jenv. Boring on purpose.",
          },
          {
            name: "Claude Code",
            href: "https://claude.com/claude-code",
            note: "pair-programming agent in the terminal. Most of my non-trivial work in 2026 has involved it somewhere in the loop.",
          },
          {
            name: "Bun",
            href: "https://bun.sh",
            note: "runtime, package manager, and script runner. Bun all the things — replaces Node + npm + ts-node + a lot of shell scripts.",
          },
          {
            name: "gh CLI",
            href: "https://cli.github.com",
            note: "git from the terminal, gh for issues and PRs, Lazygit when I want a TUI for staging hunks and rewriting history.",
          },
          {
            name: "Obsidian",
            href: "https://obsidian.md",
            note: "notes app of record. Leaning hard on the CLI plus Claude this year — capture, search, and summarize without leaving the terminal.",
          },
          {
            name: "Figma",
            href: "https://figma.com",
            note: "design surface for everything visual before it becomes code.",
          },
        ],
      },
      {
        title: "Mobile",
        items: [
          {
            name: "Expo",
            href: "https://expo.dev",
            note: "the only way I start a React Native project now. Caliburr, Podpocket, Stash Note, Equipless, and Cue all run on it.",
          },
          {
            name: "React Native 0.83+",
            note: "new architecture, default.",
          },
          {
            name: "NativeWind",
            href: "https://nativewind.dev",
            note: "Tailwind on native. Same vocabulary as the web side, no styled-components drift.",
          },
          {
            name: "Expo server components",
            note: "used in Equipless before they were a stable bet. Worth it.",
          },
        ],
      },
      {
        title: "Web",
        items: [
          {
            name: "Next.js",
            href: "https://nextjs.org",
            note: "App Router, Server Components, Turbopack. Portfolio site and Northeast Bridal both ride this.",
          },
          {
            name: "Tailwind CSS v4",
            note: "the `@theme` / `@utility` direction is an upgrade over v3 config files.",
          },
          {
            name: "Radix UI",
            href: "https://www.radix-ui.com",
            note: "unstyled accessibility primitives.",
          },
          {
            name: "class-variance-authority",
            href: "https://cva.style/docs",
            note: "variant management for the Tailwind class strings on top.",
          },
        ],
      },
      {
        title: "Data layer",
        items: [
          {
            name: "PostgreSQL",
            note: "default whenever I need a real database. Togglez runs on it.",
          },
          {
            name: "SQLite",
            note: "default whenever I do not. Podpocket and Nyra keep their data on-device.",
          },
          {
            name: "Drizzle ORM",
            href: "https://orm.drizzle.team",
            note: "typed SQL, no leaky generated client. Drizzle Kit for migrations.",
          },
          {
            name: "Supabase",
            href: "https://supabase.com",
            note: "Postgres + auth + storage when I want a backend without being a backend engineer for the weekend.",
          },
          {
            name: "GORM",
            href: "https://gorm.io",
            note: "what togglez uses on the Go side. Ships with Postgres, SQLite, and MySQL drivers.",
          },
          {
            name: "Legend State",
            href: "https://legendapp.com/open-source/state/v3/",
            note: "local-first sync engine. Stash Note uses it on top of Supabase so edits land instantly and reconcile in the background.",
          },
        ],
      },
      {
        title: "Auth",
        items: [
          {
            name: "Keycloak",
            href: "https://www.keycloak.org",
            note: "when I need self-hosted, multi-tenant, and a UI someone else maintains.",
          },
          {
            name: "Apple + Google sign-in",
            note: "every mobile app gets these and nothing else if I can help it.",
          },
        ],
      },
      {
        title: "State and forms",
        items: [
          {
            name: "Zustand",
            href: "https://zustand.docs.pmnd.rs",
            note: "small global state. No reducers, no providers.",
          },
          {
            name: "TanStack Form",
            href: "https://tanstack.com/form",
            note: "typed, headless, plays nicely with Zod.",
          },
          {
            name: "Zod",
            href: "https://zod.dev",
            note: "schemas for forms and API boundaries.",
          },
        ],
      },
      {
        title: "AI",
        items: [
          {
            name: "Anthropic API",
            href: "https://docs.anthropic.com",
            note: "what velk talks to first.",
          },
          {
            name: "OpenAI API",
            href: "https://platform.openai.com",
            note: "second backend in velk for parity testing.",
          },
          {
            name: "MCP",
            href: "https://modelcontextprotocol.io",
            note: "both as a velk feature and as the way I extend Claude Code locally.",
          },
        ],
      },
      {
        title: "Deploy and infra",
        items: [
          {
            name: "Vercel",
            href: "https://vercel.com",
            note: "Next.js deploys. Where this site, Northeast Bridal, and most of my web work lives.",
          },
          {
            name: "Railway",
            href: "https://railway.app",
            note: "Postgres + side-services when I want one-click hosting that doesn't make me write a Dockerfile to start.",
          },
          {
            name: "EAS Hosting",
            href: "https://expo.dev/eas",
            note: "preview and production hosting for Expo apps and their server routes.",
          },
          {
            name: "Cloudflare",
            href: "https://www.cloudflare.com",
            note: "DNS + CDN + edge sanity. Most domains point here first.",
          },
          {
            name: "Namecheap",
            href: "https://www.namecheap.com",
            note: "registrar of choice for everything that doesn't already live on Cloudflare.",
          },
          {
            name: "Docker + Docker Compose",
            note: "local infra for the parts that aren't a single binary, and the shipping format for anything that needs to land on someone else's machine.",
          },
          {
            name: "Togglez",
            note: "self-hosted wherever it needs to be. That's the entire point of building it.",
          },
        ],
      },
      {
        title: "Hardware",
        items: [
          {
            name: "MacBook Pro",
            note: "daily driver",
          },
          {
            name: "Custom mechanical keyboard",
            note: "I have sunk too many hours into it",
          },
          {
            name: "A second screen",
            note: "non-negotiable",
          },
        ],
      },
    ],
  },
];
