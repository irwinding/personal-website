export const site = {
  name: "Irwin Ding",
  initials: "ID",
  location: "Singapore",
  timezone: "Asia/Singapore",
  tzLabel: "SGT",
  email: "hello@example.com",
  tagline: {
    lines: [
      { text: "Building quiet", italic: false },
      { text: "systems", italic: true },
      { text: "that do loud things.", italic: false, accentWord: "loud" },
    ],
  },
  intro:
    "I'm an engineer in Singapore working at the edges of infrastructure, security, and the strange shapes data takes when no one is looking. This page is a small index of what I make and what I think about.",
};

export const marqueeItems = [
  "Distributed systems",
  "Detection engineering",
  "Quiet tools",
  "Long-form notes",
  "Pretty diagrams",
];

export type Project = {
  year: string;
  title: string;
  description: string;
  tags: string[];
  href?: string;
};

export const projects: Project[] = [
  {
    year: "2026",
    title: "Argot",
    description:
      "A small interpreter for a domain-specific language used by analysts to describe behavioural signatures. Pattern-matching over event streams, with a focus on being readable a year later.",
    tags: ["OCaml", "DSL", "Detection"],
    href: "#",
  },
  {
    year: "2025",
    title: "Halfsleep",
    description:
      "An offline-first note-taking application built around the idea that the act of writing matters more than the storage of writing. CRDT sync, custom markdown, no cloud.",
    tags: ["Rust", "Tauri", "CRDT"],
    href: "#",
  },
  {
    year: "2024",
    title: "Lantern",
    description:
      "A graph-based viewer for log data that doesn't lie about its scale. Time as the primary axis, everything else as colour and weight.",
    tags: ["TypeScript", "WebGL", "Visualisation"],
    href: "#",
  },
];

export type Essay = {
  date: string;
  title: string;
  duration: string;
  href?: string;
};

export const essays: Essay[] = [
  { date: "Apr 2026", title: "On building tools that disappear", duration: "7 min", href: "#" },
  { date: "Feb 2026", title: "The case against the dashboard", duration: "12 min", href: "#" },
  { date: "Nov 2025", title: "Small models, sharp edges", duration: "5 min", href: "#" },
  { date: "Aug 2025", title: "A field guide to noisy logs", duration: "9 min", href: "#" },
];

export const about = {
  lede: "I work as an engineer in Singapore. Most of what I do involves looking at signals — network, system, behavioural — and deciding what to do about them.",
  body: "Off-hours I write small programs, take photographs that almost never get printed, and read more non-fiction than I should. I'm fond of the long, boring kind of engineering: the kind that pays attention to error messages, to naming, to the empty cases.",
  facts: [
    { label: "Based", value: "Singapore" },
    { label: "Working on", value: "Detection & tooling" },
    { label: "Reading", value: "Seeing Like a State", italic: true },
    { label: "Editor", value: "Neovim, reluctantly" },
  ],
};

export const socials = [
  { label: "GitHub", href: "#" },
  { label: "Read.cv", href: "#" },
  { label: "Bluesky", href: "#" },
];

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Writing", href: "#writing" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
