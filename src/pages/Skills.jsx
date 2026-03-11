import { skills } from "../data/portfolio";
import { PageBackground } from "./Home";

const categories = [
  { key: "frontend", label: "Frontend",           sym: "◈" },
  { key: "backend",  label: "Backend",            sym: "⬡" },
  { key: "tools",    label: "Tools & Cloud",      sym: "◎" },
  { key: "learning", label: "Currently Learning", sym: "◐" },
];

const proficiency = [
  { name: "React + JavaScript",  level: 82 },
  { name: "Node.js + Express",   level: 75 },
  { name: "MongoDB + REST APIs", level: 78 },
  { name: "Frontend Design & UI",level: 85 },
  { name: "Git + Deployment",    level: 80 },
];

const S = {
  wrap:      { position: "relative", paddingTop: "8rem", paddingBottom: "6rem" },
  inner:     { maxWidth: "1100px", margin: "0 auto", padding: "0 2rem", position: "relative", zIndex: 1 },
  label:     { fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#00e5a0", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.75rem" },
  h1:        { fontSize: "clamp(2.2rem,5vw,3.2rem)", fontWeight: 900, letterSpacing: "-0.03em", marginBottom: "3rem" },
  accent:    { color: "#3b9eff" },
  catCard:   { background: "#0d1117", border: "1px solid #1f2d3d", borderRadius: 10, padding: "1.75rem", marginBottom: "1.25rem" },
  catHeader: { display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.4rem" },
  catSym:    { color: "#3b9eff", fontSize: "1rem" },
  catLabel:  { fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#6b8099", letterSpacing: "0.1em", textTransform: "uppercase" },
  iconGrid:  { display: "flex", flexWrap: "wrap", gap: "0.75rem" },
  profCard:  { background: "#0d1117", border: "1px solid #1f2d3d", borderRadius: 10, padding: "2rem", marginTop: "1.5rem" },
};

export default function Skills() {
  return (
    <div style={S.wrap}>
      <PageBackground />
      <div style={S.inner}>
        <p style={S.label}>// skills</p>
        <h1 style={S.h1}>My <span style={S.accent}>Tech Stack</span></h1>

        {categories.map(cat => (
          <div key={cat.key} style={S.catCard}>
            <div style={S.catHeader}>
              <span style={S.catSym}>{cat.sym}</span>
              <span style={S.catLabel}>{cat.label}</span>
            </div>
            <div style={S.iconGrid}>
              {skills[cat.key].map(skill => <SkillCard key={skill.name} skill={skill} />)}
            </div>
          </div>
        ))}

        <div style={S.profCard}>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#6b8099", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1.75rem" }}>Core Proficiency</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {proficiency.map(item => (
              <div key={item.name}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.4rem" }}>
                  <span style={{ fontSize: "0.875rem", color: "#e2eaf4" }}>{item.name}</span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "#3b9eff" }}>{item.level}%</span>
                </div>
                <div style={{ height: 4, background: "#1f2d3d", borderRadius: 2, overflow: "hidden" }}>
                  <div className="bar-fill" style={{ "--bar-target": `${item.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SkillCard({ skill }) {
  // needsWhiteBg: dark SVG icons (Express, GitHub, Railway, Render, Vercel) need a white bg to be visible
  const imgStyle = skill.needsWhiteBg
    ? { width: "100%", height: "100%", objectFit: "contain", filter: "invert(1) brightness(2)", padding: "2px" }
    : { width: "100%", height: "100%", objectFit: "contain" };

  return (
    <div
      style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem", background: "#131920", border: "1px solid #1f2d3d", borderRadius: 8, padding: "1rem", minWidth: 80, cursor: "default", transition: "all 0.2s" }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "#3b9eff"; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.background = "rgba(59,158,255,0.05)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "#1f2d3d"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.background = "#131920"; }}
    >
      <div style={{ width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <img
          src={skill.icon}
          alt={skill.name}
          style={imgStyle}
          onError={e => { e.target.style.display = "none"; }}
        />
      </div>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#6b8099", textAlign: "center", whiteSpace: "nowrap" }}>{skill.name}</span>
    </div>
  );
}
