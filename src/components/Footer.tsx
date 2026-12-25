export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-colophon">
          <h3 className="footer-title">Ophelia</h3>
          <p className="mono-meta" style={{ lineHeight: 1.7 }}>
            An open-source fine-art library for icons, animations, and editorial design. Inspired by William Shakespeare’s Hamlet.
          </p>
        </div>

        <div className="footer-links">
          <a href="#studies" className="mono-meta">
            Icons
          </a>
          <a href="#components" className="mono-meta">
            Components
          </a>
          <a href="#movements" className="mono-meta">
            Motion
          </a>
          <a href="#plates" className="mono-meta">
            Styling
          </a>
          <span className="mono-meta">MIT License · 2026</span>
        </div>
      </div>
    </footer>
  );
}
