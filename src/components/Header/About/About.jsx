import "./About.css";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-image">
        <img
          src="/images/profile.jpg"
          alt="Chiranth R"
        />
      </div>

      <div className="about-content">
        <h2>About Me</h2>

        <p>
          Hello! I'm <span>Chiranth R</span>, a passionate Full Stack Web
          Developer from Bengaluru, India. I enjoy creating modern, responsive,
          and user-friendly websites that provide an excellent user experience.
        </p>

        <p>
          I have a strong interest in frontend development using React and
          JavaScript while continuously expanding my backend knowledge with
          Node.js and Express.
        </p>

        <p>
          I love solving real-world problems through code and I'm always eager
          to learn new technologies and improve my development skills.
        </p>

        <div className="about-info">
          <div className="info-card">
            <h3>🎓 Education</h3>
            <p>B.Tech - Computer Science</p>
          </div>

          <div className="info-card">
            <h3>📍 Location</h3>
            <p>Bengaluru, Karnataka</p>
          </div>

          <div className="info-card">
            <h3>💼 Experience</h3>
            <p>Frontend Projects & Freelance Learning</p>
          </div>

          <div className="info-card">
            <h3>🚀 Goal</h3>
            <p>Become a Full Stack Developer</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;