import { certificateGroups } from "../data.js";
import Section from "./Section.jsx";

// Home page: one row per issuer, linking to that group on the certificates page
export default function Certificates() {
  return (
    <Section id="certificates" title="Certificates">
      <ul className="issuers">
        {certificateGroups.map(({ id, name, certificates }) => (
          <li key={id}>
            <a href={`certificates.html#${id}`}>
              <img src={certificates[0].src} alt="" loading="lazy" />
              <h3>{name}</h3>
              <p>{certificates.map((c) => c.title).join(", ")}</p>
              <span className="count">
                {certificates.length} {certificates.length === 1 ? "certificate" : "certificates"}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <a className="button" href="certificates.html">View all certificates</a>
    </Section>
  );
}
