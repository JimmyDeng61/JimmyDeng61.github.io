import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import Reveal from "./Reveal";

const tags = [
  ["🎓", "Student"],
  ["🏸", "Badminton Lover"],
  ["🌏", "Explorer"],
  ["🤖", "AI Learner"],
];

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="page-shell hero-grid">
        <div className="hero-copy">
          <Reveal>
            <p className="eyebrow mb-5">HELLO, I&apos;M</p>
            <h1 className="hero-title">
              Jimmy <em>Deng</em>
            </h1>
          </Reveal>

          <Reveal delay={120}>
            <p className="hero-subtitle">
              A young explorer
              <br />
              capturing life,
              <br />
              growth and possibilities.
            </p>
            <p className="hero-cn">记录生活，探索世界，不断成长。</p>
          </Reveal>

          <Reveal delay={220}>
            <a className="primary-button" href="#moments">
              Explore My Journey
              <ArrowDownRight size={17} />
            </a>
          </Reveal>
        </div>

        <Reveal className="hero-photo-wrap" delay={140}>
          <div className="hero-photo-frame">
            <Image
              src="/images/hero-portrait.webp"
              alt="Jimmy 的个人照片占位图"
              fill
              priority
              sizes="(max-width: 768px) 88vw, 42vw"
              className="object-cover"
            />
            <span className="photo-index">01 / PORTRAIT</span>
          </div>
          <p className="photo-caption">
            Somewhere between who I was
            <br />
            and who I&apos;m becoming.
          </p>
        </Reveal>
      </div>

      <Reveal className="page-shell" delay={300}>
        <div className="tag-row">
          {tags.map(([emoji, label]) => (
            <div className="hero-tag" key={label}>
              <span>{emoji}</span>
              {label}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
