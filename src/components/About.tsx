import SectionHeading from "./SectionHeading";

const AboutSection = () => (
  <section className="about container" id="about" aria-labelledby="about-title">
    <SectionHeading id="about-title" title="About" />
    <div className="about-copy">
      <p>I’m a UBC electrical engineering grad. Outside of software, I’m into powerlifting, bouldering, making music, and fashion.</p>
      <a className="track" href="https://open.spotify.com/track/6K4t31amVTZDgR3sKmwUJJ" target="_blank" rel="noopener noreferrer">
        Tame Impala · The Less I Know the Better
      </a>
    </div>
  </section>
);

export default AboutSection;
