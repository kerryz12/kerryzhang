const Navbar = () => (
  <header className="site-header">
    <div className="header-inner container">
      <a className="brand" href="#home" aria-label="Kerry Zhang, home">
        kerry zhang
      </a>
      <nav aria-label="Main">
        <ul className="nav-links">
          <li><a href="#projects">Work</a></li>
          <li><a href="#about">About</a></li>
          <li>
            <a
              className="resume-link"
              href={`${import.meta.env.BASE_URL}Kerry_Zhang_Resume.pdf`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Résumé
            </a>
          </li>
        </ul>
      </nav>
    </div>
    <div className="scroll-progress" aria-hidden="true" />
  </header>
);

export default Navbar;
