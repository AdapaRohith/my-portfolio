import { useState } from "react";
import { projects } from "../data.js";
import Section from "./Section.jsx";

function Project({ project, index, open, onToggle }) {
  const [active, setActive] = useState(0);
  const image = project.images[active];
  const panel = `project-${index}`;

  return (
    <li className={`project ${open ? "open" : ""}`}>
      <h3>
        <button aria-expanded={open} aria-controls={panel} onClick={onToggle}>
          <span className="project-name">{project.name}</span>
          <span className="project-type">{project.type}, {project.year}</span>
          <span className="plus" aria-hidden="true" />
        </button>
      </h3>
      <div className="project-panel" id={panel} inert={!open}>
        <div className="project-inner">
          <div className="project-grid">
            <div className="project-text">
              <p>{project.text}</p>
              <ul className="skills-inline">
                {project.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
              <div className="links">
                {project.links.map(([label, url]) => (
                  <a key={url} href={url} target="_blank" rel="noopener noreferrer">{label}</a>
                ))}
              </div>
            </div>
            <div className="shots">
              <img key={image.src} className="shot" src={image.src} alt={image.alt} loading="lazy" />
              {project.images.length > 1 && (
                <div className="thumbs">
                  {project.images.map((item, i) => (
                    <button key={item.src} aria-label={`Show: ${item.alt}`} aria-pressed={i === active} onClick={() => setActive(i)}>
                      <img src={item.src} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function Work() {
  const [open, setOpen] = useState(0);
  return (
    <Section id="work" title="Work">
      <ul className="projects">
        {projects.map((project, i) => (
          <Project key={project.name} project={project} index={i} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
        ))}
      </ul>
    </Section>
  );
}
