type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <p className={`eyebrow ${light ? "text-white/55" : ""}`}>{eyebrow}</p>
      <h2 className={`section-title ${light ? "text-white" : ""}`}>{title}</h2>
      {description && (
        <p className={`section-description ${light ? "text-white/65" : ""}`}>
          {description}
        </p>
      )}
    </div>
  );
}
