import { useEffect, useState } from 'react';
import { FaqContactSection } from './components/FaqContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { TrustStrip } from './components/TrustStrip';
import { PACKAGE_OPTIONS, type ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState<string>(PACKAGE_OPTIONS[1]);
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const isEditableTarget = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable;
    };

    const handleContextMenu = (event: MouseEvent) => {
      event.preventDefault();
    };

    const handleCopyOrCut = (event: ClipboardEvent) => {
      if (!isEditableTarget(event.target)) {
        event.preventDefault();
      }
    };

    const handleDragStart = (event: DragEvent) => {
      event.preventDefault();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      const ctrlOrMeta = event.ctrlKey || event.metaKey;

      // Allow normal editing inside inquiry form fields
      if (isEditableTarget(event.target)) {
        if (ctrlOrMeta && ['s', 'u', 'p'].includes(key)) {
          event.preventDefault();
        }
        return;
      }

      if (
        key === 'f12' ||
        (ctrlOrMeta && ['c', 'x', 'a', 'u', 's', 'p'].includes(key)) ||
        (ctrlOrMeta && event.shiftKey && ['i', 'j', 'c'].includes(key))
      ) {
        event.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('copy', handleCopyOrCut);
    document.addEventListener('cut', handleCopyOrCut);
    document.addEventListener('dragstart', handleDragStart);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('copy', handleCopyOrCut);
      document.removeEventListener('cut', handleCopyOrCut);
      document.removeEventListener('dragstart', handleDragStart);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const scrollToContact = () => {
    const target = document.getElementById('contact');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectPackage = (packageValue: string) => {
    setSelectedPackage(packageValue);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-[#f1f5f9]">
      <Navbar onStartProject={scrollToContact} />

      <main>
        <HeroSection onStartProject={scrollToContact} />
        <TrustStrip />
        <ProjectsSection onInspectProject={setInspectedProject} />
        <PricingSection onSelectPackage={handleSelectPackage} />
        <FaqContactSection
          selectedPackage={selectedPackage}
          onPackageChange={setSelectedPackage}
        />
      </main>

      <Footer />

      <ProjectModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />
    </div>
  );
}
