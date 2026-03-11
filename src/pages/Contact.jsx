import { useState } from "react";
import { personalInfo } from "../data/portfolio";
import { Mail, Github, Linkedin, Send, CheckCircle } from "lucide-react";
import { PageBackground } from "./Home";

const S = {
  wrap:      { position: "relative", paddingTop: "8rem", paddingBottom: "6rem" },
  inner:     { maxWidth: "1100px", margin: "0 auto", padding: "0 2rem", position: "relative", zIndex: 1 },
  label:     { fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#00e5a0", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.75rem" },
  h1:        { fontSize: "clamp(2.2rem,5vw,3.2rem)", fontWeight: 900, letterSpacing: "-0.03em", marginBottom: "0.5rem" },
  accent:    { color: "#3b9eff" },
  sub:       { color: "#6b8099", fontSize: "0.95rem", marginBottom: "3rem" },
  grid:      { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "2.5rem", alignItems: "start" },
  linkCard:  { display: "flex", alignItems: "center", gap: "1rem", background: "#0d1117", border: "1px solid #1f2d3d", borderRadius: 10, padding: "1rem 1.25rem", color: "#6b8099", marginBottom: "0.75rem", transition: "all 0.2s" },
  clabel:    { display: "block", fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "#3a4f63", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.15rem" },
  cval:      { display: "block", fontSize: "0.875rem", color: "#e2eaf4" },
  formCard:  { background: "#0d1117", border: "1px solid #1f2d3d", borderRadius: 10, padding: "2rem" },
  fieldLabel:{ display: "block", fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#6b8099", letterSpacing: "0.05em", marginBottom: "0.4rem" },
  input:     { width: "100%", background: "#131920", border: "1px solid #1f2d3d", borderRadius: 4, padding: "0.7rem 0.9rem", color: "#e2eaf4", fontFamily: "var(--font-display)", fontSize: "0.875rem", outline: "none", transition: "border-color 0.2s" },
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  const handleSubmit = e => {
    e.preventDefault(); setLoading(true);
    const sub = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.open(`mailto:${personalInfo.email}?subject=${sub}&body=${body}`);
    setTimeout(() => { setLoading(false); setSent(true); }, 600);
  };

  const links = [
    { href: `mailto:${personalInfo.email}`, icon: <Mail size={18} />, label: "Email", value: personalInfo.email },
    { href: personalInfo.github, icon: <Github size={18} />, label: "GitHub", value: "github.com/mohit" },
    { href: personalInfo.linkedin, icon: <Linkedin size={18} />, label: "LinkedIn", value: "linkedin.com/in/mohit" },
  ];

  return (
    <div style={S.wrap} className="animate-fade-up">
      <PageBackground />
      <div style={S.inner}>
        <p style={S.label}>// contact</p>
        <h1 style={S.h1}>Let's <span style={S.accent}>Work Together</span></h1>
        <p style={S.sub}>Open to full-time roles, freelance projects, and interesting collaborations.</p>

        <div style={S.grid}>
          <div>
            {links.map(({ href, icon, label, value }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" style={S.linkCard}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#3b9eff"; e.currentTarget.style.color = "#3b9eff"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#1f2d3d"; e.currentTarget.style.color = "#6b8099"; }}>
                {icon}
                <div><span style={S.clabel}>{label}</span><span style={S.cval}>{value}</span></div>
              </a>
            ))}
            <div style={{ ...S.linkCard, cursor: "default" }}>
              <span className="dot-pulse" style={{ width: 8, height: 8, borderRadius: "50%", background: "#00e5a0", flexShrink: 0 }} />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem" }}>Available for new opportunities</span>
            </div>
          </div>

          <div style={S.formCard}>
            {sent ? (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "2rem 0", gap: "0.75rem" }}>
                <CheckCircle size={42} style={{ color: "#00e5a0" }} />
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700 }}>Message sent!</h3>
                <p style={{ color: "#6b8099", fontSize: "0.875rem" }}>Thanks for reaching out. I'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                  {[{ id: "name", label: "Name", type: "text", ph: "Your name" }, { id: "email", label: "Email", type: "email", ph: "your@email.com" }].map(f => (
                    <div key={f.id}>
                      <label style={S.fieldLabel}>{f.label}</label>
                      <input name={f.id} type={f.type} required placeholder={f.ph} value={form[f.id]} onChange={handleChange} style={S.input}
                        onFocus={e => e.target.style.borderColor = "#3b9eff"}
                        onBlur={e => e.target.style.borderColor = "#1f2d3d"} />
                    </div>
                  ))}
                </div>
                <div style={{ marginBottom: "1.25rem" }}>
                  <label style={S.fieldLabel}>Message</label>
                  <textarea name="message" rows={6} required placeholder="Tell me about the role or project..." value={form.message} onChange={handleChange}
                    style={{ ...S.input, resize: "vertical", display: "block" }}
                    onFocus={e => e.target.style.borderColor = "#3b9eff"}
                    onBlur={e => e.target.style.borderColor = "#1f2d3d"} />
                </div>
                <button type="submit" disabled={loading}
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#3b9eff", color: "#000", fontWeight: 700, fontSize: "0.9rem", padding: "0.75rem 1.75rem", borderRadius: 4, border: "none", cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.6 : 1, fontFamily: "var(--font-display)" }}>
                  <Send size={15} /> {loading ? "Opening mail..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
