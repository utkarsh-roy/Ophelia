import { PALETTE_PLATES } from '../data/palettes';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface PlatesSectionProps {
  onNotify: (message: string) => void;
}

export function PlatesSection({ onNotify }: PlatesSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.08);

  const handleCopyHex = async (label: string, hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      onNotify(`Copied ${label} · ${hex}`);
    } catch {
      onNotify('Clipboard unavailable');
    }
  };

  return (
    <section
      id="plates"
      ref={ref}
      className={`gallery-section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <div>
            <span className="mono-meta">Design System · Color &amp; Typography</span>
            <h2 className="serif-display section-title">Archival Plates</h2>
          </div>
          <p className="section-note">
            Muted pigments inspired by cotton rag paper, pressed rosemary, willow shadow, and evening water. Select any swatch to copy its hex token.
          </p>
        </div>

        <div className="plates-grid">
          {PALETTE_PLATES.map((plate) => (
            <article key={plate.id} className="palette-plate">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                }}
              >
                <h3 className="palette-name">{plate.name}</h3>
                <span className="mono-meta">{plate.number}</span>
              </div>

              <div className="palette-swatches">
                {plate.swatches.map((swatch) => (
                  <button
                    key={swatch.hex}
                    type="button"
                    className="swatch-btn"
                    title={`Copy ${swatch.label} (${swatch.hex})`}
                    onClick={() => handleCopyHex(swatch.label, swatch.hex)}
                  >
                    <span
                      className="swatch-color"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span className="swatch-hex">{swatch.hex}</span>
                  </button>
                ))}
              </div>

              <p className="palette-note">{plate.note}</p>
            </article>
          ))}
        </div>

        <div className="specimen-band">
          <div>
            <span className="mono-meta">Typography Pairing · Specimen</span>
            <p className="specimen-display">
              Cormorant Garamond <span className="serif-italic">&amp;</span> Quiet Mono
            </p>
            <p
              style={{
                color: 'var(--ink-secondary)',
                maxWidth: '30rem',
                fontSize: '0.94rem',
              }}
            >
              High-contrast classical serifs carry voice and poetry; modern sans-serif prose and uppercase monospace indexes keep interface specifications effortless to scan.
            </p>
          </div>

          <div className="specimen-rules">
            <div className="specimen-rule-item">
              <span className="mono-meta">Principle I · Modern Clarity</span>
              <span style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                Inspired by Ophelia, engineered for contemporary interfaces, dark modes, and high-DPI displays.
              </span>
            </div>
            <div className="specimen-rule-item">
              <span className="mono-meta">Principle II · Hairline Precision</span>
              <span style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                Uniform stroke geometry ensures icons remain legible at 16px while looking refined at 128px.
              </span>
            </div>
            <div className="specimen-rule-item">
              <span className="mono-meta">Principle III · Open Craft</span>
              <span style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                Zero runtime dependencies, clean SVG output, and instant React TSX / CSS URI exports under MIT.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
