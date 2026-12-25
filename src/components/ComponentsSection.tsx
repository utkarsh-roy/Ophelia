import { useState } from 'react';
import { OPHELIA_COMPONENTS } from '../data/components';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ComponentsSectionProps {
  onNotify: (message: string) => void;
}

const DROPDOWN_OPTIONS = ['Cotton Rag (Light)', 'River Willow', 'Gallery Night'];

export function ComponentsSection({ onNotify }: ComponentsSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.05);
  const [activeTab, setActiveTab] = useState<'Overview' | 'Specs' | 'Source'>('Overview');
  const [switchOn, setSwitchOn] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [accIndex, setAccIndex] = useState<number | null>(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState(DROPDOWN_OPTIONS[0]);
  const [openCodeId, setOpenCodeId] = useState<string | null>(null);
  const [codeLang, setCodeLang] = useState<'tsx' | 'css'>('tsx');

  const handleCopy = async (label: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      onNotify(`Copied ${label}`);
    } catch {
      onNotify('Clipboard unavailable');
    }
  };

  const renderPreview = (id: string) => {
    switch (id) {
      case 'button':
        return (
          <div className="oph-preview-row">
            <button
              type="button"
              className="btn-primary"
              style={{ padding: '0.58rem 1.15rem', fontSize: '0.8rem' }}
              onClick={() => onNotify('Ophelia Button clicked')}
            >
              Primary
            </button>
            <button
              type="button"
              className="btn-outline"
              style={{ padding: '0.58rem 1.1rem', fontSize: '0.8rem' }}
              onClick={() => onNotify('Outline variant clicked')}
            >
              Outline
            </button>
            <button
              type="button"
              className="btn-quiet"
              onClick={() => onNotify('Quiet variant clicked')}
            >
              Quiet
            </button>
          </div>
        );

      case 'input':
        return (
          <label className="oph-demo-field">
            <span className="mono-meta">Edition Title</span>
            <input
              type="text"
              className="oph-demo-input"
              placeholder="e.g. Willow & Stream"
            />
          </label>
        );

      case 'badge':
        return (
          <div className="oph-preview-row">
            <span className="oph-badge">Vol. I</span>
            <span className="oph-badge oph-badge--willow">Willow</span>
            <span className="oph-badge oph-badge--stream">Stream</span>
            <span className="oph-badge oph-badge--rose">Rose</span>
          </div>
        );

      case 'tabs':
        return (
          <div className="code-tabs" role="tablist" aria-label="Demo tabs">
            {(['Overview', 'Specs', 'Source'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                className={`code-tab ${activeTab === tab ? 'is-active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        );

      case 'switch':
        return (
          <button
            type="button"
            role="switch"
            aria-checked={switchOn}
            className={`oph-switch ${switchOn ? 'is-on' : ''}`}
            onClick={() => setSwitchOn((v) => !v)}
          >
            <span className="oph-switch__track">
              <span className="oph-switch__thumb" />
            </span>
            <span style={{ fontSize: '0.84rem', fontWeight: 500 }}>
              {switchOn ? 'Archival Motion On' : 'Reduced Motion'}
            </span>
          </button>
        );

      case 'dialog':
        return (
          <button
            type="button"
            className="btn-primary"
            style={{ padding: '0.62rem 1.25rem', fontSize: '0.82rem' }}
            onClick={() => setDialogOpen(true)}
          >
            Open Live Dialog
          </button>
        );

      case 'accordion':
        return (
          <div className="oph-accordion">
            {[
              { q: 'Zero dependencies?', a: 'Pure React + CSS custom properties.' },
              { q: 'Works in dark mode?', a: 'All tokens adapt automatically.' },
            ].map((item, idx) => (
              <div key={item.q} className="oph-acc-item">
                <button
                  type="button"
                  className="oph-acc-trigger"
                  aria-expanded={accIndex === idx}
                  onClick={() => setAccIndex(accIndex === idx ? null : idx)}
                >
                  <span>{item.q}</span>
                  <span style={{ color: 'var(--ink-muted)' }}>
                    {accIndex === idx ? '−' : '+'}
                  </span>
                </button>
                {accIndex === idx && <div className="oph-acc-body">{item.a}</div>}
              </div>
            ))}
          </div>
        );

      case 'tooltip':
        return (
          <span className="oph-tooltip-wrap">
            <button type="button" className="btn-outline" style={{ padding: '0.58rem 1.2rem', fontSize: '0.82rem' }}>
              Hover or Focus Me
            </button>
            <span role="tooltip" className="oph-tooltip-bubble">
              Press ⌘K to search Ophelia
            </span>
          </span>
        );

      case 'dropdown':
        return (
          <div className="oph-dropdown">
            <button
              type="button"
              className="oph-dropdown-btn"
              onClick={() => setDropdownOpen((o) => !o)}
              aria-expanded={dropdownOpen}
            >
              <span>{selectedTheme}</span>
              <span style={{ color: 'var(--ink-muted)', fontSize: '0.7rem' }}>
                {dropdownOpen ? '▲' : '▼'}
              </span>
            </button>
            {dropdownOpen && (
              <div className="oph-dropdown-menu" role="menu">
                {DROPDOWN_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className={`oph-dropdown-item ${selectedTheme === opt ? 'is-selected' : ''}`}
                    onClick={() => {
                      setSelectedTheme(opt);
                      setDropdownOpen(false);
                      onNotify(`Selected ${opt}`);
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
        );

      case 'card':
      default:
        return (
          <div className="oph-demo-card">
            <div className="oph-demo-card__head">
              <span style={{ fontWeight: 600, fontSize: '0.94rem' }}>Plate IV</span>
              <span className="mono-meta">2026</span>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
              Soft rounded elevation crafted with single-pixel hairlines.
            </p>
          </div>
        );
    }
  };

  return (
    <section
      id="components"
      ref={ref}
      className={`gallery-section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <div>
            <span className="mono-meta">UI Kit · 10 Self-Contained Primitives</span>
            <h2 className="serif-display section-title">Components</h2>
          </div>
          <p className="section-note">
            Every primitive is built from scratch for Ophelia—no Tailwind, no Radix, no third-party lock-in. Interact directly or inspect &amp; copy source.
          </p>
        </div>

        <div className="cli-strip">
          <div className="cli-strip__info">
            <span className="mono-meta">One Source · Four Pillars</span>
            <span style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
              Icons, UI Components, Motion &amp; Tokens — all served from a single Ophelia registry.
            </span>
          </div>
          <button
            type="button"
            className="cli-pill"
            onClick={() => handleCopy('registry URL', '/registry/index.json')}
            title="Copy registry path"
          >
            <code>GET /registry/index.json</code>
            <span className="mono-meta">Copy</span>
          </button>
        </div>

        <div className="components-grid">
          {OPHELIA_COMPONENTS.map((comp) => {
            const isOpen = openCodeId === comp.id;
            const currentCode = codeLang === 'tsx' ? comp.usageCode : comp.cssCode;

            return (
              <article key={comp.id} className="component-card">
                <div className="movement-header">
                  <div>
                    <h3 className="movement-title">{comp.name}</h3>
                    <span className="mono-meta">{comp.subtitle}</span>
                  </div>
                  <span className="mono-meta">{comp.number}</span>
                </div>

                <div className="component-stage">{renderPreview(comp.id)}</div>

                <p className="movement-desc" style={{ marginBottom: '1rem' }}>
                  {comp.description}
                </p>

                {isOpen && (
                  <div className="component-code-box">
                    <div className="code-tabs" style={{ marginBottom: '0.5rem' }}>
                      <button
                        type="button"
                        className={`code-tab ${codeLang === 'tsx' ? 'is-active' : ''}`}
                        onClick={() => setCodeLang('tsx')}
                      >
                        React TSX
                      </button>
                      <button
                        type="button"
                        className={`code-tab ${codeLang === 'css' ? 'is-active' : ''}`}
                        onClick={() => setCodeLang('css')}
                      >
                        CSS
                      </button>
                    </div>
                    <pre className="code-preview" style={{ maxHeight: '150px' }}>
                      <code>{currentCode}</code>
                    </pre>
                  </div>
                )}

                <div className="movement-meta">
                  <button
                    type="button"
                    className="btn-quiet"
                    onClick={() => setOpenCodeId(isOpen ? null : comp.id)}
                  >
                    {isOpen ? 'Hide Source' : 'Inspect Source'}
                  </button>
                  <button
                    type="button"
                    className="copy-inline-btn"
                    onClick={() =>
                      handleCopy(
                        `${comp.name} ${codeLang.toUpperCase()}`,
                        currentCode
                      )
                    }
                  >
                    Copy {codeLang.toUpperCase()}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {dialogOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Ophelia Dialog preview"
          onClick={() => setDialogOpen(false)}
        >
          <div className="oph-dialog-card" onClick={(e) => e.stopPropagation()}>
            <span className="mono-meta">Ophelia Dialog · Live</span>
            <h3 className="plate-title" style={{ marginTop: '0.35rem', marginBottom: '0.6rem' }}>
              Contemporary modal craft.
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginBottom: '1.5rem' }}>
              Soft frosted backdrop, smooth veil entrance, and zero external modal libraries.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.65rem' }}>
              <button
                type="button"
                className="btn-outline"
                style={{ padding: '0.55rem 1.1rem', fontSize: '0.82rem' }}
                onClick={() => setDialogOpen(false)}
              >
                Dismiss
              </button>
              <button
                type="button"
                className="btn-primary"
                style={{ padding: '0.55rem 1.15rem', fontSize: '0.82rem' }}
                onClick={() => {
                  setDialogOpen(false);
                  onNotify('Dialog action confirmed');
                }}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
