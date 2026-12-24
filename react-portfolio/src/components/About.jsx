import { about, skills } from "../data.js";
import Section from "./Section.jsx";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="about-grid">
        <img className="portrait" src="images/rohith.webp" width="720" height="720" alt="Adapa Rohith" loading="lazy" />
        <div className="about-text">
          {about.text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <dl>
            {skills.map(([group, list]) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>{list}</dd>
              </div>
            ))}
            <div>
              <dt>Education</dt>
              <dd>{about.education}</dd>
            </div>
          </dl>
        </div>
      </div>
    </Section>
  );
}
