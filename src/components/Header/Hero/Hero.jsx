import "./Hero.css";

const Hero = () => {
  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good Morning"
      : hour < 17
      ? "Good Afternoon"
      : "Good Evening";

  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <p className="greeting">{greeting} 👋</p>

        <h1>
          Hi, I'm <span>Chiranth R</span>
        </h1>

        <h2>Full Stack Web Developer</h2>

        <p className="hero-description">
          I build responsive, user-friendly, and modern web applications using
          HTML, CSS, JavaScript, React, and Node.js. I love transforming ideas
          into interactive digital experiences.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View Projects
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="/images/profile.jpg"
          alt="Chiranth"
        />
      </div>
    </section>
  );
};

export default Hero;