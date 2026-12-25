import { useState } from 'react';
import { OPHELIA_ICONS } from '../data/icons';
import { IconGlyph } from './IconGlyph';

export function Hero() {
  const [motionEnabled, setMotionEnabled] = useState(true);
  const featuredIcons = OPHELIA_ICONS.filter((i) =>
    ['willow', 'rosemary', 'spark', 'compass'].includes(i.id)
  );

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-pill">
            <span className="hero-pill-dot" aria-hidden="true" />
            <span>Open-Source · All-in-One Design System</span>
          </div>

          <h1 className="hero-title">
            Fine art meets{' '}
            <span className="hero-serif-accent">modern</span> interface craft.
          </h1>

          <p className="hero-lead">
            <strong>Ophelia</strong> brings icons, accessible UI components, liquid motion, and archival styling tokens under one roof—zero external UI dependencies.
          </p>

          <div className="hero-actions">
            <a href="#studies" className="btn-primary">
              Explore Icons
            </a>
            <a href="#components" className="btn-outline">
              Browse Components
            </a>
          </div>

          <p className="hero-epigraph">
            “There’s rosemary, that’s for remembrance…” — Hamlet, Act IV
          </p>
        </div>

        {/* Live Modern Interactive Bento Preview */}
        <div className="hero-bento" aria-label="Interactive Ophelia system preview">
          <div className="bento-card bento-card--wide">
            <div>
              <span className="mono-meta">Icons · 24×24 Grid</span>
              <p style={{ fontWeight: 600, fontSize: '0.95rem', marginTop: '0.2rem' }}>
                42 Curated Studies
              </p>
            </div>
            <div className="bento-icons-row">
              {featuredIcons.map((icon) => (
                <span key={icon.id} className="bento-icon-chip" title={icon.name}>
                  <IconGlyph innerSvg={icon.innerSvg} size={18} strokeWidth={1.5} />
                </span>
              ))}
            </div>
          </div>

          <div className="bento-card">
            <span className="mono-meta">UI Kit</span>
            <button
              type="button"
              role="switch"
              aria-checked={motionEnabled}
              className={`oph-switch ${motionEnabled ? 'is-on' : ''}`}
              onClick={() => setMotionEnabled((v) => !v)}
            >
              <span className="oph-switch__track">
                <span className="oph-switch__thumb" />
              </span>
              <span style={{ fontSize: '0.82rem', fontWeight: 500 }}>
                {motionEnabled ? 'Motion' : 'Static'}
              </span>
            </button>
          </div>

          <div className="bento-card">
            <span className="mono-meta">Tokens</span>
            <div className="bento-swatches" aria-hidden="true">
              <span className="bento-swatch" style={{ background: '#457A4C' }} title="#457A4C" />
              <span className="bento-swatch" style={{ background: '#64B37C' }} title="#64B37C" />
              <span className="bento-swatch" style={{ background: '#93D486' }} title="#93D486" />
              <span className="bento-swatch" style={{ background: '#DCEFC4' }} title="#DCEFC4" />
            </div>
          </div>

          <div className="bento-card bento-card--wide">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <span className="mono-meta">Choreography</span>
              <span style={{ fontSize: '0.88rem', fontWeight: 500 }}>
                {motionEnabled ? 'Liquid easing active · 60fps CSS' : 'Motion paused'}
              </span>
            </div>
            <div
              className={motionEnabled ? 'anim-breath' : ''}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'color-mix(in srgb, var(--accent-willow) 18%, transparent)',
                border: '1px solid var(--accent-willow)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              aria-hidden="true"
            >
              <span
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: 'var(--accent-willow)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
