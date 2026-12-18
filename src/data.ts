export const GITHUB_USERNAME = "captainmmd1304"
export const profile = {
  name: "Malhar Degaonkar",
  tagline: "Software Engineer · Full-Stack · ML · LLM Research",
  roles: ["Full-Stack Developer", "Machine Learning Enthusiast", "LLM Researcher"],
  location: "Pune, India",
  github: `https://github.com/${GITHUB_USERNAME}`,
  email: "malhardegaonkar@gmail.com",
  linkedin: "https://www.linkedin.com/in/malhardegaonkar/",
} as const

export const sections = ["Home", "Work", "Projects", "Research", "Skills", "Education", "Contact"] as const

export const work = [
  {
    title: "Software Engineering Intern, Golain", date: "Jun 2026 – Aug 2026",
    bullets: [
      "Built and deployed Go REST APIs for Golain’s IoT platform and connected them to multiple React interfaces. Created invitation and activation emails using Go templates and SMTP.",
      "Built BorgWarner’s factory ticketing system. Operators could escalate tickets to on-site engineers through a React Kanban board. A Go state machine enforced role permissions and workflow rules defined in YAML and CEL.",
      "Controlled RobStride motors from Python over a 500 Kbps CAN bus. Resolved SPI conflicts and Linux configuration issues on a Raspberry Pi with an MCP2515 controller."
    ],
    tags: ["Go", "React", "Python", "Linux", "CAN bus", "Raspberry Pi"]
  },
  {
    title: "Research Assistant, PICT", date: "Nov 2025 – Present",
    bullets: [
      "Built and maintained a web platform for academic research at Pune Institute of Computer Technology.",
      "Worked with faculty mentors to refine features as research requirements changed."
    ],
    tags: ["React", "MongoDB", "Tailwind CSS"]
  }
] as const

export const projectNotes: Record<string,string> = {
  "repoguide": "Answers questions about a repository with citations to specific lines and commits. Combines PostgreSQL text search with pgvector and reindexes only changed files.",
  "concurrent-key-value-store": "A Go database with write-ahead logging for crash recovery. With 10 simultaneous clients, it handled 3× the throughput of the single-threaded implementation.",
  "ai-powered-personal-finance-tracker": "Processes over 1,000 transactions per run and forecasts 30 days of spending. A React dashboard shows projections alongside historical expenses."
}

export const skills = [
  ["GenAI & LLMs", ["RAG", "LLM APIs", "AI agents", "Vector embeddings", "Semantic search", "Hybrid retrieval"]],
  ["Programming languages", ["Go", "Python", "Java", "JavaScript", "C++", "C", "C#", "TypeScript"]],
  ["Databases", ["PostgreSQL", "MySQL", "Time-series databases", "SQLite", "Redis", "DynamoDB", "OracleDB", "pgvector"]],
  ["Core CS concepts", ["Object-oriented programming", "Data structures & algorithms", "Operating systems", "Computer networks", "Software engineering", "Computer architecture"]],
  ["Frameworks & libraries", ["React", "Spring Boot", "Node.js", "Express.js", "Angular", "FastAPI", "Pandas", "NumPy", "Matplotlib", "Seaborn", "PyTorch", "Scikit-learn", "Flask"]],
  ["Tools & platforms", ["Git", "GitHub", "VS Code", "Postman", "Figma", "Linux/Unix", "Docker", "Docker Compose", "GitHub API"]]
] as const

export const education = [
  {school:"Pune Institute of Computer Technology", degree:"B.Tech in Computer Engineering", date:"2024 – 2028"},
  {school:"Aditya Junior College", degree:"Class XII · HSC", date:"2022 – 2024"},
  {school:"Loyola High School", degree:"Class X · SSC", date:"2012 – 2022"}
] as const

export const research = {
  title: "Small open-source coding LLMs for Java bug detection and code review",
  status: "In progress",
  // Draft abstract
  abstract: "Can a small model catch bugs that a developer might miss? I’m testing how well open-source models spot mistakes in Java and whether their review comments help explain what went wrong.",
  tags: ["Java", "LLMs", "Code review"]
} as const

export const labels = {
  projects:"View projects", all:"See all on GitHub", repo:"View on GitHub", live:"Live",
  fallback:"Pinned projects are unavailable right now.", empty:"No repositories are pinned yet.",

  scroll:"Scroll down", palette:"Jump to a section…", noMatch:"No matching section."
} as const

export const contact = {
  open:"Send a message",
  captchaLabel:"Enter the six digits",
  captchaImage:"Six-digit verification code",
  captchaLoading:"Loading verification code...",
  captchaInvalid:"The code was incorrect or expired. Try the new code.",
  captchaError:"Could not load the code. Select New code to try again.",
  refresh:"New code",
  fields: [
    {name:"name", label:"Name", limit:80},
    {name:"email", label:"Email", limit:254},
    {name:"subject", label:"Subject", limit:150},
    {name:"message", label:"Message", limit:4000}
  ],
  send:"Send message",
  pending:"Sending...",
  sent:"Thanks! Your message was sent.",
  invalid:"Check your email address and complete all fields.",
  unavailable:"The form is unavailable right now. Please try again later.",
  failed:"Your message could not be sent. Please try again.",
  limited:"Please wait a minute before sending another message."
} as const
