import {
  Navbar,
  HeroSection,
  AboutSection,
  ProjectsSection,
  SkillsSection,
  MusicSection,
  Footer,
} from "./components";

const App = () => (
  <div className="site-shell">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Navbar />
    <main id="main-content" tabIndex={-1}>
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
      <MusicSection />
      <AboutSection />
    </main>
    <Footer />
  </div>
);

export default App;
