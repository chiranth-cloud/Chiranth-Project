import "./Skills.css";

const skills = [
  {
    name: "HTML5",
    level: "95%",
    icon: "🌐",
  },
  {
    name: "CSS3",
    level: "90%",
    icon: "🎨",
  },
  {
    name: "JavaScript",
    level: "85%",
    icon: "⚡",
  },
  {
    name: "React",
    level: "80%",
    icon: "⚛️",
  },
  {
    name: "Node.js",
    level: "70%",
    icon: "🟢",
  },
  {
    name: "Git & GitHub",
    level: "85%",
    icon: "🐙",
  },
];

const Skills = () => {
  return (
    <section className="skills" id="skills">
      <div className="skills-container">
        <h2>My Skills</h2>

        <p className="skills-text">
          These are the technologies I use to build responsive,
          modern, and interactive web applications.
        </p>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill.name}>
              <div className="skill-icon">{skill.icon}</div>

              <h3>{skill.name}</h3>

              <div className="progress-bar">
                <div
                  className="progress"
                  style={{ width: skill.level }}
                >
                  {skill.level}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;