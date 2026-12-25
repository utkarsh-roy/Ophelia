import { useMemo, useState, type RefObject } from 'react';
import {
  ICON_CATEGORIES,
  OPHELIA_ICONS,
  type IconCategory,
  type OpheliaIcon,
} from '../data/icons';
import { buildSvgMarkup } from '../utils/iconExport';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { IconGlyph } from './IconGlyph';

interface StudiesGalleryProps {
  searchInputRef: RefObject<HTMLInputElement | null>;
  onSelectIcon: (icon: OpheliaIcon, strokeWidth: number, visibleList: OpheliaIcon[]) => void;
  onNotify: (message: string) => void;
}

const STROKE_OPTIONS = [
  { label: '1.0', value: 1.0 },
  { label: '1.25', value: 1.25 },
  { label: '1.5', value: 1.5 },
  { label: '1.75', value: 1.75 },
];

const COPY_ICON_SVG = `<rect x="8.5" y="8.5" width="11" height="11" rx="1.5"/><path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/>`;

export function StudiesGallery({
  searchInputRef,
  onSelectIcon,
  onNotify,
}: StudiesGalleryProps) {
  const [category, setCategory] = useState<IconCategory>('All');
  const [query, setQuery] = useState('');
  const [strokeWidth, setStrokeWidth] = useState(1.25);
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.06);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OPHELIA_ICONS.filter((icon) => {
      const matchesCat = category === 'All' || icon.category === category;
      const matchesQuery =
        !q ||
        icon.name.toLowerCase().includes(q) ||
        icon.subtitle.toLowerCase().includes(q) ||
        icon.category.toLowerCase().includes(q) ||
        icon.number.includes(q) ||
        icon.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [category, query]);

  const handleQuickCopy = async (e: React.MouseEvent, icon: OpheliaIcon) => {
    e.stopPropagation();
    const svg = buildSvgMarkup(icon, { size: 24, strokeWidth, color: 'currentColor' });
    try {
      await navigator.clipboard.writeText(svg);
      onNotify(`Copied ${icon.name} SVG`);
    } catch {
      onNotify('Clipboard unavailable');
    }
  };

  return (
    <section
      id="studies"
      ref={ref}
      className={`gallery-section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <div>
            <span className="mono-meta">Catalog · Modern UI &amp; Ophelia Signatures</span>
            <h2 className="serif-display section-title">Icon Studies</h2>
          </div>
          <p className="section-note">
            Engineered on a unified 24×24 optical grid with clean paths and consistent stroke geometry. Click any icon to inspect, resize, download, or copy production code.
          </p>
        </div>

        <div className="studies-toolbar">
          <div className="filter-tabs" role="tablist" aria-label="Filter icon studies">
            {ICON_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`filter-tab ${category === cat ? 'is-active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="toolbar-controls">
            <div className="stroke-group" aria-label="Stroke weight">
              <span className="mono-meta" style={{ marginRight: '0.25rem' }}>
                Nib
              </span>
              {STROKE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`stroke-btn ${strokeWidth === opt.value ? 'is-active' : ''}`}
                  onClick={() => setStrokeWidth(opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="search-wrap">
              <input
                ref={searchInputRef}
                type="search"
                className="search-field"
                placeholder="Search icons or tags…"
                aria-label="Search icon studies"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {!query && <kbd className="kbd-hint search-kbd">⌘K</kbd>}
            </div>
          </div>
        </div>

        {filtered.length > 0 ? (
          <>
            <div className="studies-grid">
              {filtered.map((icon) => (
                <div
                  key={icon.id}
                  role="button"
                  tabIndex={0}
                  className="study-cell"
                  onClick={() => onSelectIcon(icon, strokeWidth, filtered)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectIcon(icon, strokeWidth, filtered);
                    }
                  }}
                >
                  <button
                    type="button"
                    className="study-quick-copy"
                    aria-label={`Quick copy ${icon.name} SVG`}
                    title="Copy SVG"
                    onClick={(e) => handleQuickCopy(e, icon)}
                  >
                    <IconGlyph innerSvg={COPY_ICON_SVG} size={13} strokeWidth={1.5} />
                  </button>

                  <div className="study-cell-top">
                    <span className="study-index">No. {icon.number}</span>
                  </div>

                  <div className="study-icon-stage" aria-hidden="true">
                    <IconGlyph
                      innerSvg={icon.innerSvg}
                      size={32}
                      strokeWidth={strokeWidth}
                    />
                  </div>

                  <div className="study-cell-bottom">
                    <span className="study-name">{icon.name}</span>
                    <span className="study-subtitle">{icon.subtitle}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="study-count-row">
              <span className="mono-meta">
                Showing {filtered.length} of {OPHELIA_ICONS.length} studies
              </span>
              <span className="mono-meta">Press ← → inside plate to browse</span>
            </div>
          </>
        ) : (
          <div className="studies-empty">
            No studies match “{query}”. Try clearing the filter.
          </div>
        )}
      </div>
    </section>
  );
}
