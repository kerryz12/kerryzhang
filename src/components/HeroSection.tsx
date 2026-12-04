import Constellation from "./Constellation";

const HeroSection = () => (
  <section className="hero" id="home" aria-labelledby="site-title">
    <div className="hero-copy">
      <h1 id="site-title">Kerry Zhang</h1>
      <p className="hero-role">Software developer</p>
      <p className="hero-description">
        I’m a UBC electrical engineering grad with experience in full-stack web development and embedded systems.
      </p>
      <a className="hero-link" href="#projects">View work</a>
    </div>
    <Constellation />
  </section>
);

export default HeroSection;
