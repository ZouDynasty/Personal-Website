export type Project = {
  title: string;
  year: string;
  description: string;
  stack: string[];
  codeUrl?: string;
  demoUrl?: string;
};

export type Interest = {
  title: string;
  detail: string;
};

export const site = {
  name: "Raymond Zou",
  copyrightYear: 2026,
  headshot: "/images/headshot.jpg",
  major: "Computer Science, Math",
  school: "Northwestern University",
  year: "Junior",
  tagline:
    "I build software the way you'd do a proof: carefully, one step at a time, and with a lot of erasing.",
  bio: [
    "I'm a computer science student who likes the space where math turns into running code: compilers, distributed systems, graphics, and anything with a nice invariant.",
    "Right now I'm interested in programming languages and making fast software that's easy to reason about.",
  ],
  skills: ["TypeScript", "Python", "Rust", "Go", "C++", "React", "Next.js", "PostgreSQL", "Linux", "PyTorch"],
  timeline: [
    { year: "2023", title: "Started B.S. in Computer Science", place: "Northwestern University" },
    { year: "2024", title: "Teaching Assistant, Data Structures", place: "Northwestern University" },
    { year: "2025", title: "Software Engineering Intern", place: "Some Company" },
    { year: "2026", title: "Undergraduate Researcher", place: "PL Research Lab" },
  ],
  life: {
    intro:
      "When I'm not in class or staring at a terminal, this is usually where you'll find me.",
    interests: [
      {
        title: "Climbing",
        detail: "Bouldering a few nights a week. Currently stuck on the same V5 for a month.",
      },
      {
        title: "Film photography",
        detail: "Shooting on an old 35mm camera and developing rolls at home.",
      },
      {
        title: "Cooking",
        detail: "Slowly working through a dumpling cookbook, one fold at a time.",
      },
      {
        title: "Chess",
        detail: "Blitz on lunch breaks and the occasional weekend tournament.",
      },
      {
        title: "Running",
        detail: "Early morning loops around campus. Training for a first half marathon.",
      },
    ] satisfies Interest[],
  },
  links: [
    { label: "GitHub", href: "https://github.com/ZouDynasty" },
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "Email", href: "mailto:hello@example.com" },
    { label: "Resume", href: "#" },
  ],
  projects: [
    {
      title: "Lambda Lens",
      year: "2026",
      description:
        "A step-by-step visualizer for the untyped lambda calculus. Watch beta reductions unfold as an animated syntax tree.",
      stack: ["TypeScript", "React"],
      codeUrl: "https://github.com/ZouDynasty",
      demoUrl: "#",
    },
    {
      title: "Raft Lite",
      year: "2025",
      description:
        "A small implementation of the Raft consensus algorithm with leader election, log replication, and a chaos-testing harness.",
      stack: ["Go", "gRPC", "Docker"],
      codeUrl: "https://github.com/ZouDynasty",
    },
    {
      title: "Gradient Garden",
      year: "2025",
      description:
        "A neural network library written from scratch with reverse-mode autodiff, used to train an MNIST classifier to 98%.",
      stack: ["Python", "NumPy"],
      codeUrl: "https://github.com/ZouDynasty",
    },
    {
      title: "Pathfinder",
      year: "2024",
      description:
        "Interactive visualizer for BFS, Dijkstra, and A* on a drawable grid, built to help students in my sections.",
      stack: ["Next.js", "Tailwind CSS"],
      codeUrl: "https://github.com/ZouDynasty",
      demoUrl: "#",
    },
    {
      title: "tinyDB",
      year: "2023",
      description: "A persistent key-value store backed by a B+ tree with a write-ahead log and crash recovery.",
      stack: ["Rust"],
      codeUrl: "https://github.com/ZouDynasty",
    },
  ] satisfies Project[],
};
