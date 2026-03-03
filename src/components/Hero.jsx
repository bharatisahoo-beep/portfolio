import { FaInstagram } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import Profile from "../../src/assets/profile.jpeg"
const Hero = ({ main_title,title, subtitle, showHireButton }) => {
  return (
    <section className="hero">
      <div className="hero-left">
        <h2 className="main-title">{main_title}</h2><br/>
        <h1 className="title">{title}</h1>
        <p className="subtitle">{subtitle}</p>

        {showHireButton && <button className="hire-btn">Hire Me</button>}<br/><br/>
        <div className="social-icons">
          <a href="https://www.instagram.com/preeti_princess_1723"><FaInstagram /></a>
          <a href="https://github.com/bharatisahoo-beep"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/bharati-sahoo-500b00380"><FaLinkedin /></a>
        </div>
      </div>

      <div className="hero-right">
        <div className="image-box">
          <img src={Profile} alt="profile" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
