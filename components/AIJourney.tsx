import { Sparkles } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const timeline = [
  {
    index: "01",
    year: "2026",
    title: "Started exploring ChatGPT.",
    text: "Curiosity became a new way of learning.",
  },
  {
    index: "02",
    year: "2026",
    title: "Started learning Codex.",
    text: "Ideas began turning into real things.",
  },
  {
    index: "03",
    year: "2026",
    title: "Built my first personal website with AI.",
    text: "This digital diary found its first home.",
  },
];

export default function AIJourney() {
  return (
    <section id="ai-journey" className="section-block ai-section">
      <div className="page-shell">
        <Reveal>
          <SectionHeading
            eyebrow="MY AI JOURNEY / 探索进行时"
            title="Learning in public."
            description="A living timeline — to be continued."
          />
        </Reveal>

        <div className="timeline">
          {timeline.map((item, index) => (
            <Reveal delay={index * 100} key={item.index}>
              <article className="timeline-item">
                <div className="timeline-index">{item.index}</div>
                <div className="timeline-year">{item.year}</div>
                <div className="timeline-content">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
          <Reveal delay={300}>
            <div className="timeline-future">
              <Sparkles size={18} />
              <span>Next chapter loading...</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
