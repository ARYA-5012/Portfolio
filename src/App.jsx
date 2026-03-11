import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ContentRow from './components/ContentRow';
import ProjectModal from './components/ProjectModal';
import Footer from './components/Footer';
import YourNextWatch from './components/YourNextWatch';
import Top10Projects from './components/Top10Projects';
import JarvisWidget from './components/JarvisWidget';
import portfolioData from './data/portfolio.json';

function App() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCardClick = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedItem(null), 300);
  };

  return (
    <div className="min-h-screen bg-[#141414]">
      <Navbar />

      <main>
        {/* Hero Section */}
        <Hero personal={portfolioData.personal} />

        {/* Dynamic GitHub Sections */}
        <div className="relative z-10 -mt-20 md:-mt-32">
          <YourNextWatch onCardClick={handleCardClick} />
          <Top10Projects onCardClick={handleCardClick} />

          {/* Static Content Rows */}
          {portfolioData.categories.map((category) => (
            <ContentRow
              key={category.id}
              category={category}
              onCardClick={handleCardClick}
            />
          ))}
        </div>
      </main>

      <Footer personal={portfolioData.personal} />

      {/* JARVIS AI Chat Widget */}
      <JarvisWidget />

      {/* Project Modal */}
      <ProjectModal
        item={selectedItem}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
