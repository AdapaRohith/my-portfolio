import { useEffect, useRef } from "react";

// One certificate, fitted to the screen
export default function CertificateViewer({ certificates, index, onChange, onClose }) {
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
          <span>{[c.issuer, c.date].filter(Boolean).join(", ")}</span>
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
