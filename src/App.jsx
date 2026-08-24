import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import PortfolioGrid from './components/PortfolioGrid.jsx';
import PricingSection from './components/PricingSection.jsx';
import OurPromiseSection from './components/OurPromiseSection.jsx';
import Footer from './components/Footer.jsx';
import PreviewLightbox from './components/PreviewLightbox.jsx';
import DetailsModal from './components/DetailsModal.jsx';

export default function App() {
  const [previewProject, setPreviewProject] = useState(null);
  const [detailsProject, setDetailsProject] = useState(null);
  const isModalOpen = Boolean(previewProject || detailsProject);

  // Mobile/WhatsApp-in-app-browser fix: opening a modal pushes a history
  // entry, so the phone's hardware/gesture back button closes the modal
  // instead of exiting the whole page (which, opened from a WhatsApp link,
  // would otherwise bounce straight back to WhatsApp).
  useEffect(() => {
    const onPopState = () => {
      setPreviewProject(null);
      setDetailsProject(null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openPreview = (project) => {
    if (!isModalOpen) window.history.pushState({ modal: true }, '');
    setDetailsProject(null);
    setPreviewProject(project);
  };
  const openDetails = (project) => {
    if (!isModalOpen) window.history.pushState({ modal: true }, '');
    setPreviewProject(null);
    setDetailsProject(project);
  };
  const closeModal = () => {
    if (isModalOpen) window.history.back();
  };

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <Header />
      <main>
        <Hero />
        <PortfolioGrid onPreview={openPreview} onDetails={openDetails} />
        <PricingSection />
        <OurPromiseSection />
      </main>
      <Footer />

      {previewProject && (
        <PreviewLightbox
          project={previewProject}
          onClose={closeModal}
          onDetails={openDetails}
        />
      )}
      {detailsProject && (
        <DetailsModal
          project={detailsProject}
          onClose={closeModal}
          onPreview={openPreview}
        />
      )}
    </div>
  );
}
