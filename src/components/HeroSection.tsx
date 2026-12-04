import { FaGithub, FaLinkedin } from "react-icons/fa";
import Sculpture from "./Sculpture";

const HeroSection = () => (
  <section className="hero" id="home" aria-labelledby="site-title">
    <div className="hero-inner container">
      <div className="hero-copy">
        <h1 id="site-title"><span>Kerry</span>{" "}<span>Zhang</span></h1>
        <p className="hero-role">Software developer</p>
        <ul className="hero-socials" role="list">
          <li>
            <a href="https://github.com/kerryz12" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/kerry-zhang-ee" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
      <Sculpture />
    </div>
  </section>
);

export default HeroSection;
