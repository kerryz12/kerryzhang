import Sculpture from "./Sculpture";

const HeroSection = () => (
  <section className="hero" id="home" aria-labelledby="site-title">
    <div className="hero-inner container">
      <div className="hero-copy">
        <h1 id="site-title"><span>Kerry</span>{" "}<span>Zhang</span></h1>
        <p className="hero-role">Software developer</p>
        <a className="hero-link" href="#projects">View work</a>
      </div>
      <Sculpture />
    </div>
  </section>
);

export default HeroSection;
