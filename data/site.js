export const profile = {
  name: "Van Den Pham",
  nickname: "Luke",
  roles: ["Software Engineer", "CS @ ASU", "4.00 GPA"],
  email: "vandenn.pham@gmail.com",
  github: "https://github.com/vwndein",
  githubUser: "vwndein",
  linkedin: "https://www.linkedin.com/in/van-den-pham",
  linkedinHandle: "van-den-pham",
  resume: "/resume.pdf",
  photo: "/images/photo.jpg",
  photoWide: "/images/photo-wide.jpg",
};

export const experience = [
  {
    org: "CT Group · Ho Chi Minh City",
    role: "Software Engineer Intern",
    when: "Jun 2026 – Jul 2026",
    logo: "/logos/ct-group.png",
  },
  {
    org: "VinaSu @ ASU",
    role: "Website Developer",
    when: "Aug 2025 – Aug 2026",
    logo: "/logos/vinasu.png",
  },
  {
    org: "The AI Society @ ASU",
    role: "Software Developer",
    when: "Jan 2026 – Apr 2026",
    logo: "/logos/ai-society.png",
  },
];

export const skills = [
  {
    group: "languages",
    items: [
      ["java-plain colored", "Java"],
      ["javascript-plain colored", "JavaScript"],
      ["typescript-plain colored", "TypeScript"],
      ["python-plain colored", "Python"],
      ["azuresqldatabase-plain colored", "SQL"],
      ["c-plain colored", "C"],
    ],
  },
  {
    group: "frameworks",
    items: [
      ["react-original colored", "React"],
      ["nextjs-plain", "Next.js"],
      ["nodejs-plain colored", "Node.js"],
      ["express-original", "Express"],
      ["nestjs-original colored", "NestJS"],
      ["tailwindcss-original colored", "Tailwind"],
      ["vitejs-plain colored", "Vite"],
    ],
  },
  {
    group: "databases",
    items: [
      ["postgresql-plain colored", "PostgreSQL"],
      ["mysql-original colored", "MySQL"],
      ["mongodb-plain colored", "MongoDB"],
      ["supabase-plain colored", "Supabase"],
    ],
  },
  {
    group: "tools",
    items: [
      ["git-plain colored", "Git"],
      ["github-original", "GitHub"],
      ["docker-plain colored", "Docker"],
      ["amazonwebservices-plain-wordmark", "AWS"],
      ["vercel-original", "Vercel"],
      ["figma-plain colored", "Figma"],
      ["postman-plain colored", "Postman"],
      ["vscode-plain colored", "VS Code"],
    ],
  },
];

export const projects = [
  {
    title: "Sundial",
    featured: true,
    color: "#cf6424",
    image: "/projects/sundial.jpg",
    live: "https://sundial-asu.vercel.app/",
    repo: "https://github.com/vwndein/sundial",
    description:
      "An ASU degree roadmap planner. It builds a prerequisite graph and maps out which courses to take in which term, with what-if planning across majors. Claude parses the prerequisite text.",
    tags: ["Next.js", "Claude API", "PostgreSQL"],
  },
  {
    title: "TransitPulse",
    featured: true,
    color: "#3a78c9",
    image: "/projects/transitpulse.jpg",
    live: "https://transitpulsephoenix.vercel.app/",
    repo: "https://github.com/vwndein/transitpulse",
    description:
      "A live map of every Valley Metro bus and light rail vehicle in Phoenix. An always-on worker keeps pulling the real-time feed, and the map shows about 700 vehicles at once, colored by status, with a filter for each route.",
    tags: ["Real-time", "AWS", "Vercel"],
  },
  {
    title: "QuizCraft",
    featured: true,
    color: "#3f9254",
    image: "/projects/quizcraft.jpg",
    live: "https://study-quizcraft.vercel.app/",
    repo: "",
    description:
      "An AI quiz generator. Pick a topic and question count, and Grok AI builds a multiple-choice or open-ended quiz. Google sign-in saves your history and scores across attempts.",
    tags: ["Next.js", "Grok AI", "NextAuth", "Supabase", "Prisma"],
  },
  {
    title: "VinaSu Website",
    color: "#9e3328",
    image: "/projects/vinasu.jpg",
    live: "",
    repo: "",
    description:
      "The official website of the Vietnamese Student Union at ASU, built on the PERN stack for 200+ members. It has a bilingual EN/VI interface, event listings, team pages and REST APIs for event and member data.",
    tags: ["React", "Express", "PostgreSQL", "Node.js"],
  },
  {
    title: "MedicalHub",
    color: "#2f7d6d",
    image: "/projects/medicalhub.jpg",
    live: "",
    repo: "",
    description:
      "A healthcare booking platform where patients search doctors and book appointments online, backed by a REST API.",
    tags: ["React", "Express", "MySQL"],
  },
  {
    title: "TodoX",
    color: "#3f6f5a",
    image: "/projects/todox.jpg",
    live: "https://todolists-tuzb.onrender.com/",
    repo: "https://github.com/vwndein/ToDoLists",
    description:
      "A full-stack task manager used by 100+ daily active users. Create tasks, track progress, filter by status and date, all in a clean modern UI.",
    tags: ["MongoDB", "Express.js", "React", "Node.js", "Tailwind CSS"],
  },
];

export const travel = {
  states: ["Arizona", "California", "Nevada", "Utah", "Colorado"],
  countries: [
    ["VN", "Vietnam"],
    ["US", "United States"],
    ["KR", "South Korea"],
    ["TW", "Taiwan"],
  ],
  obsession: ["JP", "Japan"],
};
