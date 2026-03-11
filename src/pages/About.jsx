import { personalInfo } from "../data/portfolio";
import { Github, Linkedin, Mail } from "lucide-react";
import { PageBackground } from "./Home";
import profileImg from "../assets/pic.png"; // 👈 update path if needed

const S = {
  wrap:       { position: "relative", paddingTop: "8rem", paddingBottom: "6rem" },
  inner:      { maxWidth: "1100px", margin: "0 auto", padding: "0 2rem", position: "relative", zIndex: 1 },
  label:      { fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#00e5a0", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.75rem" },
  h1:         { fontSize: "clamp(2.2rem,5vw,3.2rem)", fontWeight: 900, letterSpacing: "-0.03em", marginBottom: "2rem" },
  accent:     { color: "#3b9eff" },
  profileWrap:{ display: "flex", alignItems: "center", gap: "1.25rem", marginBottom: "3.5rem" },
  avatar:     {
    width: 140, height: 140, borderRadius: "50%",
    objectFit: "cover", objectPosition: "center top",
    border: "2px solid #1f2d3d",
    boxShadow: "0 0 0 4px rgba(59,158,255,0.12)",
    flexShrink: 0,
    imageRendering: "auto",
  },
  avatarMeta: { display: "flex", flexDirection: "column", gap: "0.25rem" },
  avatarName: { fontWeight: 700, fontSize: "1rem", color: "#e2eaf4", letterSpacing: "-0.01em" },
  avatarRole: { fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#00e5a0", letterSpacing: "0.08em" },
  grid:       { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "4rem", alignItems: "start" },
  para:       { color: "#6b8099", fontSize: "0.975rem", lineHeight: 1.85, marginBottom: "1.1rem" },
  socials:    { display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "2rem" },
  socialBtn:  { display: "inline-flex", alignItems: "center", gap: "0.45rem", border: "1px solid #1f2d3d", borderRadius: 4, padding: "0.5rem 1rem", fontSize: "0.85rem", color: "#6b8099", transition: "all 0.2s", cursor: "pointer" },
  codeCard:   { background: "#0d1117", border: "1px solid #1f2d3d", borderRadius: 8, overflow: "hidden" },
  codeHeader: { display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.7rem 1rem", background: "#131920", borderBottom: "1px solid #1f2d3d" },
  codePre:    { fontFamily: "var(--font-mono)", fontSize: "0.78rem", lineHeight: 1.85, color: "#6b8099", padding: "1.25rem", whiteSpace: "pre", overflowX: "auto" },
};

export default function About() {
  return (
    <div style={S.wrap} className="animate-fade-up">
      <PageBackground />
      <div style={S.inner}>
        <p style={S.label}>// about me</p>
        <h1 style={S.h1}>Who I <span style={S.accent}>Am</span></h1>

        {/* ── Circular profile + name/role ── */}
        <div style={S.profileWrap}>
          <img src={profileImg} alt="Mohit" style={S.avatar} />
          <div style={S.avatarMeta}>
            <span style={S.avatarName}>Mohit</span>
            <span style={S.avatarRole}>Full-Stack Developer · Faridabad, India</span>
          </div>
        </div>

        <div style={S.grid}>
          <div>
            <p style={S.para}>{personalInfo.bio}</p>
            <p style={S.para}>{personalInfo.bio2}</p>
            <p style={S.para}>{personalInfo.bio3}</p>
            <div style={S.socials}>
              {[
                { href: personalInfo.github, icon: <Github size={15} />, label: "GitHub" },
                { href: personalInfo.linkedin, icon: <Linkedin size={15} />, label: "LinkedIn" },
                { href: `mailto:${personalInfo.email}`, icon: <Mail size={15} />, label: "Email" },
              ].map(({ href, icon, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" style={S.socialBtn}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#3b9eff"; e.currentTarget.style.color = "#3b9eff"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "#1f2d3d"; e.currentTarget.style.color = "#6b8099"; }}>
                  {icon} {label}
                </a>
              ))}
            </div>
          </div>

          <div style={S.codeCard}>
            <div style={S.codeHeader}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f57", display: "inline-block" }} />
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#febc2e", display: "inline-block" }} />
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#28c840", display: "inline-block" }} />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#6b8099", marginLeft: "0.5rem" }}>mohit.json</span>
            </div>
            <pre style={S.codePre}>{`{
  "role": "Full-Stack Developer",
  "location": "Faridabad, India",
  "stack": [
    "React", "Node.js",
    "Express", "MongoDB"
  ],
  "tools": [
    "GenAI / LLMs", "Vercel",
    "Railway", "Cloudinary"
  ],
  "learning": [
    "Python", "Agentic AI",
    "TypeScript"
  ],
  "open_to_work": true
}`}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}