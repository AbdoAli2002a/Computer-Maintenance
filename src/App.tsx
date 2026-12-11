import { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MotherboardExplorer } from './components/MotherboardExplorer';
import { PCComponentsSection } from './components/PCComponentsSection';
import { ComponentGallerySection } from './components/ComponentGallerySection';
import { RamGuideSection } from './components/RamGuideSection';
import { StorageGuideSection } from './components/StorageGuideSection';
import { PsuGuideSection } from './components/PsuGuideSection';
import { MaintenanceLabsSection } from './components/MaintenanceLabsSection';
import { BiosBootSection } from './components/BiosBootSection';
import { DataFlowSimulator } from './components/DataFlowSimulator';
import { ComparisonSection } from './components/ComparisonSection';
import { QuizAndGlossary } from './components/QuizAndGlossary';
import { SearchModal } from './components/SearchModal';
import { StudyGuideExportModal } from './components/StudyGuideExportModal';
import { LocalChatbotWidget } from './components/LocalChatbotWidget';
import { Footer } from './components/Footer';
import { MOTHERBOARD_PARTS } from './data/motherboardData';

const STORAGE_KEY = 'atlas-atad-studied-parts-v1';

export function App() {
  const [selectedPartId, setSelectedPartId] = useState<string>('cpu-socket');
  const [selectedRearPortId, setSelectedRearPortId] = useState<string>('usb3-gen1');
  const [moboViewMode, setMoboViewMode] = useState<'blueprint' | 'rear-io' | 'photo'>('blueprint');
  const [activePCModalId, setActivePCModalId] = useState<string | null>(null);
  const [quizGlossaryTab, setQuizGlossaryTab] = useState<'quiz' | 'glossary'>('quiz');
  const [glossaryQuery, setGlossaryQuery] = useState<string>('');
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [exportOpen, setExportOpen] = useState<boolean>(false);
  const [exportGlossaryCat, setExportGlossaryCat] = useState<string>('الكل');

  const [studiedIds, setStudiedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return ['cpu-socket'];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(studiedIds));
    } catch {
      // ignore storage errors
    }
  }, [studiedIds]);

  // Ctrl+K / Cmd+K quick search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleToggleStudied = useCallback((id: string) => {
    setStudiedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const handleSelectMoboPart = useCallback((id: string) => {
    setSelectedPartId(id);
    // Automatically track visited part gently so user feels natural progress
    setStudiedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleQuickInspect = (partId: string) => {
    setMoboViewMode('blueprint');
    handleSelectMoboPart(partId);
    scrollToElement('motherboard-explorer');
  };

  const handleSearchSelect = (res: {
    type: 'mobo' | 'rear' | 'pc' | 'glossary';
    targetId: string;
  }) => {
    if (res.type === 'mobo') {
      setMoboViewMode('blueprint');
      handleSelectMoboPart(res.targetId);
      scrollToElement('motherboard-explorer');
    } else if (res.type === 'rear') {
      setMoboViewMode('rear-io');
      setSelectedRearPortId(res.targetId);
      scrollToElement('motherboard-explorer');
    } else if (res.type === 'pc') {
      scrollToElement('pc-components');
      setActivePCModalId(res.targetId);
    } else if (res.type === 'glossary') {
      setQuizGlossaryTab('glossary');
      setGlossaryQuery(res.targetId);
      scrollToElement('quiz-glossary');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#0F172A]">
      <Navbar
        studiedCount={studiedIds.length}
        totalParts={MOTHERBOARD_PARTS.length}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenExport={() => {
          setExportGlossaryCat('الكل');
          setExportOpen(true);
        }}
      />

      <main className="flex-1">
        <HeroSection onQuickInspect={handleQuickInspect} />

        <MotherboardExplorer
          selectedPartId={selectedPartId}
          onSelectPart={handleSelectMoboPart}
          studiedIds={studiedIds}
          onToggleStudied={handleToggleStudied}
          viewMode={moboViewMode}
          onChangeViewMode={setMoboViewMode}
          selectedRearPortId={selectedRearPortId}
          onSelectRearPort={setSelectedRearPortId}
          onOpenExport={() => {
            setExportGlossaryCat('الكل');
            setExportOpen(true);
          }}
        />

        <PCComponentsSection
          activeModalId={activePCModalId}
          onOpenModal={setActivePCModalId}
        />

        <ComponentGallerySection />

        <RamGuideSection />

        <StorageGuideSection />

        <PsuGuideSection />

        <MaintenanceLabsSection />

        <BiosBootSection />

        <DataFlowSimulator />

        <ComparisonSection />

        <QuizAndGlossary
          activeTab={quizGlossaryTab}
          onChangeTab={setQuizGlossaryTab}
          initialGlossaryQuery={glossaryQuery}
          onOpenExport={(cat) => {
            setExportGlossaryCat(cat || 'الكل');
            setExportOpen(true);
          }}
        />
      </main>

      <Footer
        studiedCount={studiedIds.length}
        totalParts={MOTHERBOARD_PARTS.length}
        onResetProgress={() => setStudiedIds([])}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectResult={handleSearchSelect}
      />

      <StudyGuideExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        studiedIds={studiedIds}
        defaultGlossaryCategory={exportGlossaryCat}
      />

      <LocalChatbotWidget />
    </div>
  );
}

export default App;
