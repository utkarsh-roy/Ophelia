interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onQuickSearch: () => void;
}

export function Header({ theme, onToggleTheme, onQuickSearch }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-mark" aria-label="Ophelia home">
          <span className="brand-wordmark">Ophelia</span>
          <span className="brand-edition">Vol. I</span>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#studies" className="nav-link">
            Icons
          </a>
          <a href="#components" className="nav-link">
            Components
          </a>
          <a href="#movements" className="nav-link">
            Motion
          </a>
          <a href="#plates" className="nav-link">
            Styling
          </a>

          <button
            type="button"
            className="nav-search-btn"
            onClick={onQuickSearch}
            aria-label="Search icon studies"
          >
            <span>Search</span>
            <kbd className="kbd-hint">⌘K</kbd>
          </button>

          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'Gallery Night' : 'Warm Light'} mode`}
          >
            <span aria-hidden="true">{theme === 'light' ? '◐' : '◑'}</span>
            <span>{theme === 'light' ? 'Light' : 'Night'}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
