import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const sections = [
  { label: "Work", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Music", id: "music" },
  { label: "About", id: "about" },
];

const Navbar = () => {
  const [floating, setFloating] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setFloating(window.scrollY > 32);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className="site-header"
      data-floating={floating}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="header-inner container">
        <a className="brand" href="#home" aria-label="Kerry Zhang, home" onClick={() => setOpen(false)}>
          kerry zhang
        </a>
        <button
          ref={menuButton}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
        </button>
        <nav id="main-nav" aria-label="Main" data-open={open}>
          <ul className="nav-links">
            {sections.map(({ label, id }) => (
              <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)}>{label}</a></li>
            ))}
            <li>
              <a
                className="resume-link"
                href={`${import.meta.env.BASE_URL}Kerry_Zhang_Resume.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                Resume
              </a>
            </li>
          </ul>
        </nav>
        <div className="scroll-progress" aria-hidden="true" />
      </div>
    </header>
  );
};

export default Navbar;
