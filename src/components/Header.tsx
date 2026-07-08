/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Menu, X, Globe, Facebook, ChevronDown, Compass } from 'lucide-react';
import { Language } from '../types';

interface HeaderProps {
  lang: Language;
  setLang: (lang: Language) => void;
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  setSubFilter: (filter: string) => void;
}

export default function Header({ lang, setLang, currentTab, setCurrentTab, setSubFilter }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navigationItems = [
    {
      id: 'home',
      label: { zh: '首頁', en: 'Home' }
    },
    {
      id: 'about',
      label: { zh: '關於我們', en: 'About Us' }
    },
    {
      id: 'activities',
      label: { zh: '近期活動', en: 'Activities' },
      dropdown: [
        { id: 'education', label: { zh: '文教活動', en: 'Cultural & Educational' } },
        { id: 'dharma', label: { zh: '法會修持', en: 'Dharma & Cultivation' } }
      ]
    },
    {
      id: 'news',
      label: { zh: '新聞報導', en: 'News' },
      dropdown: [
        { id: 'text', label: { zh: '文字報導', en: 'Articles' } },
        { id: 'video', label: { zh: '影音報導', en: 'Videos' } }
      ]
    },
    {
      id: 'culture-education',
      label: { zh: '文化教育', en: 'Culture & Edu' },
      dropdown: [
        { id: 'culture', label: { zh: '文化類別', en: 'Culture Projects' } },
        { id: 'education', label: { zh: '教育機構', en: 'Education Institutes' } }
      ]
    },
    {
      id: 'join',
      label: { zh: '加入佛光', en: 'Join Us' },
      dropdown: [
        { id: 'youth', label: { zh: '佛光青年團', en: 'YAD Youth Group' } },
        { id: 'blia', label: { zh: '佛光會', en: 'BLIA Association' } }
      ]
    },
    {
      id: 'contact',
      label: { zh: '聯繫我們', en: 'Contact Us' }
    }
  ];

  const handleNavClick = (tabId: string, subId?: string) => {
    setCurrentTab(tabId);
    if (subId) {
      setSubFilter(subId);
    } else {
      setSubFilter('all');
    }
    setIsOpen(false);
    setActiveDropdown(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#D4AF37]/30 shadow-sm" id="header-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Brand Area */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group" 
            onClick={() => handleNavClick('home')}
            id="header-logo-area"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-[#D4AF37] text-white font-bold transition-transform duration-300 group-hover:rotate-12">
              <Compass className="w-5 h-5 text-white" />
              <div className="absolute inset-0 rounded-full border-2 border-[#D4AF37]/40 animate-ping-slow pointer-events-none" />
            </div>
            <div className="flex flex-col text-left">
              <h1 className="font-serif text-sm font-bold tracking-tight uppercase leading-none text-[#1A1A1A]">
                {lang === 'zh' ? '菲律賓佛光山' : 'FGS Mabuhay Temple'}
              </h1>
              <span className="text-[10px] text-[#2F4F4F] opacity-70 tracking-widest uppercase mt-0.5">
                {lang === 'zh' ? 'Fo Guang Shan Philippines' : 'Philippines'}
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-4 text-[11px] font-medium uppercase tracking-widest text-[#2F4F4F]" id="header-desktop-nav">
            {navigationItems.map((item) => (
              <div
                key={item.id}
                className="relative group"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.id)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center px-3 py-2 transition-all duration-200 border-b-2 ${
                    currentTab === item.id
                      ? 'text-[#D4AF37] border-[#D4AF37] font-semibold'
                      : 'text-[#2F4F4F] border-transparent hover:text-[#D4AF37]'
                  }`}
                >
                  {item.label[lang]}
                  {item.dropdown && (
                    <ChevronDown className="ml-1 w-3.5 h-3.5 opacity-60 transition-transform duration-200 group-hover:rotate-180" />
                  )}
                </button>

                {/* Dropdown Menu */}
                {item.dropdown && activeDropdown === item.id && (
                  <div className="absolute left-0 mt-0 w-52 rounded-none bg-white border border-[#D4AF37]/30 shadow-xl py-1.5 z-50 animate-fadeIn" id={`dropdown-${item.id}`}>
                    {item.dropdown.map((sub) => (
                      <button
                        key={sub.id}
                        onClick={() => handleNavClick(item.id, sub.id)}
                        className="w-full text-left px-4 py-2 text-[#2F4F4F] hover:text-[#D4AF37] hover:bg-[#FAF9F6] font-sans text-[10px] tracking-wider uppercase transition-colors"
                      >
                        {sub.label[lang]}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Utility Tools Area */}
          <div className="hidden lg:flex items-center space-x-4" id="header-utilities">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
              className="flex items-center space-x-1 px-3 py-1 border border-[#1A1A1A] text-[#1A1A1A] hover:text-[#D4AF37] hover:border-[#D4AF37] text-[11px] font-bold uppercase transition-all rounded-none"
              title={lang === 'zh' ? 'Switch to English' : '切換為中文'}
              id="lang-toggle-button"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'zh' ? 'EN' : '繁中'}</span>
            </button>

            {/* Facebook Link */}
            <a
              href="https://www.facebook.com/fgsmabuhaytemple"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-8 h-8 border border-[#D4AF37]/40 hover:border-[#D4AF37] hover:bg-[#FAF9F6] text-[#2F4F4F] transition-colors"
              title="Facebook Fan Page"
              id="facebook-header-link"
            >
              <Facebook className="w-4 h-4 fill-current" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-3" id="header-mobile-utilities">
            {/* Lang for mobile */}
            <button
              onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
              className="flex items-center space-x-1 px-2.5 py-1 border border-[#1A1A1A] text-[#1A1A1A] text-[10px] font-bold uppercase font-sans rounded-none"
            >
              <Globe className="w-3 h-3" />
              <span>{lang === 'zh' ? 'EN' : '繁中'}</span>
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-[#2F4F4F] hover:text-[#D4AF37] hover:bg-[#FAF9F6]"
              aria-label="Toggle menu"
              id="hamburger-menu-btn"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isOpen && (
        <div className="lg:hidden border-t border-[#D4AF37]/30 bg-white" id="mobile-drawer-menu">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 max-h-[80vh] overflow-y-auto">
            {navigationItems.map((item) => (
              <div key={item.id} className="border-b border-stone-100 pb-1">
                <button
                  onClick={() => {
                    if (!item.dropdown) {
                      handleNavClick(item.id);
                    } else {
                      setActiveDropdown(activeDropdown === item.id ? null : item.id);
                    }
                  }}
                  className={`w-full flex justify-between items-center px-3 py-2.5 text-xs font-semibold uppercase tracking-wider ${
                    currentTab === item.id
                      ? 'text-[#D4AF37] font-bold'
                      : 'text-[#2F4F4F] hover:text-[#D4AF37]'
                  }`}
                >
                  <span>{item.label[lang]}</span>
                  {item.dropdown && (
                    <ChevronDown className={`w-4 h-4 text-stone-400 transition-transform duration-200 ${activeDropdown === item.id ? 'rotate-180' : ''}`} />
                  )}
                </button>

                {/* Mobile Dropdown Sub-Items */}
                {item.dropdown && activeDropdown === item.id && (
                  <div className="pl-6 pr-3 py-1 space-y-1 bg-[#FAF9F6]">
                    {item.dropdown.map((sub) => (
                      <button
                        key={sub.id}
                        onClick={() => handleNavClick(item.id, sub.id)}
                        className="w-full text-left block px-3 py-2 text-[10px] font-sans text-stone-600 hover:text-[#D4AF37]"
                      >
                        • {sub.label[lang]}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            {/* FB link for mobile */}
            <div className="pt-4 flex justify-center">
              <a
                href="https://www.facebook.com/fgsmabuhaytemple"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-4 py-2 border border-[#D4AF37]/40 text-[#2F4F4F] font-sans text-xs font-medium"
              >
                <Facebook className="w-4 h-4 fill-current" />
                <span>Facebook 粉絲專頁</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
