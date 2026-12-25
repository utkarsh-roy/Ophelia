import { useCallback, useEffect, useRef, useState } from 'react';
import { ComponentsSection } from './components/ComponentsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InspectionPlate } from './components/InspectionPlate';
import { MovementsSection } from './components/MovementsSection';
import { PlatesSection } from './components/PlatesSection';
import { SpecsStrip } from './components/SpecsStrip';
import { StudiesGallery } from './components/StudiesGallery';
import { Toast } from './components/Toast';
import type { OpheliaIcon } from './data/icons';
import { useOpheliaRipple } from './hooks/useOpheliaRipple';
import { useToast } from './hooks/useToast';

export function App() {
  useOpheliaRipple();
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [selectedIcon, setSelectedIcon] = useState<OpheliaIcon | null>(null);
  const [visibleList, setVisibleList] = useState<OpheliaIcon[]>([]);
  const [initialStroke, setInitialStroke] = useState(1.25);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const { toast, showToast } = useToast();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleQuickSearch = useCallback(() => {
    const studiesSection = document.getElementById('studies');
    studiesSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 320);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        handleQuickSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleQuickSearch]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleSelectIcon = (
    icon: OpheliaIcon,
    strokeWidth: number,
    list: OpheliaIcon[]
  ) => {
    setInitialStroke(strokeWidth);
    setVisibleList(list);
    setSelectedIcon(icon);
  };

  const handleNavigate = useCallback(
    (direction: -1 | 1) => {
      if (!selectedIcon || visibleList.length <= 1) return;
      const idx = visibleList.findIndex((i) => i.id === selectedIcon.id);
      if (idx === -1) return;
      const nextIdx = (idx + direction + visibleList.length) % visibleList.length;
      setSelectedIcon(visibleList[nextIdx]);
    },
    [selectedIcon, visibleList]
  );

  return (
    <>
      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onQuickSearch={handleQuickSearch}
      />
      <main>
        <Hero />
        <SpecsStrip />
        <StudiesGallery
          searchInputRef={searchInputRef}
          onSelectIcon={handleSelectIcon}
          onNotify={showToast}
        />
        <ComponentsSection onNotify={showToast} />
        <MovementsSection onNotify={showToast} />
        <PlatesSection onNotify={showToast} />
      </main>
      <Footer />

      <InspectionPlate
        icon={selectedIcon}
        initialStroke={initialStroke}
        onClose={() => setSelectedIcon(null)}
        onNavigate={handleNavigate}
        hasNavigation={visibleList.length > 1}
        onNotify={showToast}
      />

      <Toast toast={toast} />
    </>
  );
}
