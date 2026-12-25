export interface OpheliaComponentSpec {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  description: string;
  usageCode: string;
  cssCode: string;
}

export const OPHELIA_COMPONENTS: OpheliaComponentSpec[] = [
  {
    id: 'button',
    number: 'C.01',
    name: 'Button',
    subtitle: 'Primary, Outline & Quiet',
    description:
      'Sharp editorial actions with liquid hover elevation, zero bounce, and balanced letter-spacing.',
    usageCode: `export function Button({
  variant = 'primary',
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'outline' | 'quiet';
}) {
  return (
    <button className={\`oph-btn oph-btn--\${variant}\`} {...props}>
      {children}
    </button>
  );
}`,
    cssCode: `.oph-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.7rem 1.35rem;
  font-size: 0.74rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  transition: all 0.35s var(--ease-water);
}
.oph-btn--primary {
  background: var(--ink-primary);
  color: var(--bg-surface);
  border: 1px solid var(--ink-primary);
}
.oph-btn--outline {
  border: 1px solid var(--hairline-strong);
  color: var(--ink-primary);
}
.oph-btn--quiet {
  padding-inline: 0.2rem;
  border-bottom: 1px solid var(--hairline-strong);
  color: var(--ink-secondary);
}`,
  },
  {
    id: 'input',
    number: 'C.02',
    name: 'Input',
    subtitle: 'Archival underline field',
    description:
      'Distraction-free text entry anchored by a single hairline rule that deepens smoothly on focus.',
    usageCode: `export function Input({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label?: string }) {
  return (
    <label className="oph-field">
      {label && <span className="oph-field__label">{label}</span>}
      <input className="oph-field__input" {...props} />
    </label>
  );
}`,
    cssCode: `.oph-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}
.oph-field__label {
  font-family: var(--font-mono);
  font-size: 0.66rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-muted);
}
.oph-field__input {
  border-bottom: 1px solid var(--hairline-strong);
  padding: 0.55rem 0;
  font-size: 0.92rem;
  color: var(--ink-primary);
  transition: border-color 0.35s var(--ease-water);
}
.oph-field__input:focus {
  outline: none;
  border-color: var(--ink-primary);
}`,
  },
  {
    id: 'badge',
    number: 'C.03',
    name: 'Badge',
    subtitle: 'Index & status markers',
    description:
      'Muted botanical pigment chips for edition numbers, states, and taxonomy without loud saturation.',
    usageCode: `export function Badge({
  tone = 'neutral',
  children,
}: {
  tone?: 'neutral' | 'willow' | 'stream' | 'rose';
  children: React.ReactNode;
}) {
  return (
    <span className={\`oph-badge oph-badge--\${tone}\`}>
      {children}
    </span>
  );
}`,
    cssCode: `.oph-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.28rem 0.65rem;
  border: 1px solid var(--hairline-strong);
  font-family: var(--font-mono);
  font-size: 0.66rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}`,
  },
  {
    id: 'tabs',
    number: 'C.04',
    name: 'Tabs',
    subtitle: 'Editorial view switcher',
    description:
      'Accessible hairline tab bar with crisp active underline—ideal for switching docs, previews, or code.',
    usageCode: `export function Tabs<T extends string>({
  items,
  active,
  onChange,
}: {
  items: T[];
  active: T;
  onChange: (item: T) => void;
}) {
  return (
    <div className="oph-tabs" role="tablist">
      {items.map((item) => (
        <button
          key={item}
          role="tab"
          aria-selected={active === item}
          className={active === item ? 'oph-tab is-active' : 'oph-tab'}
          onClick={() => onChange(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}`,
    cssCode: `.oph-tabs {
  display: inline-flex;
  border-bottom: 1px solid var(--hairline);
  gap: 0.4rem;
}
.oph-tab {
  padding: 0.5rem 0.85rem;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  text-transform: uppercase;
  color: var(--ink-muted);
  border-bottom: 1px solid transparent;
  margin-bottom: -1px;
}
.oph-tab.is-active {
  color: var(--ink-primary);
  border-bottom-color: var(--ink-primary);
}`,
  },
  {
    id: 'switch',
    number: 'C.05',
    name: 'Switch',
    subtitle: 'Quiet binary toggle',
    description:
      'Tactile sliding toggle using Ophelia’s water easing curve—zero external accessibility library required.',
    usageCode: `export function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      className={checked ? 'oph-switch is-on' : 'oph-switch'}
      onClick={() => onChange(!checked)}
    >
      <span className="oph-switch__track">
        <span className="oph-switch__thumb" />
      </span>
      <span>{label}</span>
    </button>
  );
}`,
    cssCode: `.oph-switch__track {
  width: 38px;
  height: 20px;
  border: 1px solid var(--hairline-strong);
  border-radius: 99px;
  position: relative;
  transition: background 0.35s var(--ease-water);
}
.oph-switch__thumb {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--ink-primary);
  position: absolute;
  top: 3px;
  left: 3px;
  transition: transform 0.35s var(--ease-water);
}
.oph-switch.is-on .oph-switch__thumb {
  transform: translateX(18px);
}`,
  },
  {
    id: 'card',
    number: 'C.06',
    name: 'Plate Card',
    subtitle: 'Mounted archival surface',
    description:
      'Double-framed fine-art container with catalog numbering and subtle hover surface lift.',
    usageCode: `export function PlateCard({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="oph-card">
      <header className="oph-card__head">
        <span>{title}</span>
        <span>{index}</span>
      </header>
      <div className="oph-card__body">{children}</div>
    </article>
  );
}`,
    cssCode: `.oph-card {
  border: 1px solid var(--hairline);
  border-radius: var(--radius-lg);
  background: var(--bg-surface);
  padding: 1.5rem;
  box-shadow: var(--shadow-xs);
  transition: box-shadow 0.35s var(--ease-water);
}
.oph-card:hover {
  box-shadow: var(--shadow-sm);
}`,
  },
  {
    id: 'dialog',
    number: 'C.07',
    name: 'Dialog',
    subtitle: 'Frosted modal sheet',
    description:
      'Accessible overlay dialog with smooth backdrop blur, rounded elevation, and Escape dismiss.',
    usageCode: `export function Dialog({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="oph-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="oph-dialog" onClick={(e) => e.stopPropagation()}>
        <h3>{title}</h3>
        {children}
      </div>
    </div>
  );
}`,
    cssCode: `.oph-backdrop {
  position: fixed;
  inset: 0;
  background: var(--bg-overlay);
  backdrop-filter: blur(10px);
  display: grid;
  place-items: center;
}
.oph-dialog {
  max-width: 420px;
  padding: 1.75rem;
  border-radius: var(--radius-xl);
  background: var(--bg-surface);
  box-shadow: var(--shadow-lg);
}`,
  },
  {
    id: 'accordion',
    number: 'C.08',
    name: 'Accordion',
    subtitle: 'Expandable disclosures',
    description:
      'Clean stacked sections for FAQs, documentation details, and settings panels.',
    usageCode: `export function AccordionItem({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="oph-acc-item">
      <button type="button" aria-expanded={open} onClick={onToggle}>
        {title}
      </button>
      {open && <div className="oph-acc-body">{children}</div>}
    </div>
  );
}`,
    cssCode: `.oph-acc-item {
  border: 1px solid var(--hairline);
  border-radius: var(--radius-sm);
  background: var(--bg-surface);
  overflow: hidden;
}`,
  },
  {
    id: 'tooltip',
    number: 'C.09',
    name: 'Tooltip',
    subtitle: 'Instant micro-hint',
    description:
      'High-contrast floating pill tooltip revealed smoothly on hover or keyboard focus.',
    usageCode: `export function Tooltip({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <span className="oph-tooltip-wrap">
      {children}
      <span role="tooltip" className="oph-tooltip-bubble">
        {label}
      </span>
    </span>
  );
}`,
    cssCode: `.oph-tooltip-bubble {
  padding: 0.36rem 0.75rem;
  border-radius: var(--radius-pill);
  background: var(--ink-primary);
  color: var(--bg-surface);
  font-size: 0.72rem;
}`,
  },
  {
    id: 'dropdown',
    number: 'C.10',
    name: 'Dropdown',
    subtitle: 'Floating option menu',
    description:
      'Elevated menu picker with crisp hover highlights and keyboard-friendly button states.',
    usageCode: `export function Dropdown({
  value,
  options,
  onChange,
}: {
  value: string;
  options: string[];
  onChange: (next: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="oph-dropdown">
      <button onClick={() => setOpen((o) => !o)}>{value}</button>
      {open && (
        <div className="oph-dropdown-menu" role="menu">
          {options.map((opt) => (
            <button key={opt} onClick={() => { onChange(opt); setOpen(false); }}>
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}`,
    cssCode: `.oph-dropdown-menu {
  padding: 0.35rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--hairline-strong);
  background: var(--bg-surface);
  box-shadow: var(--shadow-md);
}`,
  },
];
