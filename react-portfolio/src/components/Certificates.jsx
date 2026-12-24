import { useEffect, useRef, useState } from "react";
import { certificates } from "../data.js";
import Section from "./Section.jsx";

const details = (c) => [c.issuer, c.date].filter(Boolean).join(", ");

function Viewer({ index, onChange, onClose }) {
  const ref = useRef(null);
  const c = certificates[index];
  const total = certificates.length;
  const go = (by) => onChange((index + by + total) % total);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.documentElement.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <dialog
      ref={ref}
      className="viewer"
      aria-label={c.title}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => !e.target.closest("a, button") && onClose()}
    >
      <img key={c.src} src={c.src} alt={`${c.title} certificate`} />
      <div className="viewer-bar">
        <div className="viewer-text" aria-live="polite">
          <strong>{c.title}</strong>
          <span>{details(c)}</span>
          {c.text && <span className="viewer-more">{c.text}</span>}
        </div>
        <div className="viewer-actions">
          {c.verify && <a className="button" href={c.verify} target="_blank" rel="noopener noreferrer">Verify</a>}
          <button className="button" onClick={() => go(-1)}>Previous</button>
          <button className="button" onClick={() => go(1)}>Next</button>
          <button className="button solid" onClick={onClose}>Close</button>
        </div>
      </div>
    </dialog>
  );
}

export default function Certificates() {
  const [viewing, setViewing] = useState(-1);
  const [ends, setEnds] = useState([true, false]);
  const rail = useRef(null);

  const checkEnds = () => {
    const el = rail.current;
    const start = el.scrollLeft < 8;
    const end = el.scrollLeft + el.clientWidth > el.scrollWidth - 8;
    setEnds((old) => (old[0] === start && old[1] === end ? old : [start, end]));
  };
  useEffect(() => {
    checkEnds();
    window.addEventListener("resize", checkEnds);
    return () => window.removeEventListener("resize", checkEnds);
  }, []);
  const slide = (by) => rail.current.scrollBy({ left: by * rail.current.clientWidth * 0.8 });

  return (
    <Section id="certificates" title="Certificates">
      <div className="rail-controls">
        <button className="button" disabled={ends[0]} onClick={() => slide(-1)}>Back</button>
        <button className="button" disabled={ends[1]} onClick={() => slide(1)}>More</button>
      </div>
      <ul className="rail" ref={rail} onScroll={checkEnds}>
        {certificates.map((c, i) => (
          <li key={c.src} style={{ "--ratio": c.width / c.height }}>
            <button className="cert" onClick={() => setViewing(i)} aria-label={`Open ${c.title} certificate`}>
              <img src={c.src} width={c.width} height={c.height} alt="" loading="lazy" />
            </button>
            <h3>{c.title}</h3>
            <p>{details(c)}</p>
          </li>
        ))}
      </ul>
      {viewing >= 0 && <Viewer index={viewing} onChange={setViewing} onClose={() => setViewing(-1)} />}
    </Section>
  );
}
