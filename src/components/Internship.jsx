const Internship = () => {
  return (
    <>
      <section className="heading-section">
        <h2 className="page-title">MY INTERNSHIP PAGE</h2>
      </section>

      <section className="skills-wrapper">
        <SkillBox title="WEB TECHNOLOGY" desc="HTML, CSS and JavaScript" />
        <SkillBox title="PYTHON" desc="Core & Advanced Python" />
      </section>
    </>
  );
};

const SkillBox = ({ title, desc }) => {
  return (
    <div className="skill-box glow">
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
};

export default Internship;
