import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const cards = [
  {
    number: "01",
    label: "Personality",
    title: "ENFJ",
    lines: ["Curious", "Friendly", "Energetic"],
    accent: "bg-sky",
  },
  {
    number: "02",
    label: "My Story",
    title: "From roots to routes.",
    lines: [
      "Born in Henan",
      "Growing up in Shenzhen",
      "Exploring college life",
    ],
    accent: "bg-moss",
  },
  {
    number: "03",
    label: "My Goal",
    title: "Always moving.",
    lines: ["Keep learning.", "Keep creating.", "Keep exploring."],
    accent: "bg-ink",
  },
];

export default function About() {
  return (
    <section id="about" className="section-block">
      <div className="page-shell">
        <Reveal>
          <SectionHeading
            eyebrow="WHO AM I? / 关于我"
            title="Curious by nature."
            description="我相信成长不是一条直线，而是一系列值得被记住的小瞬间。"
          />
        </Reveal>

        <div className="about-intro">
          <Reveal>
            <p className="about-lead">你好，我是 Jimmy。</p>
          </Reveal>
          <Reveal delay={100}>
            <div className="about-copy">
              <p>我是一个喜欢探索的人：</p>
              <ul>
                <li>喜欢运动，让身体保持活力</li>
                <li>喜欢旅行，用脚步认识世界</li>
                <li>喜欢美食，寻找生活中的小惊喜</li>
                <li>喜欢学习，不断挑战新的领域</li>
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="about-card-grid">
          {cards.map((card, index) => (
            <Reveal key={card.label} delay={index * 100}>
              <article className="about-card">
                <div className="flex items-start justify-between">
                  <span className="card-number">{card.number}</span>
                  <span className={`card-dot ${card.accent}`} />
                </div>
                <p className="card-label">{card.label}</p>
                <h3>{card.title}</h3>
                <div className="card-lines">
                  {card.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <ArrowUpRight className="card-arrow" size={20} />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
