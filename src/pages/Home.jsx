import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { personalInfo, projects } from "../data/portfolio";
import { Github, Linkedin, Mail, ArrowRight, ExternalLink } from "lucide-react";

// Shared background used across all pages
export function PageBackground() {
  return (
    <>
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: "linear-gradient(rgba(59,158,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(59,158,255,0.04) 1px,transparent 1px)",
        backgroundSize: "60px 60px",
        maskImage: "radial-gradient(ellipse 80% 80% at 50% 30%,black 30%,transparent 100%)"
      }} />
      <div style={{
        position: "fixed", top: "15%", left: "50%", transform: "translateX(-50%)",
        width: "700px", height: "400px", pointerEvents: "none", zIndex: 0,
        background: "radial-gradient(ellipse,rgba(59,158,255,0.09) 0%,transparent 70%)"
      }} />
    </>
  );
}

export default function Home() {
  const cursorRef = useRef(null);
  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;
    const t = setInterval(() => { el.style.opacity = el.style.opacity === "0" ? "1" : "0"; }, 530);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ position: "relative" }}>
      <PageBackground />

      {/* Hero — full viewport height */}
      <section style={{
        position: "relative", zIndex: 1,
        minHeight: "100vh",
        display: "flex", alignItems: "center",
      }} className="animate-fade-up">
        <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem", width: "100%", paddingTop: "5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "#6b8099", marginBottom: "1.5rem", letterSpacing: "0.05em" }}>
            <span className="dot-pulse" style={{ width: 8, height: 8, borderRadius: "50%", background: "#00e5a0", flexShrink: 0 }} />
            Available for work · Faridabad, India
          </div>

          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.03em", marginBottom: "1.25rem" }}>
            <span style={{ fontSize: "clamp(3rem,8vw,5.5rem)", color: "#e2eaf4", display: "block" }}>{personalInfo.name}</span>
            <span style={{ fontSize: "clamp(1.8rem,4.5vw,3.2rem)", color: "#3b9eff", display: "block" }}>
              {personalInfo.title}
              <span ref={cursorRef} style={{ color: "#00e5a0", fontWeight: 300 }}>_</span>
            </span>
          </h1>

          <p style={{ fontSize: "1.05rem", color: "#6b8099", maxWidth: "460px", marginBottom: "2.5rem", lineHeight: 1.75 }}>
            {personalInfo.tagline}
          </p>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem" }}>
            <Link to="/projects" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", background: "#3b9eff", color: "#000", fontWeight: 700, fontSize: "0.9rem", padding: "0.72rem 1.6rem", borderRadius: 4, transition: "opacity 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.88"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
              View Projects <ArrowRight size={15} />
            </Link>
            <Link to="/contact" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", background: "transparent", color: "#e2eaf4", fontWeight: 600, fontSize: "0.9rem", padding: "0.72rem 1.6rem", borderRadius: 4, border: "1px solid #1f2d3d", transition: "border-color 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "#3b9eff"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "#1f2d3d"}>
              Get in Touch
            </Link>
          </div>

          <div style={{ display: "flex", gap: "0.75rem" }}>
            {[
              { href: personalInfo.github, icon: <Github size={17} />, label: "GitHub" },
              { href: personalInfo.linkedin, icon: <Linkedin size={17} />, label: "LinkedIn" },
              { href: `mailto:${personalInfo.email}`, icon: <Mail size={17} />, label: "Email" },
            ].map(({ href, icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 36, height: 36, border: "1px solid #1f2d3d", borderRadius: 4, color: "#6b8099", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#3b9eff"; e.currentTarget.style.color = "#3b9eff"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#1f2d3d"; e.currentTarget.style.color = "#6b8099"; }}>
                {icon}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Bio strip */}
      <section style={{ position: "relative", zIndex: 1, borderTop: "1px solid #1f2d3d", padding: "2.5rem 0" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem" }}>
          <p style={{ fontSize: "0.95rem", color: "#6b8099", lineHeight: 1.8, maxWidth: "700px" }}>
            {personalInfo.bio}{" "}
            <Link to="/about" style={{ color: "#3b9eff", fontWeight: 600 }}>Learn more about me →</Link>
          </p>
        </div>
      </section>

      {/* Featured project */}
      <section style={{ position: "relative", zIndex: 1, padding: "3rem 0 7rem" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#00e5a0", letterSpacing: "0.15em", textTransform: "uppercase" }}>// featured work</p>
            <Link to="/projects" style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "#3b9eff" }}>See all projects →</Link>
          </div>
          <FeaturedCard project={projects[0]} />
        </div>
      </section>
    </div>
  );
}

function FeaturedCard({ project }) {
  return (
    <div style={{ background: "#0d1117", border: "1px solid #1f2d3d", borderTop: "2px solid #3b9eff", borderRadius: 10, overflow: "hidden", transition: "transform 0.25s", display: "flex", flexDirection: "row", position: "relative" }}
      onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
      onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>

      {/* Left: text content */}
      <div style={{ flex: 1, padding: "2rem 2rem 3.5rem 2rem" }}>
        <div style={{ marginBottom: "1rem" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#3b9eff", letterSpacing: "0.08em", textTransform: "uppercase" }}>{project.highlight}</span>
        </div>
        <h2 style={{ fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "0.75rem" }}>{project.title}</h2>
        <p style={{ color: "#6b8099", fontSize: "0.9rem", lineHeight: 1.75, marginBottom: "1.25rem" }}>{project.description}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
          {project.tags.map(t => (
            <span key={t} style={{ background: "rgba(59,158,255,0.08)", border: "1px solid rgba(59,158,255,0.2)", color: "#3b9eff", fontFamily: "var(--font-mono)", fontSize: "0.7rem", padding: "0.25rem 0.6rem", borderRadius: 3 }}>{t}</span>
          ))}
        </div>
      </div>

      {/* Right: project image */}
      {project.image && (
        <div style={{ width: "340px", flexShrink: 0, position: "relative", overflow: "hidden" }}>
          <img
            src={project.image}
            alt={project.title}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: 0.85, transition: "opacity 0.25s, transform 0.25s" }}
            onMouseEnter={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "scale(1.03)"; }}
            onMouseLeave={e => { e.currentTarget.style.opacity = "0.85"; e.currentTarget.style.transform = "scale(1)"; }}
          />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, #0d1117 0%, transparent 30%)" }} />
        </div>
      )}

      {/* Live button — bottom right corner */}
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer"
          style={{ position: "absolute", bottom: "1.25rem", right: "1.25rem", display: "inline-flex", alignItems: "center", gap: "0.3rem", fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#00e5a0", border: "1px solid rgba(0,229,160,0.3)", padding: "0.3rem 0.75rem", borderRadius: 3, background: "rgba(0,229,160,0.05)", zIndex: 10, transition: "all 0.2s" }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(0,229,160,0.15)"; e.currentTarget.style.borderColor = "#00e5a0"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "rgba(0,229,160,0.05)"; e.currentTarget.style.borderColor = "rgba(0,229,160,0.3)"; }}>
          <ExternalLink size={13} /> Live
        </a>
      )}
    </div>
  );
}