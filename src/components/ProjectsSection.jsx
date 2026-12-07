import GitHubIcon from "./GitHubIcon";

const PROJECTS = [
  {
    icon: "💰",
    title: "Penny Pilot",
    description:
      "A personal finance management platform designed to track income, expenses, and account balances. Features an interactive dashboard, transaction management, financial insights, and secure user authentication to help users take control of their money.",
    techs: [ "Next.js","Tailwind CSS","MongoDB","Mongoose","JWT","Recharts",],
    repoUrl: "https://github.com/xNegi/Penny-Pilot",
  },
  {
    icon: "📈",
    title: "CryptoPulse",
    description:
      "Real-time cryptocurrency tracker delivering live market data, price insights, and powerful tracking tools to stay ahead in the fast-moving world of digital assets.",
    techs: ["React.js", "CoinGecko API", "MongoDB", "Mongoose", "JWT"],
    repoUrl: "https://github.com/xNegi/CryptoPulse",
  },
  {
    icon: "✅",
    title: "ToDo Project",
    description:
      "A clean, intuitive task planner to manage all your todos. Features task creation, completion tracking, and a minimal productivity-focused interface.",
    techs: ["React.js", "HTML", "CSS"],
    repoUrl: "https://github.com/xNegi/ToDo-project",
  },
  {
    icon: "🎵",
    title: "Spotify Clone",
    description:
      "A pixel-perfect Spotify UI clone built to master web layout techniques, CSS design systems, and responsive interface construction from scratch.",
    techs: ["HTML", "CSS", "UI Design"],
    repoUrl: "https://github.com/xNegi/spotify-clone",
  },
  {
    icon: "🛒",
    title: "Amazon.in Clone",
    description:
      "A detailed Amazon India UI clone replicating the e-commerce giant's full layout, navigation system, and product grid — built entirely with HTML & CSS.",
    techs: ["HTML", "CSS", "E-commerce UI"],
    repoUrl: "https://github.com/xNegi/project-amazon.in-clone",
  },
  {
    icon: "🎌",
    title: "Baka.Weebing",
    description:
      "An anime-themed fan website with a stylized, immersive UI. Showcases themed web design, creative layouts, and anime-centric content delivery.",
    techs: ["HTML", "CSS", "Creative Design"],
    repoUrl: "https://github.com/xNegi/baka.weebing",
  },
];

/** Featured Projects showcase grid with hover accent bars and source links. */
export default function ProjectsSection() {
  return (
    <div className="wrap">
      <section id="projects">
        <div className="sec-label fade">Portfolio</div>
        <h2 className="sec-title fade">
          Featured <span>Projects</span>
        </h2>
        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <div key={project.title} className="glass proj-card fade">
              <div className="proj-bar" />
              <div className="proj-icon">{project.icon}</div>
              <div className="proj-title">{project.title}</div>
              <div className="proj-desc">{project.description}</div>
              <div className="proj-techs">
                {project.techs.map((tech) => (
                  <span key={tech} className="tech">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="proj-links">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proj-link"
                >
                  <GitHubIcon size={13} />
                  Source Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
