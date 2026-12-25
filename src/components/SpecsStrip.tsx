const SPECS = [
  { label: 'Ophelia Icons', value: '42 Studies' },
  { label: 'Ophelia UI Kit', value: '10 Primitives' },
  { label: 'Ophelia Motion', value: '6 Curves' },
  { label: 'External UI Deps', value: 'Zero' },
];

export function SpecsStrip() {
  return (
    <section className="container" aria-label="Engineering specifications">
      <div className="specs-strip">
        {SPECS.map((spec) => (
          <div key={spec.label} className="spec-cell">
            <span className="mono-meta">{spec.label}</span>
            <span className="spec-value">{spec.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
