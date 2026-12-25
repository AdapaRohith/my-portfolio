import { useState } from "react";
import { certificateGroups } from "./data.js";
import Header from "./components/Header.jsx";
import Section from "./components/Section.jsx";
import CertificateEntry from "./components/CertificateEntry.jsx";
import CertificateViewer from "./components/CertificateViewer.jsx";

// Every certificate in page order, so the sides keep alternating between groups
const all = certificateGroups.flatMap((group) =>
  group.certificates.map((c) => ({ ...c, issuer: group.name, group: group.id }))
);

// The holders on the page: one per certificate, or one for a whole swipe group.
// Their images go left, right, left, right down the page.
const holders = certificateGroups.flatMap((group) => {
  const items = all.filter((c) => c.group === group.id);
  return group.swipe ? [items] : items.map((c) => [c]);
});

export default function CertificatesPage() {
  const [viewing, setViewing] = useState(-1);

  return (
    <>
      <a className="skip" href="#google">Skip to content</a>
      <Header page="certificates" />
      <main id="top">
        <div className="page-head">
          <h1>Certificates</h1>
          <p>{all.length} certificates, grouped by who issued them. Click one to see it full screen.</p>
          <nav className="jump" aria-label="Issuers">
            {certificateGroups.map(({ id, name }) => <a key={id} className="button" href={`#${id}`}>{name}</a>)}
          </nav>
        </div>
        {certificateGroups.map((group) => (
          <Section key={group.id} id={group.id} title={group.name} className="cert-group">
            <div className="entries">
              {holders.map((items, i) => items[0].group === group.id && (
                <CertificateEntry key={items[0].src} items={items} flip={i % 2 === 1} onOpen={(c) => setViewing(all.indexOf(c))} />
              ))}
            </div>
          </Section>
        ))}
        <div className="page-foot">
          <a className="button" href="index.html#certificates">Back to home</a>
        </div>
      </main>
      {viewing >= 0 && (
        <CertificateViewer certificates={all} index={viewing} onChange={setViewing} onClose={() => setViewing(-1)} />
      )}
    </>
  );
}
