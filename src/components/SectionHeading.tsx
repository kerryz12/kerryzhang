interface SectionHeadingProps {
  id: string;
  title: string;
}

const SectionHeading = ({ id, title }: SectionHeadingProps) => (
  <h2 id={id} className="section-title">{title}</h2>
);

export default SectionHeading;
