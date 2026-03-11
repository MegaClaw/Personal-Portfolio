import { projects } from "../data/portfolio";
import { ExternalLink, Github } from "lucide-react";
import { PageBackground } from "./Home";

const C = {
  wrap:   { position: "relative", paddingTop: "8rem", paddingBottom: "6rem" },
  inner:  { maxWidth: "1100px", margin: "0 auto", padding: "0 2rem", position: "relative", zIndex: 1 },
  label:  { fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#00e5a0", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.75rem" },
  h1:     { fontSize: "clamp(2.2rem,5vw,3.2rem)", fontWeight: 900, letterSpacing: "-0.03em", marginBottom: "0.5rem" },
  accent: { color: "#3b9eff" },
  sub:    { color: "#6b8099", fontSize: "0.95rem", marginBottom: "3rem" },
  list:   { display: "flex", flexDirection: "column", gap: "1.5rem" },
};

export default function Projects() {
  return (
    <div style={C.wrap} className="animate-fade-up">
      <PageBackground />
      <div style={C.inner}>
        <p style={C.label}>// projects</p>
        <h1 style={C.h1}>Things I've <span style={C.accent}>Built</span></h1>
        <p style={C.sub}>Real projects, real deployments, real users.</p>
        <div style={C.list}>
          {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  return (
    <div className="animate-fade-up"
      style={{ background: "#0d1117", border: "1px solid #1f2d3d", borderLeft: `3px solid ${project.color}`, borderRadius: 10, overflow: "hidden", transition: "transform 0.25s, box-shadow 0.25s", animationDelay: `${index * 0.1}s`, display: "flex", flexWrap: "wrap" }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.4)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
      <div style={{ flex: "1 1 300px", padding: "2rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "#3a4f63" }}>0{project.id}</span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.08em", textTransform: "uppercase", color: project.color }}>{project.highlight}</span>
        <h2 style={{ fontSize: "1.4rem", fontWeight: 800, letterSpacing: "-0.02em" }}>{project.title}</h2>
        <p style={{ color: "#6b8099", fontSize: "0.875rem", lineHeight: 1.75, maxWidth: 600 }}>{project.description}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
          {project.tags.map(t => <span key={t} style={{ background: "rgba(59,158,255,0.08)", border: "1px solid rgba(59,158,255,0.2)", color: "#3b9eff", fontFamily: "var(--font-mono)", fontSize: "0.7rem", padding: "0.25rem 0.6rem", borderRadius: 3 }}>{t}</span>)}
        </div>
      </div>
      <div style={{ position: "relative", flex: "0 0 280px", minHeight: 200, overflow: "hidden" }}>
        <img src={project.image} alt={project.title}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.3, transition: "opacity 0.4s" }}
          onMouseEnter={e => e.target.style.opacity = "0.5"}
          onMouseLeave={e => e.target.style.opacity = "0.3"} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, #0d1117 0%, transparent 40%)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "0.75rem", padding: "1.5rem" }}>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", background: "#3b9eff", color: "#000", fontWeight: 700, fontSize: "0.85rem", padding: "0.6rem 1.25rem", borderRadius: 4, boxShadow: "0 4px 14px rgba(59,158,255,0.4)", transition: "opacity 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.88"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
              <ExternalLink size={14} /> View Live
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", background: "rgba(26,34,48,0.8)", border: "1px solid #1f2d3d", color: "#e2eaf4", fontWeight: 600, fontSize: "0.85rem", padding: "0.6rem 1.25rem", borderRadius: 4 }}>
              <Github size={14} /> Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
