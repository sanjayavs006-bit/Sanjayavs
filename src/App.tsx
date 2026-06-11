import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhatIsConcrete from './components/WhatIsConcrete';
import DefiProblems from './components/DefiProblems';
import Products from './components/Products';
import HowItWorks from './components/HowItWorks';
import DocHub from './components/DocHub';
import Community from './components/Community';
import WeeklyArticles from './components/WeeklyArticles';
import SecurityInfra from './components/SecurityInfra';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';

export default function App() {
  const [docSearchQuery, setDocSearchQuery] = useState('');

  useEffect(() => {
    document.documentElement.classList.remove('dark');
    localStorage.removeItem('theme');
  }, []);

  // Premium Offset Scrolling behavior to align sections perfectly and account for the sticky header
  const handlePageNavigation = (targetPath: string) => {
    const idMap: Record<string, string> = {
      home: 'hero',
      about: 'about',
      products: 'products',
      'products-earn': 'products',
      'products-borrow': 'products',
      'products-custody': 'products',
      'products-ctassets': 'products',
      community: 'community',
      'roles-rewards': 'community',
      guides: 'weekly-articles',
      'weekly-articles': 'weekly-articles',
      documentation: 'guides', // DocHub section element uses "guides" as its ID
      faq: 'faq'
    };

    const elementId = idMap[targetPath] || targetPath;
    const element = document.getElementById(elementId);
    
    if (element) {
      const headerOffset = 72; // height of the sticky navigation header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleSearchCommit = (query: string) => {
    setDocSearchQuery(query);
    if (query.trim().length > 0) {
      handlePageNavigation('documentation');
    }
  };

  const handleOpenDocsWiki = () => {
    handlePageNavigation('documentation');
  };

  return (
    <div className="bg-[#F8F7F5] min-h-screen text-[#111111] antialiased selection:bg-[#7C3AED]/20 selection:text-[#7C3AED] relative transition-colors duration-300">
      
      {/* Sticky Header with integrated search proxy and direct navigation control */}
      <Header 
        onNavigate={handlePageNavigation} 
        onSearchDoc={handleSearchCommit} 
        onOpenDocs={handleOpenDocsWiki} 
      />

      {/* Main Single Page Content Pipeline */}
      <main className="relative">
        <Hero 
          onLearnMore={() => handlePageNavigation('about')} 
          onExploreGuides={() => handlePageNavigation('documentation')} 
        />
        
        <WhatIsConcrete />
        
        <DefiProblems />
        
        <Products />
        
        <HowItWorks />
        
        <DocHub searchQuery={docSearchQuery} />
        
        <Community />
        
        <WeeklyArticles />
        
        <SecurityInfra />
        
        <FAQSection />
      </main>

      {/* Bottom Footer Panel with automated section scroll listeners */}
      <Footer 
        onNavigate={handlePageNavigation} 
        onOpenDocs={handleOpenDocsWiki} 
      />

    </div>
  );
}
