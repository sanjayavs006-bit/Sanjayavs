import React, { useState, useRef, useEffect } from 'react';
import { Search, BookOpen, Menu, X, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  onSearchDoc: (query: string) => void;
  onOpenDocs: () => void;
  isDark: boolean;
  onToggleDark: () => void;
}

export default function Header({ onNavigate, onSearchDoc, onOpenDocs, isDark, onToggleDark }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  const menuItems = [
    { name: 'About', target: 'about' },
    { name: 'Products', target: 'products' },
    { name: 'Learn', target: 'how-it-works' },
    { name: 'Community', target: 'community' },
    { name: 'Guides', target: 'guides' },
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
    <header className="sticky top-0 z-50 bg-[#F8F7F5]/90 backdrop-blur-md border-b border-[#E5E5E5] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => onNavigate('hero')} 
          className="flex items-center gap-2.5 cursor-pointer group"
          id="header-logo-container"
        >
          <div className="w-8 h-8 rounded-sm bg-[#111111] flex items-center justify-center text-white font-mono font-bold text-lg tracking-tighter transition-transform duration-300 group-hover:rotate-6">
            C
          </div>
          <span className="font-sans text-[15px] sm:text-lg font-bold tracking-tight uppercase italic text-[#111111] hover:text-[#7C3AED] transition-colors duration-200">
            Concrete Protocol
          </span>
        </div>

        {/* Desktop Menu - Editorial & spacious */}
        <nav className="hidden lg:flex gap-8 text-[13px] font-medium text-[#666666]" id="desktop-nav-menu">
          {menuItems.map((item) => (
            <button
              key={item.target}
              onClick={() => onNavigate(item.target)}
              className="font-sans text-[13px] font-medium text-[#666666] hover:text-[#111111] transition-colors duration-200 cursor-pointer relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[#7C3AED] after:scale-x-0 group-hover:after:scale-x-100 after:transition-transform after:duration-300"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-6" id="header-right-actions">
          {/* Dynamic Search Box */}
          <div className={`relative flex items-center h-9 rounded-sm border bg-white transition-all duration-300 ${
            searchFocused ? 'w-56 border-[#111111]' : 'w-44 border-[#E5E5E5]'
          }`}>
            <Search 
              className="w-4 h-4 ml-3 text-[#666666] cursor-pointer hover:text-[#7C3AED] transition-colors" 
              onClick={() => {
                if (searchVal.trim()) {
                  onNavigate('guides');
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
                  onNavigate('guides');
                }
              }}
              placeholder="Search guides..."
              className="w-full h-full bg-transparent border-0 pl-2 pr-8 text-xs font-sans text-[#111111] focus:outline-none focus:ring-0 placeholder-[#999999]"
            />
            {searchVal && (
              <button 
                onClick={clearSearch} 
                className="absolute right-2.5 text-[#666666] hover:text-[#111111] text-xs font-mono"
              >
                ×
              </button>
            )}
          </div>

          <button
            onClick={onOpenDocs}
            className="flex items-center gap-1.5 px-4 py-1.5 border border-[#111111] rounded-full text-[#111111] bg-transparent font-sans text-[13px] font-medium hover:bg-[#F3F1EE] transition-all duration-200 cursor-pointer"
            id="docs-header-btn"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#666666]" />
            Documentation
          </button>

          {/* Theme switcher */}
          <button
            onClick={onToggleDark}
            className="p-2 text-[#666666] hover:text-[#111111] bg-white rounded-md border border-[#E5E5E5] flex items-center justify-center transition-all duration-200 cursor-pointer"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            id="theme-toggler"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile menu and search buttons */}
        <div className="flex lg:hidden items-center gap-3">
          {/* Mobile theme switcher */}
          <button
            onClick={onToggleDark}
            className="p-2 text-[#666666] hover:text-[#111111] bg-white rounded-md border border-[#E5E5E5] flex items-center justify-center transition-all duration-200 cursor-pointer"
            title="Toggle theme"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4" />}
          </button>
          
          <button 
            onClick={onOpenDocs} 
            className="p-2 text-[#666666] hover:text-[#111111] bg-white rounded-md border border-[#E5E5E5]"
            title="Read documentation"
          >
            <BookOpen className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#111111] bg-white rounded-md border border-[#E5E5E5]"
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Slideout */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#F8F7F5] border-b border-[#E5E5E5] px-6 py-8 shadow-xl flex flex-col gap-6 animate-fadeIn">
          {/* Mobile search bar */}
          <div className="relative flex items-center h-10 rounded-md border border-[#E5E5E5] bg-white w-full">
            <Search 
              className="w-4 h-4 ml-3 text-[#666666] cursor-pointer hover:text-[#7C3AED] transition-colors" 
              onClick={() => {
                if (searchVal.trim()) {
                  onNavigate('guides');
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
                  onNavigate('guides');
                  setMobileMenuOpen(false);
                }
              }}
              placeholder="Search knowledge hub..."
              className="w-full h-full bg-transparent border-0 pl-2 pr-4 text-sm font-sans focus:outline-none focus:ring-0 text-[#111111]"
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
                className="font-sans text-base font-semibold text-left text-[#666666] hover:text-[#111111] py-1 border-b border-[#E5E5E5]/40"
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
