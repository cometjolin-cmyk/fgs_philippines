/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import AboutUs from './components/AboutUs';
import Activities from './components/Activities';
import News from './components/News';
import CultureEducation from './components/CultureEducation';
import JoinUs from './components/JoinUs';
import ContactUs from './components/ContactUs';

export default function App() {
  const [lang, setLang] = useState<Language>('zh');
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [subFilter, setSubFilter] = useState<string>('all');

  const renderActiveTab = () => {
    switch (currentTab) {
      case 'home':
        return (
          <Home 
            lang={lang} 
            setCurrentTab={setCurrentTab} 
            setSubFilter={setSubFilter} 
          />
        );
      case 'about':
        return <AboutUs lang={lang} />;
      case 'activities':
        return (
          <Activities 
            lang={lang} 
            initialFilter={subFilter} 
          />
        );
      case 'news':
        return (
          <News 
            lang={lang} 
            initialFilter={subFilter} 
          />
        );
      case 'culture-education':
        return (
          <CultureEducation 
            lang={lang} 
            initialFilter={subFilter} 
          />
        );
      case 'join':
        return (
          <JoinUs 
            lang={lang} 
            initialFilter={subFilter} 
          />
        );
      case 'contact':
        return (
          <ContactUs 
            lang={lang} 
            selectedTempleId={subFilter} 
          />
        );
      default:
        return (
          <Home 
            lang={lang} 
            setCurrentTab={setCurrentTab} 
            setSubFilter={setSubFilter} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col justify-between selection:bg-[#2F4F4F]/20 selection:text-[#2F4F4F]" id="app-root-container">
      
      {/* Top sticky navigation bar */}
      <Header
        lang={lang}
        setLang={setLang}
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        setSubFilter={setSubFilter}
      />

      {/* Main page content with smooth animation transitions */}
      <main className="flex-grow w-full relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="w-full"
            id={`tab-wrapper-${currentTab}`}
          >
            {renderActiveTab()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom global multi-column footer */}
      <Footer
        lang={lang}
        setCurrentTab={setCurrentTab}
        setSubFilter={setSubFilter}
      />

    </div>
  );
}
