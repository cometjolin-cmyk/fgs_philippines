/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Compass, Facebook, Youtube, ExternalLink, ShieldCheck, Heart } from 'lucide-react';
import { Language } from '../types';

interface FooterProps {
  lang: Language;
  setCurrentTab: (tab: string) => void;
  setSubFilter: (filter: string) => void;
}

export default function Footer({ lang, setCurrentTab, setSubFilter }: FooterProps) {
  const [showPrivacy, setShowPrivacy] = useState(false);

  const handleLinkClick = (tabId: string, subFilter = 'all') => {
    setCurrentTab(tabId);
    setSubFilter(subFilter);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const globalFgsSites = [
    { name: { zh: '佛光山全球資訊網', en: 'Fo Guang Shan Headquarters' }, url: 'https://www.fgs.org.tw' },
    { name: { zh: '佛陀紀念館', en: 'Fo Guang Shan Buddha Museum' }, url: 'http://www.fgbm.org.tw' },
    { name: { zh: '人間福報', en: 'The Merit Times' }, url: 'https://www.merit-times.com' },
    { name: { zh: '人間衛視', en: 'Beautiful Life Television' }, url: 'http://www.bltv.tv' },
    { name: { zh: '國際佛光會世界總會', en: 'BLIA World Headquarters' }, url: 'https://www.blia.org' }
  ];

  return (
    <footer className="bg-[#2F4F4F] text-[#FAF9F6] border-t-2 border-[#D4AF37] pt-16 pb-8" id="footer-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          
          {/* FGS Brand Introduction */}
          <div className="lg:col-span-2 space-y-4" id="footer-branding">
            <div className="flex items-center space-x-3">
              <Compass className="w-8 h-8 text-[#D4AF37]" />
              <span className="font-serif text-xl font-bold text-white tracking-wide">
                {lang === 'zh' ? '菲律賓佛光山' : 'FGS Philippines'}
              </span>
            </div>
            <p className="font-sans text-xs text-stone-200/90 leading-relaxed max-w-sm">
              {lang === 'zh' 
                ? '秉持星雲大師「以文化弘揚佛法，以教育培養人才，以慈善福利社會，以共修淨化人心」之宗旨，深耕本土，推廣三好與人間佛教。' 
                : 'Following Venerable Master Hsing Yun\'s tenets to propagate Buddhism through culture, foster talent through education, benefit society through charity, and purify minds through practice.'}
            </p>
            {/* Master Hsing Yun Quote */}
            <div className="border-l-2 border-[#D4AF37] pl-3 py-1 bg-[#1A1A1A]/30 rounded-none">
              <p className="font-serif italic text-xs text-stone-200">
                {lang === 'zh' 
                  ? '「心懷度眾慈悲願，身似法器入塵埃；問我一生何所求，平安吉祥滿人間。」' 
                  : '"With compassion to deliver all beings, I dedicate my body as a Dharma vessel; if you ask what I seek in life, may peace and auspiciousness fill the world."'}
              </p>
              <p className="text-[10px] text-[#D4AF37] font-sans mt-1 text-right">
                — {lang === 'zh' ? '星雲大師' : 'Venerable Master Hsing Yun'}
              </p>
            </div>
          </div>

          {/* Quick Links Column */}
          <div id="footer-links-about">
            <h3 className="font-serif text-sm font-semibold text-white tracking-wider uppercase mb-4 pb-2 border-b border-[#D4AF37]/30">
              {lang === 'zh' ? '關於與歡迎' : 'About & Welcome'}
            </h3>
            <ul className="space-y-2 font-sans text-xs">
              <li>
                <button onClick={() => handleLinkClick('about')} className="hover:text-[#D4AF37] hover:underline transition-colors text-stone-200 text-left">
                  {lang === 'zh' ? '關於我們 (宗旨、環境)' : 'About Us & Environment'}
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('activities', 'all')} className="hover:text-[#D4AF37] hover:underline transition-colors text-stone-200 text-left">
                  {lang === 'zh' ? '修持與近期活動' : 'Practice & Activities'}
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('join', 'youth')} className="hover:text-[#D4AF37] hover:underline transition-colors text-stone-200 text-left">
                  {lang === 'zh' ? '加入佛光青年團' : 'Join Youth Group'}
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('join', 'blia')} className="hover:text-[#D4AF37] hover:underline transition-colors text-stone-200 text-left">
                  {lang === 'zh' ? '加入佛光會' : 'Join BLIA Association'}
                </button>
              </li>
            </ul>
          </div>

          {/* Common Links Column */}
          <div id="footer-links-sections">
            <h3 className="font-serif text-sm font-semibold text-white tracking-wider uppercase mb-4 pb-2 border-b border-[#D4AF37]/30">
              {lang === 'zh' ? '常用與文教' : 'Culture & Education'}
            </h3>
            <ul className="space-y-2 font-sans text-xs">
              <li>
                <button onClick={() => handleLinkClick('culture-education', 'culture')} className="hover:text-[#D4AF37] hover:underline transition-colors text-stone-200 text-left">
                  {lang === 'zh' ? '悉達多太子音樂劇' : 'Siddhartha Musical'}
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('culture-education', 'education')} className="hover:text-[#D4AF37] hover:underline transition-colors text-stone-200 text-left">
                  {lang === 'zh' ? '大雅台光明大學' : 'Guang Ming College'}
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('news', 'text')} className="hover:text-[#D4AF37] hover:underline transition-colors text-stone-200 text-left">
                  {lang === 'zh' ? '最新動態與新聞' : 'News Reports'}
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('contact')} className="hover:text-[#D4AF37] hover:underline transition-colors text-stone-200 text-left">
                  {lang === 'zh' ? '道場通訊與諮詢' : 'Contact & Directories'}
                </button>
              </li>
            </ul>
          </div>

          {/* Follow Us / Social Column */}
          <div id="footer-links-social">
            <h3 className="font-serif text-sm font-semibold text-white tracking-wider uppercase mb-4 pb-2 border-b border-[#D4AF37]/30">
              {lang === 'zh' ? '關注我們' : 'Follow Us'}
            </h3>
            <div className="flex flex-col space-y-3 font-sans text-xs text-stone-200">
              <a 
                href="https://www.facebook.com/fgsmabuhaytemple" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center space-x-2 hover:text-[#D4AF37] transition-colors"
              >
                <Facebook className="w-4 h-4 text-blue-400 fill-current" />
                <span>Facebook (萬年寺)</span>
              </a>
              <a 
                href="https://www.youtube.com/@fgsmabuhay" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center space-x-2 hover:text-[#D4AF37] transition-colors"
              >
                <Youtube className="w-4 h-4 text-red-400" />
                <span>YouTube 影音弘法</span>
              </a>
              <div className="pt-2">
                <span className="text-[10px] text-stone-300 uppercase tracking-widest block mb-1">
                  {lang === 'zh' ? '佛光口號' : 'TAG Campaign'}
                </span>
                <p className="text-[#D4AF37] font-serif font-bold text-xs uppercase tracking-wide">
                  {lang === 'zh' ? '做好事 • 說好話 • 存好心' : 'Do Good, Speak Good, Think Good'}
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Global FGS Temples Section (了解更多) */}
        <div className="border-t border-[#D4AF37]/20 pt-8 pb-4" id="footer-global-temples">
          <h4 className="font-serif text-xs font-semibold text-stone-300 tracking-wider mb-4">
            {lang === 'zh' ? '了解更多：全球佛光山道場與相關連結' : 'Learn More: Global Fo Guang Shan Links'}
          </h4>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {globalFgsSites.map((site, index) => (
              <a
                key={index}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1 font-sans text-xs text-stone-300 hover:text-[#D4AF37] transition-colors"
              >
                <span>{site.name[lang]}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>

        {/* Privacy Policy and Bottom Bar */}
        <div className="border-t border-[#D4AF37]/20 mt-6 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-stone-300 font-sans" id="footer-bottom-meta">
          <p className="flex items-center">
            &copy; 2026 F.G.S. Mabuhay Temple Philippines. All Rights Reserved. &nbsp;
            <Heart className="w-3.5 h-3.5 text-red-400 fill-current inline mx-1 animate-pulse" /> &nbsp;
            {lang === 'zh' ? '人間佛教，平安吉祥' : 'Humanistic Buddhism.'}
          </p>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <button 
              onClick={() => setShowPrivacy(true)}
              className="flex items-center space-x-1 hover:text-white transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>{lang === 'zh' ? '隱私權政策' : 'Privacy Policy'}</span>
            </button>
          </div>
        </div>

      </div>

      {/* Elegant state-based Privacy Policy Modal instead of window.alert */}
      {showPrivacy && (
        <div className="fixed inset-0 z-50 bg-[#1A1A1A]/85 flex items-center justify-center p-4 animate-fadeIn" id="privacy-policy-modal">
          <div className="bg-white border border-[#D4AF37] p-6 md:p-8 max-w-lg w-full rounded-none shadow-2xl text-left">
            <h3 className="font-serif text-lg font-bold text-[#1A1A1A] border-b border-[#D4AF37]/30 pb-3 uppercase tracking-wider">
              {lang === 'zh' ? '隱私權保護政策' : 'Privacy Protection Policy'}
            </h3>
            <p className="font-sans text-xs text-[#1A1A1A] mt-4 leading-relaxed whitespace-pre-line">
              {lang === 'zh' 
                ? '菲律賓佛光山極為重視您的隱私，在此承諾任何線上諮詢或報名填寫的個人資料，僅供法會登記、活動聯絡與通訊諮詢，絕不移作商業或第三者之用途。所有填報數據均存儲於本地安全存檔，嚴格遵守私隱保密原則。' 
                : 'FGS Philippines takes your privacy extremely seriously. We guarantee that all personal information collected in registration and inquiry forms is strictly used for temple ceremonies, activity communications, and regular updates. We will never sell, lease, or share your data with any third party.'}
            </p>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowPrivacy(false)}
                className="px-6 py-2 bg-[#2F4F4F] text-white hover:bg-[#3d6565] font-sans text-xs uppercase tracking-widest font-bold transition-all rounded-none border border-[#D4AF37]"
              >
                {lang === 'zh' ? '已閱讀並同意' : 'I Understand & Agree'}
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
