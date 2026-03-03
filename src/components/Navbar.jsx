import { FaDownload } from "react-icons/fa";
import Bharati from "../../src/assets/Bharati cv.pdf"
const Navbar = ({ name }) => {
  return (
    <nav>
      <div className="leftnav">
        <h2>{name}</h2>
      </div>

      <div className="midnav">
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Internship</a>
        <a href="#">Contact</a>
      </div>

      <div className="rightnav">
        <a href={Bharati} download>
          <button className="navbtn">
            Download CV <FaDownload />
          </button>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
