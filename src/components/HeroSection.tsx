import { FaGithub, FaLinkedin } from "react-icons/fa";
import { ChevronDown } from "lucide-react";
import HeroParticles from "./HeroParticles";

const HeroSection = () => (
  <section className="hero" id="home" aria-labelledby="site-title">
    <HeroParticles />
    <div className="hero-inner container">
      <div className="hero-copy">
        <h1 id="site-title">Hello, I’m <span>Kerry Zhang</span></h1>
        <p className="hero-role">Software Developer</p>
        <ul className="hero-socials" role="list">
          <li>
            <a href="https://www.linkedin.com/in/kerry-zhang-ee" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href="https://github.com/kerryz12" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </div>
    <a className="hero-scroll" href="#projects" aria-label="Scroll to projects">
      <ChevronDown size={28} aria-hidden="true" />
    </a>
  </section>
);

export default HeroSection;
