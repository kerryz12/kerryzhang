const Footer = () => (
  <footer className="site-footer container">
    <p>© {new Date().getFullYear()} Kerry Zhang</p>
    <nav aria-label="Contact and profiles">
      <ul className="contact-links">
        <li><a href="mailto:kerryzhang12@gmail.com">Email</a></li>
        <li>
          <a href="https://github.com/kerryz12" target="_blank" rel="noopener noreferrer">GitHub</a>
        </li>
        <li>
          <a href="https://www.linkedin.com/in/kerry-zhang-ee" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </li>
      </ul>
    </nav>
  </footer>
);

export default Footer;
