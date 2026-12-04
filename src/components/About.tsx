import MusicPlayer from "./MusicPlayer";
import SectionHeading from "./SectionHeading";
import { currentTrack } from "../data/currentTrack";

const AboutSection = () => (
  <section className="about graph-paper" id="about" aria-labelledby="about-title">
    <div className="about-inner container">
      <div className="about-copy">
        <SectionHeading id="about-title" title="About" />
        <p>I’m a UBC electrical engineering grad. Outside of software, I’m into powerlifting, bouldering, making music, and fashion.</p>
      </div>
      <MusicPlayer track={currentTrack} />
    </div>
  </section>
);

export default AboutSection;
