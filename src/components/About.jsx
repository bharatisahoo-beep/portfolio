const About = () => {
  return (
    <section className="about-section">
      <h1 className="page-title">About Me</h1>

      <div className="intro-card">
        <h2>Introduction</h2>
        <p>
          Hi, I'm Bharati — a passionate Full Stack Developer skilled in Python
          and Django. I build scalable web applications with clean UI and
          user-centric design.
        </p>
      </div>

      <h2 className="skills-title">Skills</h2>

      <div className="skills-container">
        <div className="skill-category">
          <h3>Frontend</h3>
          <span className="skill-card">HTML5</span>
          <span className="skill-card">CSS3</span>
          <span className="skill-card">JavaScript</span>
        </div>

        <div className="skill-category">
          <h3>Backend</h3>
          <span className="skill-card">Python</span>
          <span className="skill-card">Django</span>
        </div>
        <div className="skill-category">
          <h3>Database</h3>
          <span className="skill-card">MY SQL</span>
        </div>
      </div>
    </section>
  );
};

export default About;
