import { MOTION_STUDIES } from '../data/motions';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface MovementsSectionProps {
  onNotify: (message: string) => void;
}

export function MovementsSection({ onNotify }: MovementsSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.08);

  const handleCopy = async (name: string, snippet: string) => {
    try {
      await navigator.clipboard.writeText(snippet);
      onNotify(`Copied ${name} CSS`);
    } catch {
      onNotify('Clipboard unavailable');
    }
  };

  return (
    <section
      id="movements"
      ref={ref}
      className={`gallery-section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <div>
            <span className="mono-meta">Choreography · 6 Kinetic Primitives</span>
            <h2 className="serif-display section-title">Movements</h2>
          </div>
          <p className="section-note">
            Every easing curve rejects mechanical bounce in favor of water, silk, and breath—tuned for smooth 60fps CSS transitions and zero JS overhead.
          </p>
        </div>

        <div className="movements-grid">
          {MOTION_STUDIES.map((motion) => (
            <article key={motion.id} className="movement-card">
              <div className="movement-header">
                <h3 className="movement-title">{motion.name}</h3>
                <span className="mono-meta">{motion.number}</span>
              </div>

              <div className="movement-stage" aria-hidden="true">
                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={motion.animationClass}
                  dangerouslySetInnerHTML={{ __html: motion.innerSvg }}
                />
              </div>

              <p className="movement-desc">{motion.description}</p>

              <div className="movement-meta">
                <span className="mono-meta">{motion.duration} · GPU CSS</span>
                <button
                  type="button"
                  className="copy-inline-btn"
                  onClick={() => handleCopy(motion.name, motion.cssSnippet)}
                >
                  Copy CSS
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
