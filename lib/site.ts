export type Project = {
  title: string;
  year: string;
  description: string;
  stack: string[];
  codeUrl?: string;
  demoUrl?: string;
};

export type Track = {
  title: string;
  src: string;
};

export type Interest = {
  title: string;
  detail: string;
};

export const site = {
  name: "Raymond Zou",
  copyrightYear: 2026,
  headshot: "/images/headshot.jpg",
  tagline:
    "I build software the way you'd do a proof: carefully, one step at a time, and with a lot of erasing.",
  bio: [
    "I'm a junior at Northwestern University studying Computer Science and Mathematics. I like the space where math turns into running code: systems, real-time collaboration, audio, and anything with a nice invariant.",
    "Lately I've been building music-tech tools, from a browser-based DAW for classrooms to a DJ set planner that routes tracks with Dijkstra's algorithm.",
  ],
  timeline: [
    {
      year: "2026",
      title: "Software Engineer",
      place: "TunePad",
      detail: "Real-time collaboration and DAW features for an NSF-funded music education platform.",
    },
    {
      year: "2026",
      title: "Teaching Assistant, Computer Systems",
      place: "Northwestern Department of Computer Science",
      detail: "Office hours, grading, and mentoring 100+ students in systems programming and memory management.",
    },
    {
      year: "2023",
      title: "Computational Neuroscience Researcher",
      place: "UC Santa Barbara",
      detail: "Classified neurons from depth-electrode recordings with a linear SVM at 76.2% accuracy.",
    },
  ],
  chess: {
    username: "floppa-stoppa",
  },
  life: {
    intro:
      "When I'm not in class or staring at a terminal, this is usually where you'll find me.",
    interests: [
      {
        title: "DJing",
        detail:
          "I DJ at a lot of functions, reading the room and finding transitions that just click. I also run a DJ TikTok with Ethan.",
      },
      {
        title: "Chess",
        detail: "Catch me on chess.com as floppa-stoppa. Live ratings, straight from the board:",
      },
      {
        title: "Music Production",
        detail: "Making beats and tracks from scratch, then overthinking the mixdown. Grab the headphones and skip through.",
      },
    ] satisfies Interest[],
    tiktok: {
      handle: "rayandethan",
      href: "https://www.tiktok.com/@rayandethan",
      followers: "15k+",
      likes: "2M+",
    },
    tracks: [] as Track[],
  },
  links: [
    { label: "GitHub", href: "https://github.com/ZouDynasty" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/rzou06/" },
    { label: "Email", href: "mailto:raymondzou6@gmail.com" },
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
