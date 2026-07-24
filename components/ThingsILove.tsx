import { BookOpen, Headphones, Music2 } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function ThingsILove() {
  return (
    <section id="loves" className="loves-section">
      <div className="page-shell">
        <Reveal>
          <SectionHeading
            eyebrow="THINGS I LOVE / 热爱清单"
            title="The soundtrack & the pages."
            light
          />
        </Reveal>

        <div className="loves-grid">
          <Reveal>
            <article className="music-panel">
              <div className="panel-icon">
                <Headphones size={22} />
              </div>
              <p className="panel-kicker">CURRENTLY LISTENING</p>
              <h3>Music</h3>

              <div className="genre-list">
                <div className="genre featured">
                  <span>01</span>
                  <div>
                    <h4>Rap</h4>
                    <p>Ma Siwei · Tizzy T</p>
                  </div>
                  <Music2 size={18} />
                </div>
                {["R&B", "Pop", "Emotional songs"].map((genre, index) => (
                  <div className="genre" key={genre}>
                    <span>0{index + 2}</span>
                    <h4>{genre}</h4>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal delay={140}>
            <article className="book-panel">
              <div className="panel-icon light-icon">
                <BookOpen size={22} />
              </div>
              <p className="panel-kicker">BOOKS THAT INFLUENCED ME</p>
              <div className="book-cover">
                <span>HOW TO</span>
                <strong>WIN FRIENDS</strong>
                <i>and</i>
                <strong>INFLUENCE PEOPLE</strong>
                <small>DALE CARNEGIE</small>
              </div>
              <blockquote>
                “The ideas I return to when learning how to understand people.”
              </blockquote>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
