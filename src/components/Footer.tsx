import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => (
  <footer className="site-footer container">
    <p>© {new Date().getFullYear()} Kerry Zhang</p>
    <nav aria-label="Contact and profiles">
      <ul className="contact-links" role="list">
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
        <li>
          <a href="mailto:kerryzhang12@gmail.com" aria-label="Email">
            <FaEnvelope aria-hidden="true" />
          </a>
        </li>
      </ul>
    </nav>
  </footer>
);

export default Footer;
