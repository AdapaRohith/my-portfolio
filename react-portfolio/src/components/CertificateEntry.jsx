import { useEffect, useRef, useState } from "react";

// One holder on the certificates page: image on one side, text on the other.
// With several items, the images can be swiped, dragged with the mouse, or
// moved with the buttons, and the text changes to match.
export default function CertificateEntry({ items, flip, onOpen }) {
  const entry = useRef(null);
  const track = useRef(null);
  const drag = useRef(null);
  const [shown, setShown] = useState(false);
  const [active, setActive] = useState(0);
  const many = items.length > 1;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(entry.current);
    return () => observer.disconnect();
  }, []);

  const show = (i) => {
    const el = track.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: i * el.clientWidth, behavior: calm ? "instant" : "smooth" });
  };
  const onScroll = () => {
    const el = track.current;
    setActive(Math.min(items.length - 1, Math.max(0, Math.round(el.scrollLeft / el.clientWidth))));
  };

  // Touch screens swipe by themselves. This adds dragging with a mouse.
  const onMouseDown = (e) => {
    if (!many || e.button !== 0) return;
    const el = track.current;
    const start = Math.round(el.scrollLeft / el.clientWidth);
    drag.current = { moved: false };
    const move = (m) => {
      const by = m.clientX - e.clientX;
      if (Math.abs(by) > 5 && !drag.current.moved) {
        drag.current.moved = true;
        el.classList.add("dragging");
      }
      if (drag.current.moved) el.scrollTo({ left: start * el.clientWidth - by, behavior: "instant" });
    };
    const up = (m) => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
      if (!drag.current.moved) return;
      const by = m.clientX - e.clientX;
      const step = Math.abs(by) > el.clientWidth * 0.15 ? -Math.sign(by) : 0;
      show(Math.min(items.length - 1, Math.max(0, start + step)));
      setTimeout(() => {
        el.classList.remove("dragging");
        drag.current = null;
      }, 450);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  };
  const open = (c) => {
    // Letting go after a drag is not a click
    if (drag.current?.moved) {
      drag.current = null;
      return;
    }
    onOpen(c);
  };

  return (
    <article ref={entry} className={`entry ${flip ? "flip" : ""} ${shown ? "in" : ""}`}>
      <div className="entry-media" style={{ "--ratio": items[0].width / items[0].height }}>
        <div className={many ? "track" : undefined} ref={track} onScroll={many ? onScroll : undefined} onMouseDown={onMouseDown}>
          {items.map((c, i) => (
            <button
              key={c.src}
              className="entry-image"
              tabIndex={i === active ? 0 : -1}
              onClick={() => open(c)}
              aria-label={`Open ${c.title} certificate`}
            >
              <img src={c.src} width={c.width} height={c.height} alt="" draggable="false" loading={many ? "eager" : "lazy"} />
            </button>
          ))}
        </div>
        {many && (
          <div className="swipe-bar">
            <button className="button" disabled={active === 0} onClick={() => show(active - 1)}>Back</button>
            <div className="dots">
              {items.map((c, i) => (
                <button key={c.src} aria-label={`Show ${c.title}`} aria-current={i === active ? "true" : undefined} onClick={() => show(i)}>
                  <span />
                </button>
              ))}
            </div>
            <button className="button" disabled={active === items.length - 1} onClick={() => show(active + 1)}>Next</button>
          </div>
        )}
      </div>
      <div className="entry-texts" aria-live={many ? "polite" : undefined}>
        {items.map((c, i) => (
          <div key={c.src} className={`entry-text ${i === active ? "active" : ""}`}>
            <h3>{c.title}</h3>
            {c.date && <p className="date">{c.date}</p>}
            <p>{c.text}</p>
            {c.covers && <p className="covers">Covers: {c.covers}.</p>}
            {c.verify && (
              <div className="actions">
                <a className="button" href={c.verify} target="_blank" rel="noopener noreferrer">Verify on Coursera</a>
              </div>
            )}
          </div>
        ))}
      </div>
    </article>
  );
}
