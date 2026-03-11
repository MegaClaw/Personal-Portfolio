import { useState, useEffect } from "react";
import { Download, Maximize2, X } from "lucide-react";
import { PageBackground } from "./Home";

const RESUME_URL = "/resume.pdf";

export default function Resume() {
  const [fullscreen, setFullscreen] = useState(false);

  // When fullscreen opens: lock body scroll BUT allow scrolling inside the modal iframe
  useEffect(() => {
    if (fullscreen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [fullscreen]);

  useEffect(() => {
    const handler = e => { if (e.key === "Escape") setFullscreen(false); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = RESUME_URL; a.download = "Mohit_Resume.pdf";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  };

  return (
    <div style={{ position: "relative", paddingTop: "8rem", paddingBottom: "6rem" }}>
      <PageBackground />
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem", position: "relative", zIndex: 1 }} className="animate-fade-up">
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#00e5a0", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.75rem" }}>// resume</p>
        <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.2rem)", fontWeight: 900, letterSpacing: "-0.03em", marginBottom: "0.5rem" }}>
          My <span style={{ color: "#3b9eff" }}>Resume</span>
        </h1>
        <p style={{ color: "#6b8099", fontSize: "0.9rem", marginBottom: "2rem" }}>
          Click the preview box to view fullscreen · Download anytime
        </p>

        {/* Download button */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "1rem" }}>
          <button onClick={handleDownload}
            style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", border: "1px solid #3b9eff", color: "#3b9eff", fontWeight: 600, fontSize: "0.875rem", padding: "0.6rem 1.3rem", borderRadius: 4, background: "transparent", cursor: "pointer", fontFamily: "var(--font-display)", transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.background = "#3b9eff"; e.currentTarget.style.color = "#000"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#3b9eff"; }}>
            <Download size={15} /> Download Resume
          </button>
        </div>

        {/* Preview box — pointer-events:none on iframe so click passes to wrapper */}
        <div
          onClick={() => window.open(RESUME_URL, "_blank")}
          style={{ position: "relative", width: "100%", height: 680, borderRadius: 10, border: "1px solid #1f2d3d", overflow: "hidden", cursor: "pointer", background: "#0d1117", transition: "border-color 0.25s, box-shadow 0.25s" }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "#3b9eff"; e.currentTarget.style.boxShadow = "0 0 0 2px rgba(59,158,255,0.15)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "#1f2d3d"; e.currentTarget.style.boxShadow = "none"; }}
        >
          <div style={{ position: "absolute", top: 16, right: 16, zIndex: 2, display: "flex", alignItems: "center", gap: "0.4rem", background: "rgba(8,11,16,0.8)", backdropFilter: "blur(8px)", border: "1px solid #1f2d3d", borderRadius: 6, padding: "0.5rem 0.85rem", fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "#6b8099", pointerEvents: "none" }}>
            <Maximize2 size={14} /> Click to open in new tab
          </div>
          <iframe
            src={`${RESUME_URL}#toolbar=0&navpanes=0&scrollbar=0`}
            title="Resume PDF"
            style={{ width: "100%", height: "100%", border: "none", display: "block", pointerEvents: "none" }}
          />
        </div>

        {/* Fullscreen lightbox — overflow:auto on modal so PDF scrolls inside */}
        {fullscreen && (
          <div
            onClick={() => setFullscreen(false)}
            className="animate-fade-in"
            style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: "1.5rem", background: "rgba(0,0,0,0.92)", overflowY: "auto" }}
          >
            <button
              onClick={e => { e.stopPropagation(); setFullscreen(false); }}
              style={{ position: "fixed", top: 20, right: 20, zIndex: 201, display: "flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, background: "#1a2230", border: "1px solid #1f2d3d", borderRadius: 8, color: "#e2eaf4", cursor: "pointer", transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#3b9eff"; e.currentTarget.style.color = "#000"; e.currentTarget.style.borderColor = "#3b9eff"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#1a2230"; e.currentTarget.style.color = "#e2eaf4"; e.currentTarget.style.borderColor = "#1f2d3d"; }}>
              <X size={20} />
            </button>

            {/* Modal — overflow:auto lets the PDF scroll */}
            <div
              onClick={e => e.stopPropagation()}
              style={{ width: "100%", maxWidth: 960, height: "90vh", background: "#0d1117", border: "1px solid #1f2d3d", borderRadius: 12, overflow: "auto", boxShadow: "0 25px 60px rgba(0,0,0,0.6)", flexShrink: 0 }}>
              <iframe
                src={RESUME_URL}
                title="Resume Fullscreen"
                style={{ width: "100%", height: "100%", border: "none", display: "block", minHeight: "90vh" }}
              />
            </div>

            <p style={{ position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)", fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#3a4f63", whiteSpace: "nowrap" }}>
              Press <kbd style={{ background: "#1a2230", border: "1px solid #1f2d3d", padding: "0.1rem 0.4rem", borderRadius: 3, color: "#6b8099" }}>Esc</kbd> or click outside to close
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
