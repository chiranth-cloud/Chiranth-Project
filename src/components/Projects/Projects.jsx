import "./Projects.css";

const projects = [
  {
    id: 1,
    title: "Weather App",
    image: "/images/weather.webp",
    description:
      "A responsive weather application that fetches real-time weather data using the OpenWeather API.",
    tech: ["React", "CSS", "API"],
    github: "https://github.com/yourusername/weather-app",
    live: "https://your-weather-app.netlify.app",
  },

  {
    id: 2,
    title: "Netflix Clone",
    image: "/images/netflix.png",
    description:
      "A Netflix-inspired movie streaming interface with responsive UI and movie listings.",
    tech: ["React", "Firebase", "CSS"],
    github: "https://github.com/yourusername/netflix-clone",
    live: "https://your-netflix-clone.netlify.app",
  },

  {
    id: 3,
    title: "Music Player",
    image: "/images/music-player.png",
    description:
      "Modern music player with play, pause, playlists, and responsive design.",
    tech: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/yourusername/music-player",
    live: "https://your-music-player.netlify.app",
  },
];

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <div className="projects-container">

        <h2>My Projects</h2>

        <p className="projects-text">
          Here are some of the projects I've built while learning and improving
          my web development skills.
        </p>

        <div className="projects-grid">

          {projects.map((project) => (
            <div className="project-card" key={project.id}>

              <img
                src={project.image}
                alt={project.title}
              />

              <div className="project-content">

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.tech.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                <div className="project-buttons">

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="live-btn"
                  >
                    Live Demo
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="github-btn"
                  >
                    GitHub
                  </a>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;