export type PlotKind = "sine" | "decay" | "step" | "parabola" | "tree" | "graph";

export type Project = {
  title: string;
  year: string;
  category: string;
  description: string;
  stack: string[];
  plot: PlotKind;
  caption: string;
  codeUrl?: string;
  demoUrl?: string;
};

export const site = {
  name: "Ray Zou",
  initials: "RZ",
  copyrightYear: 2026,
  role: "Computer Science Student & Software Engineer",
  tagline:
    "I build software the way you'd do a proof: carefully, one step at a time, and with a lot of erasing.",
  bio: [
    "I'm a computer science student who likes the space where math turns into running code: compilers, distributed systems, graphics, and anything with a nice invariant.",
    "Outside of class I build tools, write about algorithms, and fill up a lot of graph paper. Right now I'm interested in programming languages and making fast software that's easy to reason about.",
  ],
  skills: [
    "TypeScript",
    "Python",
    "Rust",
    "Go",
    "C++",
    "React",
    "Next.js",
    "PostgreSQL",
    "Linux",
    "WebGL",
    "PyTorch",
    "Git",
  ],
  timeline: [
    {
      year: "2023",
      title: "Started B.S. in Computer Science",
      place: "Your University",
      detail: "Focus on systems and theory. Minor in mathematics.",
    },
    {
      year: "2024",
      title: "Teaching Assistant, Data Structures",
      place: "Your University",
      detail: "Ran weekly sections on trees, graphs, and amortized analysis.",
    },
    {
      year: "2025",
      title: "Software Engineering Intern",
      place: "Some Company",
      detail: "Shipped an internal query planner that cut report times by 40%.",
    },
    {
      year: "2026",
      title: "Undergraduate Researcher",
      place: "PL Research Lab",
      detail: "Working on type inference for gradually typed languages.",
    },
  ],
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
      category: "Languages",
      description:
        "A step-by-step visualizer for the untyped lambda calculus. Watch beta reductions unfold as an animated syntax tree.",
      stack: ["TypeScript", "React", "Parser combinators"],
      plot: "tree",
      caption: "reduction tree",
      codeUrl: "https://github.com/ZouDynasty",
      demoUrl: "#",
    },
    {
      title: "Raft Lite",
      year: "2025",
      category: "Systems",
      description:
        "A small implementation of the Raft consensus algorithm with leader election, log replication, and a chaos-testing harness.",
      stack: ["Go", "gRPC", "Docker"],
      plot: "step",
      caption: "commit index over time",
      codeUrl: "https://github.com/ZouDynasty",
    },
    {
      title: "Gradient Garden",
      year: "2025",
      category: "ML",
      description:
        "A neural network library written from scratch with reverse-mode autodiff, used to train an MNIST classifier to 98%.",
      stack: ["Python", "NumPy"],
      plot: "decay",
      caption: "training loss",
      codeUrl: "https://github.com/ZouDynasty",
    },
    {
      title: "Tessellate",
      year: "2024",
      category: "Graphics",
      description:
        "Real-time Voronoi and Delaunay pattern generator that runs in the browser with custom WebGL shaders.",
      stack: ["WebGL", "GLSL", "TypeScript"],
      plot: "sine",
      caption: "f(x) = sin x",
      codeUrl: "https://github.com/ZouDynasty",
      demoUrl: "#",
    },
    {
      title: "Pathfinder",
      year: "2024",
      category: "Web",
      description:
        "Interactive visualizer for BFS, Dijkstra, and A* on a drawable grid, built to help students in my DS&A sections.",
      stack: ["Next.js", "Tailwind CSS"],
      plot: "graph",
      caption: "shortest path",
      codeUrl: "https://github.com/ZouDynasty",
      demoUrl: "#",
    },
    {
      title: "tinyDB",
      year: "2023",
      category: "Systems",
      description:
        "A persistent key-value store backed by a B+ tree with a write-ahead log and crash recovery.",
      stack: ["Rust"],
      plot: "parabola",
      caption: "latency vs. load",
      codeUrl: "https://github.com/ZouDynasty",
    },
  ] satisfies Project[],
};
