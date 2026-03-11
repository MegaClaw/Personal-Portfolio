import { Link } from "react-router-dom";
import { personalInfo } from "../data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ borderTop: "1px solid #1f2d3d", padding: "2rem 0", marginTop: "2rem" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
        <Link to="/" style={{ fontFamily: "var(--font-mono)", fontSize: "0.9rem" }}>
          <span style={{ color: "#3b9eff" }}>&lt;</span>mohit<span style={{ color: "#3b9eff" }}>/&gt;</span>
        </Link>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#3a4f63" }}>© {year} · Built with React + Tailwind · Deployed on Vercel</span>
        <a href={`mailto:${personalInfo.email}`} style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#6b8099", transition: "color 0.2s" }}
          onMouseEnter={e => e.currentTarget.style.color = "#3b9eff"}
          onMouseLeave={e => e.currentTarget.style.color = "#6b8099"}>
          {personalInfo.email}
        </a>
      </div>
    </footer>
  );
}
