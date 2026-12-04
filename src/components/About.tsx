import SectionHeading from "./SectionHeading";

const AboutSection = () => (
  <section className="about container" id="about" aria-labelledby="about-title">
    <SectionHeading id="about-title" title="About" />
    <div className="about-copy">
      <p>I’m a UBC electrical engineering grad. Outside of software, I’m into powerlifting, bouldering, making music, and fashion.</p>
    </div>
  </section>
);

export default AboutSection;
