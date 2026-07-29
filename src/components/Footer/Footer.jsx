import "./Footer.css";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-logo">
          <h2>Chiranth<span>.</span></h2>
          <p>Building modern and responsive web applications.</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#hero">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-social">
          <h3>Connect</h3>

          <a
            href="https://github.com/chiranth-cloud"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/chiranth-akhilesh-99a497303/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="mailto:yourmail@gmail.com"
          >
            Email
          </a>
        </div>

      </div>

      <hr />

      <div className="footer-bottom">

        <p>
          © {year} Chiranth R. All Rights Reserved.
        </p>

        <a href="#hero" className="back-top">
          ↑ Back to Top
        </a>

      </div>

    </footer>
  );
};

export default Footer;