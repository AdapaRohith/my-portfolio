import { useEffect, useState } from "react";
import { intro, sections } from "../data.js";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");

  // Highlight the section being read
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main > section").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 761px)");
    const onWide = () => setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className={`header ${open ? "open" : ""}`}>
      <a className="logo" href="#top" onClick={() => setOpen(false)}>{intro.name}</a>
      <button className="menu-button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="menu" aria-label="Main">
        {sections.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-current={current === id ? "true" : undefined} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
