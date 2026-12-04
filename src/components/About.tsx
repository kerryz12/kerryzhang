import SectionHeading from "./SectionHeading";

const AboutSection = () => (
  <section className="about" id="about" aria-labelledby="about-title">
    <SectionHeading id="about-title" title="About" />
    <p>Outside of software, I’m into powerlifting, bouldering, making music, and fashion.</p>
    <div className="track">
      <span className="track-label">On repeat</span>
      <a
        href="https://open.spotify.com/track/6K4t31amVTZDgR3sKmwUJJ"
        target="_blank"
        rel="noopener noreferrer"
      >
        The Less I Know the Better <span>by Tame Impala</span>
      </a>
    </div>
  </section>
);

export default AboutSection;
