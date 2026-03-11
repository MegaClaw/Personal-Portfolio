import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Skills", to: "/skills" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); window.scrollTo(0, 0); }, [location.pathname]);

  const navStyle = {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
    padding: scrolled ? "0.85rem 0" : "1.25rem 0",
    background: scrolled ? "rgba(8,11,16,0.9)" : "transparent",
    backdropFilter: scrolled ? "blur(16px)" : "none",
    borderBottom: scrolled ? "1px solid #1f2d3d" : "none",
    transition: "all 0.3s ease",
  };

  const innerStyle = {
    maxWidth: "1100px", margin: "0 auto", padding: "0 2rem",
    display: "flex", alignItems: "center", justifyContent: "space-between",
  };

  return (
    <nav style={navStyle}>
      <div style={innerStyle}>
        {/* Logo */}
        <Link to="/" style={{
          fontFamily: "var(--font-mono)", fontSize: "1rem", fontWeight: 500,
          display: "inline-flex", alignItems: "center", gap: "1px",
          border: "1px solid rgba(59,158,255,0.3)", background: "rgba(59,158,255,0.06)",
          padding: "0.3rem 0.8rem", borderRadius: 6, transition: "all 0.2s",
        }}>
          <span style={{ color: "#3b9eff" }}>&lt;</span>
          <span style={{ color: "#e2eaf4", margin: "0 1px" }}>mohit</span>
          <span style={{ color: "#3b9eff" }}>/&gt;</span>
        </Link>

        {/* Desktop links */}
        <ul style={{ display: "flex", alignItems: "center", gap: "2rem", listStyle: "none", margin: 0, padding: 0 }}
          className="nav-desktop">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link to={link.to} style={{
                fontSize: "0.875rem", fontWeight: 500, letterSpacing: "0.02em",
                color: location.pathname === link.to ? "#e2eaf4" : "#6b8099",
                transition: "color 0.2s", position: "relative",
              }}>
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/resume" style={{
              background: "#3b9eff", color: "#000", fontWeight: 700,
              fontSize: "0.82rem", padding: "0.42rem 1rem", borderRadius: 4,
            }}>
              View Resume
            </Link>
          </li>
        </ul>

        {/* Hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: "none", flexDirection: "column", gap: 5, background: "none", border: "none", cursor: "pointer", padding: 4 }}
          className="nav-hamburger" aria-label="Toggle menu">
          <span style={{ display: "block", width: 22, height: 2, background: "#e2eaf4", borderRadius: 2, transition: "all 0.3s", transform: menuOpen ? "translateY(7px) rotate(45deg)" : "none" }} />
          <span style={{ display: "block", width: 22, height: 2, background: "#e2eaf4", borderRadius: 2, transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
          <span style={{ display: "block", width: 22, height: 2, background: "#e2eaf4", borderRadius: 2, transition: "all 0.3s", transform: menuOpen ? "translateY(-7px) rotate(-45deg)" : "none" }} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: "fixed", inset: 0, background: "#080b10", zIndex: 99,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2.5rem",
        }}>
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)}
              style={{ fontSize: "1.5rem", fontWeight: 600, color: "#6b8099" }}>
              {link.label}
            </Link>
          ))}
          <Link to="/resume" onClick={() => setMenuOpen(false)}
            style={{ background: "#3b9eff", color: "#000", fontWeight: 700, fontSize: "1.1rem", padding: "0.7rem 2rem", borderRadius: 4 }}>
            View Resume
          </Link>
        </div>
      )}
    </nav>
  );
}
