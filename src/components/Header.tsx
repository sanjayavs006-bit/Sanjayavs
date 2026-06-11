import React, { useState, useRef } from 'react';
import { Search, BookOpen, Menu, X } from 'lucide-react';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  onSearchDoc: (query: string) => void;
  onOpenDocs: () => void;
}

export default function Header({ onNavigate, onSearchDoc, onOpenDocs }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  const menuItems = [
    { name: 'Home', target: 'home' },
    { name: 'About', target: 'about' },
    { name: 'Products', target: 'products' },
    { name: 'Community', target: 'community' },
    { name: 'Guides & Education', target: 'guides' },
    { name: 'Documentation Hub', target: 'documentation' },
    { name: 'FAQ', target: 'faq' }
  ];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchVal(val);
    onSearchDoc(val);
  };

  const clearSearch = () => {
    setSearchVal('');
    onSearchDoc('');
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#F8F7F5]/90 dark:bg-[#0C0A09]/90 backdrop-blur-md border-b border-[#E5E5E5] dark:border-[#292524] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => onNavigate('home')} 
          className="flex items-center gap-2.5 cursor-pointer group"
          id="header-logo-container"
        >
          <div className="w-8 h-8 rounded-sm bg-[#111111] dark:bg-[#FAFAFA] flex items-center justify-center text-white dark:text-[#111111] font-mono font-bold text-lg tracking-tighter transition-all duration-300 group-hover:rotate-6 group-hover:scale-105">
            C
          </div>
          <span className="font-sans text-[14px] sm:text-[15px] xl:text-base font-bold tracking-tight uppercase italic text-[#111111] dark:text-[#FAFAFA] hover:text-[#7C3AED] transition-colors duration-200">
            Concrete Protocol
          </span>
        </div>

        {/* Desktop Menu - Editorial & spacious with responsive gaps to prevent crowding */}
        <nav className="hidden lg:flex gap-4 xl:gap-6 text-[13px] font-medium text-[#666666] dark:text-[#A8A29E]" id="desktop-nav-menu">
          {menuItems.map((item) => (
            <button
              key={item.target}
              onClick={() => onNavigate(item.target)}
              className="font-sans text-[12px] xl:text-[13px] font-medium text-[#666666] dark:text-[#A8A29E] hover:text-[#111111] dark:hover:text-[#FAFAFA] transition-colors duration-200 cursor-pointer relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1.5px] after:bg-[#7C3AED] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-4 xl:gap-5" id="header-right-actions">
          {/* Dynamic Search Box */}
          <div className={`relative flex items-center h-9 rounded-sm border transition-all duration-300 ${
            searchFocused 
              ? 'w-52 border-[#111111] dark:border-[#FAFAFA] bg-white dark:bg-[#1C1917]' 
              : 'w-40 border-[#E5E5E5] dark:border-[#292524] bg-white/70 dark:bg-[#1C1917]/70'
          }`}>
            <Search 
              className="w-3.5 h-3.5 ml-3 text-[#666666] dark:text-[#A8A29E] cursor-pointer hover:text-[#7C3AED] transition-colors" 
              onClick={() => {
                if (searchVal.trim()) {
                  onNavigate('documentation');
                }
              }}
            />
            <input
              type="text"
              ref={searchInputRef}
              value={searchVal}
              onChange={handleSearchChange}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  onNavigate('documentation');
                }
              }}
              placeholder="Search guides..."
              className="w-full h-full bg-transparent border-0 pl-2 pr-8 text-xs font-sans text-[#111111] dark:text-[#FAFAFA] focus:outline-none focus:ring-0 placeholder-[#999999] dark:placeholder-[#57534E]"
            />
            {searchVal && (
              <button 
                onClick={clearSearch} 
                className="absolute right-2.5 text-[#666666] dark:text-[#A8A29E] hover:text-[#111111] dark:hover:text-[#FAFAFA] text-xs font-mono"
              >
                ×
              </button>
            )}
          </div>




          <button
            onClick={onOpenDocs}
            className="flex items-center gap-1.5 px-3.5 py-1.5 border border-[#111111] dark:border-[#FAFAFA] rounded-full text-[#111111] dark:text-[#FAFAFA] bg-transparent font-sans text-xs xl:text-[13px] font-medium hover:bg-[#F3F1EE] dark:hover:bg-[#1C1917] transition-all duration-200 cursor-pointer"
            id="docs-header-btn"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#666666] dark:text-[#A8A29E]" />
            Documentation
          </button>
        </div>

        {/* Mobile menu and search buttons */}
        <div className="flex lg:hidden items-center gap-3">


          <button 
            onClick={onOpenDocs} 
            className="p-2 text-[#666666] dark:text-[#A8A29E] hover:text-[#111111] dark:hover:text-[#FAFAFA] bg-white dark:bg-[#1C1917] rounded-md border border-[#E5E5E5] dark:border-[#292524]"
            title="Read documentation"
          >
            <BookOpen className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#111111] dark:text-[#FAFAFA] bg-white dark:bg-[#1C1917] rounded-md border border-[#E5E5E5] dark:border-[#292524]"
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Slideout */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#F8F7F5] dark:bg-[#0C0A09] border-b border-[#E5E5E5] dark:border-[#292524] px-6 py-8 shadow-xl flex flex-col gap-6 animate-fadeIn">
          {/* Mobile search bar */}
          <div className="relative flex items-center h-10 rounded-md border border-[#E5E5E5] dark:border-[#292524] bg-white dark:bg-[#1C1917] w-full">
            <Search 
              className="w-4 h-4 ml-3 text-[#666666] dark:text-[#A8A29E] cursor-pointer hover:text-[#7C3AED] transition-colors" 
              onClick={() => {
                if (searchVal.trim()) {
                  onNavigate('documentation');
                  setMobileMenuOpen(false);
                }
              }}
            />
            <input
              type="text"
              value={searchVal}
              onChange={handleSearchChange}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  onNavigate('documentation');
                  setMobileMenuOpen(false);
                }
              }}
              placeholder="Search knowledge hub..."
              className="w-full h-full bg-transparent border-0 pl-2 pr-4 text-sm font-sans focus:outline-none focus:ring-0 text-[#111111] dark:text-[#FAFAFA]"
            />
          </div>

          <div className="flex flex-col gap-4">
            {menuItems.map((item) => (
              <button
                key={item.target}
                onClick={() => {
                  onNavigate(item.target);
                  setMobileMenuOpen(false);
                }}
                className="font-sans text-base font-semibold text-left text-[#666666] dark:text-[#A8A29E] hover:text-[#111111] dark:hover:text-[#FAFAFA] py-1 border-b border-[#E5E5E5]/40 dark:border-[#292524]/40"
              >
                {item.name}
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              onOpenDocs();
              setMobileMenuOpen(false);
            }}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-md bg-[#7C3AED] text-white font-sans text-sm font-semibold hover:bg-opacity-90 transition-all duration-200"
          >
            <BookOpen className="w-4 h-4" />
            Explore Documentation Hub
          </button>
        </div>
      )}
    </header>
  );
}
