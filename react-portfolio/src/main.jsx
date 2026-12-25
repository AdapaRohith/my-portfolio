import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import CertificatesPage from "./CertificatesPage.jsx";
import "./styles.css";

// index.html and certificates.html share this script
const root = document.getElementById("root");
const Page = root.dataset.page === "certificates" ? CertificatesPage : App;

function Site() {
  // Links like index.html#work arrive before the page is drawn, so jump there now
  useEffect(() => {
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
  }, []);
  return <Page />;
}

createRoot(root).render(<Site />);
