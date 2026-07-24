import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type PhotoProps = {
  src: string;
  alt: string;
  className?: string;
  label: string;
};

function Photo({ src, alt, className = "", label }: PhotoProps) {
  return (
    <figure className={`moment-photo ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 92vw, 46vw"
        className="object-cover"
      />
      <figcaption>{label}</figcaption>
    </figure>
  );
}

export default function LifeMoments() {
  return (
    <section id="moments" className="moments-section">
      <div className="page-shell">
        <Reveal>
          <SectionHeading
            eyebrow="LIFE MOMENTS / 生活切片"
            title="Scenes worth keeping."
            description="Not everything needs to be extraordinary to be remembered."
          />
        </Reveal>

        <div className="editorial-row sports-row">
          <Reveal className="editorial-copy">
            <span className="category-number">01</span>
            <p className="category-kicker">🏸 SPORTS</p>
            <h3>Discipline creates confidence.</h3>
            <p>
              Campus badminton competition.
              <br />
              Won second place in mixed doubles.
            </p>
          </Reveal>
          <Reveal className="sports-photo" delay={120}>
            <Photo
              src="/images/moment-sports.webp"
              alt="校园羽毛球比赛照片占位图"
              label="BADMINTON / CAMPUS"
            />
          </Reveal>
        </div>

        <div className="travel-block">
          <Reveal className="travel-heading">
            <span className="category-number">02</span>
            <p className="category-kicker">🌏 TRAVEL</p>
            <h3>Every journey leaves a mark.</h3>
          </Reveal>
          <div className="travel-grid">
            <Reveal delay={60}>
              <Photo
                src="/images/travel-disney.webp"
                alt="香港迪士尼旅行照片占位图"
                label="HONG KONG DISNEY"
              />
            </Reveal>
            <Reveal delay={140}>
              <Photo
                src="/images/travel-beijing.webp"
                alt="北京什刹海旅行照片占位图"
                label="BEIJING / SHICHAHAI"
              />
            </Reveal>
            <Reveal delay={220}>
              <Photo
                src="/images/travel-guangzhou.webp"
                alt="广州新年旅行照片占位图"
                label="GUANGZHOU / NEW YEAR"
              />
            </Reveal>
          </div>
        </div>

        <div className="editorial-row food-row">
          <Reveal className="food-photo">
            <Photo
              src="/images/moment-food.webp"
              alt="日常美食探索照片占位图"
              label="DAILY TASTE / 2026"
            />
          </Reveal>
          <Reveal className="editorial-copy" delay={120}>
            <span className="category-number">03</span>
            <p className="category-kicker">🍜 FOOD</p>
            <h3>Small happiness, served daily.</h3>
            <p>
              Food exploration.
              <br />
              Finding tiny surprises in ordinary days.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
