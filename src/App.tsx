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
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || document.documentElement.classList.contains('dark');
    }
    return false;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  // Handle smooth scroll navigation
  const handleScrollToSegment = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Coordinate Search bar typing
  const handleSearchCommit = (query: string) => {
    setDocSearchQuery(query);
  };

  // Direct Documentation showcase scroll
  const handleOpenDocsWiki = () => {
    handleScrollToSegment('guides');
  };

  return (
    <div className="bg-[#F8F7F5] min-h-screen text-[#111111] antialiased selection:bg-[#7C3AED]/20 selection:text-[#7C3AED] relative transition-colors duration-300">
      
      {/* 1. Header (Dynamic Search & Nav) */}
      <Header 
        onNavigate={handleScrollToSegment} 
        onSearchDoc={handleSearchCommit} 
        onOpenDocs={handleOpenDocsWiki} 
        isDark={isDark}
        onToggleDark={() => setIsDark(!isDark)}
      />

      {/* Main Single Page Layout Content */}
      <main className="relative">
        
        {/* 2. Hero Section */}
        <Hero 
          onLearnMore={() => handleScrollToSegment('about')} 
          onExploreGuides={() => handleScrollToSegment('guides')} 
        />

        {/* 3. Chapter 1: What is Concrete System */}
        <WhatIsConcrete />

        {/* 4. Chapter 2: Frictions we Solve */}
        <DefiProblems />

        {/* 5. Chapter 3: Products Suite (Earn, Borrow, Custody, ctAssets) */}
        <Products />

        {/* 6. Chapter 4: On-Chain Asset Flow timeline */}
        <HowItWorks />

        {/* 7. Chapter 5: Live sidebar-powered Notion Docs Wiki Hub */}
        <DocHub searchQuery={docSearchQuery} />

        {/* 8. Chapter 6: Level Progression & Badge Calculator */}
        <Community />

        {/* 9. Chapter 7: Contributor weekly outline guide & Bags estimator */}
        <WeeklyArticles />

        {/* 10. Chapter 8: Security infrastructure multi-barrier stack */}
        <SecurityInfra />

        {/* 11. Chapter 9: Keyword Searchable FAQs Accordion */}
        <FAQSection />

      </main>

      {/* 12. Minimalist footer */}
      <Footer 
        onNavigate={handleScrollToSegment} 
        onOpenDocs={handleOpenDocsWiki} 
      />

    </div>
  );
}
