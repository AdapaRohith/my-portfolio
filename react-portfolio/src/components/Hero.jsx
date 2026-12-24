import { intro } from "../data.js";
import DotName from "./DotName.jsx";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <DotName text={intro.name.toUpperCase()} />
      <div className="hero-text">
        <h1>
          <span className="sr-only">Adapa {intro.name}. </span>
          {intro.role}
        </h1>
        <div>
          <p>{intro.line}</p>
          <div className="actions">
            <a className="button solid" href="#work">See my work</a>
            <a className="button" href="#contact">Email me</a>
          </div>
        </div>
      </div>
    </section>
  );
}
