import { useEffect, useMemo, useState } from 'react';
import type { OpheliaIcon } from '../data/icons';
import {
  buildDataUri,
  buildReactComponent,
  buildSvgMarkup,
  downloadSvgFile,
} from '../utils/iconExport';
import { IconGlyph } from './IconGlyph';

interface InspectionPlateProps {
  icon: OpheliaIcon | null;
  initialStroke: number;
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
  hasNavigation: boolean;
  onNotify: (message: string) => void;
}

type CodeTab = 'svg' | 'react' | 'css';
type PreviewSurface = 'paper' | 'white' | 'night';

const INK_CHOICES = [
  { label: 'Forest Ink', value: 'currentColor', swatch: '#1A2E1D' },
  { label: 'Deep Willow', value: '#457A4C', swatch: '#457A4C' },
  { label: 'Emerald Leaf', value: '#64B37C', swatch: '#64B37C' },
  { label: 'Spring Green', value: '#93D486', swatch: '#93D486' },
  { label: 'Pale Dew', value: '#DCEFC4', swatch: '#DCEFC4' },
];

export function InspectionPlate({
  icon,
  initialStroke,
  onClose,
  onNavigate,
  hasNavigation,
  onNotify,
}: InspectionPlateProps) {
  const [size, setSize] = useState(88);
  const [strokeWidth, setStrokeWidth] = useState(initialStroke);
  const [color, setColor] = useState('currentColor');
  const [codeTab, setCodeTab] = useState<CodeTab>('svg');
  const [surface, setSurface] = useState<PreviewSurface>('paper');
  const [drawKey, setDrawKey] = useState(0);

  useEffect(() => {
    setStrokeWidth(initialStroke);
    setDrawKey((k) => k + 1);
  }, [icon, initialStroke]);

  useEffect(() => {
    if (!icon) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasNavigation && e.key === 'ArrowLeft') onNavigate(-1);
      if (hasNavigation && e.key === 'ArrowRight') onNavigate(1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [icon, onClose, onNavigate, hasNavigation]);

  const codePreview = useMemo(() => {
    if (!icon) return '';
    const opts = { size, strokeWidth, color };
    if (codeTab === 'react') return buildReactComponent(icon, opts);
    if (codeTab === 'css') return buildDataUri(icon, opts);
    return buildSvgMarkup(icon, opts);
  }, [icon, size, strokeWidth, color, codeTab]);

  if (!icon) return null;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(codePreview);
      const label = codeTab === 'react' ? 'React TSX' : codeTab === 'css' ? 'CSS URI' : 'SVG';
      onNotify(`Copied ${icon.name} ${label}`);
    } catch {
      onNotify('Clipboard unavailable');
    }
  };

  const handleDownload = () => {
    downloadSvgFile(icon, { size, strokeWidth, color });
    onNotify(`Downloaded ophelia-${icon.id}.svg`);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Inspection plate for ${icon.name}`}
      onClick={onClose}
    >
      <div className="inspection-plate" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="plate-close" onClick={onClose}>
          Close ×
        </button>

        <div className={`plate-preview plate-preview--${surface}`}>
          <div className="surface-switcher" aria-label="Preview background">
            {(['paper', 'white', 'night'] as PreviewSurface[]).map((mode) => (
              <button
                key={mode}
                type="button"
                className={`surface-btn ${surface === mode ? 'is-active' : ''}`}
                onClick={() => setSurface(mode)}
              >
                {mode}
              </button>
            ))}
          </div>

          <div className="plate-crosshair" aria-hidden="true" />
          <div
            key={drawKey}
            className="plate-svg-wrap is-drawing"
            style={{ color }}
          >
            <IconGlyph
              innerSvg={icon.innerSvg}
              size={size}
              strokeWidth={strokeWidth}
            />
          </div>

          <div className="optical-strip" aria-label="Optical scale comparison">
            {[16, 24, 36].map((optSize) => (
              <div key={optSize} className="optical-item">
                <IconGlyph
                  innerSvg={icon.innerSvg}
                  size={optSize}
                  strokeWidth={strokeWidth}
                  style={{ color }}
                />
                <span className="mono-meta" style={{ fontSize: '0.6rem' }}>
                  {optSize}px
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="copy-inline-btn"
            style={{ marginTop: '1.25rem' }}
            onClick={() => setDrawKey((k) => k + 1)}
          >
            Replay Ink Stroke
          </button>
        </div>

        <div className="plate-details">
          <div>
            <div className="plate-nav-row">
              <span className="mono-meta">
                No. {icon.number} · {icon.category}
              </span>
              {hasNavigation && (
                <div style={{ display: 'inline-flex', gap: '0.35rem' }}>
                  <button
                    type="button"
                    className="plate-nav-btn"
                    onClick={() => onNavigate(-1)}
                    aria-label="Previous icon"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    className="plate-nav-btn"
                    onClick={() => onNavigate(1)}
                    aria-label="Next icon"
                  >
                    Next →
                  </button>
                </div>
              )}
            </div>

            <h3 className="plate-title">{icon.name}</h3>
            <p
              className="serif-italic"
              style={{
                color: 'var(--ink-secondary)',
                fontSize: '1.08rem',
                marginTop: '0.2rem',
              }}
            >
              {icon.subtitle}
            </p>
          </div>

          <div className="plate-controls">
            <div className="control-row">
              <span className="mono-meta">Scale · {size}px</span>
              <input
                type="range"
                min={24}
                max={140}
                step={4}
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="range-slider"
                aria-label="Icon size"
              />
            </div>

            <div className="control-row">
              <span className="mono-meta">Nib · {strokeWidth.toFixed(2)}</span>
              <input
                type="range"
                min={0.75}
                max={2.25}
                step={0.05}
                value={strokeWidth}
                onChange={(e) => setStrokeWidth(Number(e.target.value))}
                className="range-slider"
                aria-label="Stroke width"
              />
            </div>

            <div className="control-row">
              <span className="mono-meta">Pigment</span>
              <div className="color-dots">
                {INK_CHOICES.map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    className={`color-dot-btn ${color === c.value ? 'is-active' : ''}`}
                    style={{ backgroundColor: c.swatch }}
                    aria-label={c.label}
                    onClick={() => setColor(c.value)}
                  />
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <div className="code-tabs" role="tablist" aria-label="Export format">
              {(['svg', 'react', 'css'] as CodeTab[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={codeTab === tab}
                  className={`code-tab ${codeTab === tab ? 'is-active' : ''}`}
                  onClick={() => setCodeTab(tab)}
                >
                  {tab === 'react' ? 'React TSX' : tab === 'css' ? 'CSS URI' : 'SVG'}
                </button>
              ))}
            </div>
            <pre className="code-preview">
              <code>{codePreview}</code>
            </pre>
          </div>

          <div className="plate-actions-triple">
            <button
              type="button"
              className="btn-primary"
              style={{ justifyContent: 'center' }}
              onClick={handleCopyCode}
            >
              Copy {codeTab === 'react' ? 'TSX' : codeTab === 'css' ? 'URI' : 'SVG'}
            </button>
            <button
              type="button"
              className="copy-inline-btn"
              style={{ padding: '0.85rem 1rem' }}
              onClick={handleDownload}
            >
              Download .svg
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
