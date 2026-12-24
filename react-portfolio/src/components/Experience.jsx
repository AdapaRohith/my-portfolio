import { useEffect, useRef } from "react";
import { experience } from "../data.js";
import Section from "./Section.jsx";

export default function Experience() {
  const listRef = useRef(null);

  // The white line grows down the timeline as you scroll
  useEffect(() => {
    const list = listRef.current;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = list.getBoundingClientRect();
      const mark = window.innerHeight * 0.65;
      const progress = Math.min(1, Math.max(0, (mark - box.top) / box.height));
      list.style.setProperty("--progress", progress);
      for (const item of list.children) {
        item.classList.toggle("reached", item.getBoundingClientRect().top + 12 < mark);
      }
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <Section id="experience" title="Experience">
      <ol className="timeline" ref={listRef}>
        {experience.map((item) => (
          <li key={item.title}>
            <p className="when">{item.when}</p>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
