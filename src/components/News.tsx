/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Calendar, Image as ImageIcon, Video, FolderArchive, ArrowLeft, ChevronLeft, ChevronRight, MessageSquareCode, Play, X } from 'lucide-react';
import { Language, NewsItem } from '../types';
import { NEWS_DATA } from '../data';

interface NewsProps {
  lang: Language;
  initialFilter: string; // 'all' | 'text' | 'video'
}

export default function News({ lang, initialFilter }: NewsProps) {
  const [newsType, setNewsType] = useState<string>(initialFilter || 'text');
  const [selectedYear, setSelectedYear] = useState<number | 'all'>('all');
  const [activeArticle, setActiveArticle] = useState<NewsItem | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  // Video embed url state
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);
  const [activeVideoTitle, setActiveVideoTitle] = useState<string>('');

  // Years list for archive
  const years = [2026, 2025];

  const handleArticleClick = (item: NewsItem) => {
    setActiveArticle(item);
    setPhotoIndex(0);
  };

  const handlePrevPhoto = (photos: string[]) => {
    setPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNextPhoto = (photos: string[]) => {
    setPhotoIndex((prev) => (prev + 1) % photos.length);
  };

  const handlePlayVideoNews = (id: string, title: string) => {
    setActiveVideoUrl(`https://www.youtube.com/embed/${id}?autoplay=1`);
    setActiveVideoTitle(title);
  };

  const filteredNews = NEWS_DATA.filter((item) => {
    // Filter by type
    if (newsType !== 'all' && item.category !== newsType) return false;
    // Filter by year
    if (selectedYear !== 'all' && item.year !== selectedYear) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16 bg-[#FAF9F6]" id="news-view">
      
      {/* Page Title & Banner */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="text-[#D4AF37] font-sans text-xs font-bold tracking-widest uppercase block mb-1">
          DHARMA NEWS
        </span>
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#1A1A1A] tracking-tight">
          {lang === 'zh' ? '新聞報導與活動紀實' : 'News & Media Reports'}
        </h2>
        <div className="w-12 h-0.5 bg-[#D4AF37] mx-auto mt-3" />
      </div>

      {/* Article Detail Subpage */}
      {activeArticle ? (
        <div className="bg-white rounded-none border border-[#D4AF37]/30 overflow-hidden shadow-md text-left max-w-3xl mx-auto animate-fadeIn" id="news-detail-container">
          
          {/* Back Nav Header */}
          <div className="p-4 border-b border-[#D4AF37]/20 flex items-center justify-between bg-[#FAF9F6]">
            <button
              onClick={() => setActiveArticle(null)}
              className="inline-flex items-center space-x-2 text-[#2F4F4F] hover:text-[#D4AF37] font-sans text-xs font-semibold uppercase tracking-wider"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lang === 'zh' ? '返回新聞列表' : 'Back to News'}</span>
            </button>
            <span className="text-[10px] px-2.5 py-1 bg-[#2F4F4F] text-white rounded-none font-sans font-bold uppercase tracking-widest border border-[#D4AF37]/30">
              {activeArticle.category === 'text' 
                ? (lang === 'zh' ? '文字報導' : 'Article') 
                : (lang === 'zh' ? '影音報導' : 'Video Report')}
            </span>
          </div>

          <div className="p-6 md:p-8 space-y-6">
            
            {/* News Title & Date */}
            <div className="space-y-2">
              <div className="flex items-center space-x-1.5 text-[#D4AF37] font-sans text-xs uppercase tracking-wider font-semibold">
                <Calendar className="w-3.5 h-3.5" />
                <span>{activeArticle.date}</span>
              </div>
              <h3 className="font-serif text-lg md:text-2xl font-bold text-[#1A1A1A] leading-snug">
                {activeArticle.title[lang]}
              </h3>
            </div>

            {/* Photos Carousel / Grid */}
            {activeArticle.photos && activeArticle.photos.length > 0 && (
              <div className="relative h-64 md:h-96 rounded-none overflow-hidden bg-stone-900 group shadow-sm border border-[#D4AF37]/20">
                <img
                  src={activeArticle.photos[photoIndex]}
                  alt={`News slide ${photoIndex + 1}`}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {activeArticle.photos.length > 1 && (
                  <>
                    <button
                      onClick={() => handlePrevPhoto(activeArticle.photos!)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-1.5 rounded-none border border-white/40 bg-[#1A1A1A]/50 text-white hover:bg-[#1A1A1A]/80 transition-all"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleNextPhoto(activeArticle.photos!)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-none border border-white/40 bg-[#1A1A1A]/50 text-white hover:bg-[#1A1A1A]/80 transition-all"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/65 text-white font-sans text-[10px] rounded-none border border-white/20 tracking-widest">
                      {photoIndex + 1} / {activeArticle.photos.length}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* News Main Body */}
            <div className="font-sans text-xs text-stone-600 leading-relaxed whitespace-pre-line space-y-4 text-left">
              <p>{activeArticle.content[lang]}</p>
            </div>

            {/* 法師開示摘要 (Master Talk Highlighted Box) */}
            {activeArticle.masterTalk && (
              <div className="bg-[#FAF9F6] rounded-none border-l-2 border-[#D4AF37] border-y border-r border-[#D4AF37]/30 p-5 md:p-6 space-y-3 relative overflow-hidden text-left">
                <div className="absolute -right-3 -bottom-3 text-[#D4AF37]/10 pointer-events-none">
                  <MessageSquareCode className="w-20 h-20" />
                </div>
                <h4 className="font-serif text-xs font-bold text-[#D4AF37] flex items-center space-x-1.5 uppercase tracking-wider">
                  <span>✨ {lang === 'zh' ? '法師開示摘要' : 'Dharma Insights Summary'}</span>
                </h4>
                <p className="font-serif text-xs italic text-stone-700 leading-relaxed relative z-10 whitespace-pre-line">
                  {activeArticle.masterTalk[lang]}
                </p>
              </div>
            )}

            {/* Back button bottom */}
            <div className="pt-4 border-t border-stone-100 flex justify-end">
              <button
                onClick={() => setActiveArticle(null)}
                className="px-5 py-2 border border-stone-300 rounded-none text-stone-600 hover:bg-stone-50 font-sans text-xs font-medium uppercase tracking-wider"
              >
                {lang === 'zh' ? '返回新聞列表' : 'Back to News List'}
              </button>
            </div>

          </div>
        </div>
      ) : (
        /* News List Page with Archive and Filters */
        <div className="space-y-8 animate-fadeIn">
          
          {/* Filters & Selector row */}
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 pb-4 border-b border-[#D4AF37]/20" id="news-filters-row">
            {/* Sub-menu Selector */}
            <div className="flex space-x-2" id="news-type-selector">
              <button
                onClick={() => { setNewsType('text'); setSelectedYear('all'); }}
                className={`px-4 py-2 rounded-none border font-sans text-xs font-bold uppercase tracking-widest transition-all ${
                  newsType === 'text' 
                    ? 'bg-[#2F4F4F] text-white border-[#D4AF37] shadow-sm' 
                    : 'bg-white text-[#2F4F4F] border-stone-300 hover:bg-[#FAF9F6]'
                }`}
              >
                <span className="flex items-center space-x-1.5">
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>{lang === 'zh' ? '文字報導' : 'Articles'}</span>
                </span>
              </button>
              <button
                onClick={() => { setNewsType('video'); setSelectedYear('all'); }}
                className={`px-4 py-2 rounded-none border font-sans text-xs font-bold uppercase tracking-widest transition-all ${
                  newsType === 'video' 
                    ? 'bg-[#2F4F4F] text-white border-[#D4AF37] shadow-sm' 
                    : 'bg-white text-[#2F4F4F] border-stone-300 hover:bg-[#FAF9F6]'
                }`}
              >
                <span className="flex items-center space-x-1.5">
                  <Video className="w-3.5 h-3.5" />
                  <span>{lang === 'zh' ? '影音報導' : 'Videos'}</span>
                </span>
              </button>
            </div>

            {/* Year Archive Selector (歷年新聞封存) */}
            <div className="flex items-center space-x-2 text-[#2F4F4F] text-xs font-sans" id="news-archive-selector">
              <FolderArchive className="w-4 h-4 text-[#D4AF37]" />
              <span className="font-semibold uppercase tracking-wider text-[10px]">{lang === 'zh' ? '歷年新聞封存：' : 'Yearly Archives:'}</span>
              <div className="flex space-x-1">
                <button
                  onClick={() => setSelectedYear('all')}
                  className={`px-2.5 py-1 rounded-none border text-xs font-semibold ${
                    selectedYear === 'all' 
                      ? 'bg-[#D4AF37] text-stone-900 border-[#D4AF37] font-bold' 
                      : 'bg-white text-stone-600 border-stone-300 hover:bg-stone-50'
                  }`}
                >
                  {lang === 'zh' ? '全部' : 'All'}
                </button>
                {years.map((yr) => (
                  <button
                    key={yr}
                    onClick={() => setSelectedYear(yr)}
                    className={`px-2.5 py-1 rounded-none border text-xs font-semibold ${
                      selectedYear === yr 
                        ? 'bg-[#D4AF37] text-stone-900 border-[#D4AF37] font-bold' 
                        : 'bg-white text-stone-600 border-stone-300 hover:bg-stone-50'
                    }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* News List Content Grid */}
          {newsType === 'video' ? (
            /* Video reports display */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="video-reports-grid">
              {filteredNews.map((vid) => (
                <div
                  key={vid.id}
                  className="bg-white rounded-none border border-stone-200 overflow-hidden shadow-sm flex flex-col group text-left hover:border-[#D4AF37] transition-all"
                >
                  {/* YouTube Iframe Mock or Real link */}
                  <div className="relative aspect-video bg-stone-950 flex items-center justify-center overflow-hidden">
                    <img
                      src={vid.image}
                      alt={vid.title[lang]}
                      className="absolute inset-0 w-full h-full object-cover opacity-65"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-[#2F4F4F]/30 group-hover:bg-[#2F4F4F]/10 transition-colors" />
                    <button
                      onClick={() => handlePlayVideoNews(vid.id, vid.title[lang])}
                      className="relative z-10 w-12 h-12 rounded-full bg-white text-[#2F4F4F] flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform hover:bg-[#D4AF37] hover:text-stone-900 border border-[#D4AF37]/35"
                    >
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </button>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="flex items-center space-x-1.5 text-[#D4AF37] font-sans text-xs uppercase tracking-wider font-semibold">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{vid.date}</span>
                      </div>
                      <h4 className="font-serif text-xs font-bold text-stone-900 group-hover:text-[#2F4F4F] transition-colors leading-relaxed line-clamp-2">
                        {vid.title[lang]}
                      </h4>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Text reports display */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="text-reports-grid">
              {filteredNews.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleArticleClick(item)}
                  className="bg-white rounded-none border border-stone-200 overflow-hidden shadow-sm hover:border-[#D4AF37] transition-all transform hover:-translate-y-0.5 cursor-pointer flex flex-col group text-left"
                >
                  <div className="h-44 bg-stone-100 overflow-hidden relative">
                    <img
                      src={item.image}
                      alt={item.title[lang]}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="flex items-center space-x-1.5 text-[#D4AF37] font-sans text-xs uppercase tracking-wider font-semibold">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{item.date}</span>
                      </div>
                      <h4 className="font-serif text-xs font-bold text-stone-900 group-hover:text-[#2F4F4F] transition-colors leading-relaxed line-clamp-2">
                        {item.title[lang]}
                      </h4>
                    </div>
                    <div className="pt-3 mt-3 border-t border-stone-100 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#2F4F4F] group-hover:text-[#D4AF37] transition-colors">
                      <span>{lang === 'zh' ? '點擊閱讀全文' : 'Read Full Article'}</span>
                      <span>→</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {filteredNews.length === 0 && (
            <div className="py-16 text-center text-stone-400 font-sans text-xs">
              {lang === 'zh' ? '沒有找到該年份的新聞報導。' : 'No news reports found for this archive year.'}
            </div>
          )}
        </div>
      )}

      {/* Elegant state-based YouTube Modal video player to prevent window.alert */}
      {activeVideoUrl && (
        <div className="fixed inset-0 z-50 bg-[#1A1A1A]/90 flex items-center justify-center p-4 animate-fadeIn" id="video-embed-modal-news">
          <div className="bg-white border border-[#D4AF37] max-w-3xl w-full rounded-none shadow-2xl overflow-hidden">
            <div className="flex justify-between items-center bg-[#2F4F4F] px-4 py-3 text-white border-b border-[#D4AF37]/30">
              <span className="font-serif text-xs font-bold tracking-tight line-clamp-1">{activeVideoTitle}</span>
              <button
                onClick={() => {
                  setActiveVideoUrl(null);
                  setActiveVideoTitle('');
                }}
                className="p-1 text-white/80 hover:text-white transition-colors"
                aria-label="Close video player"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={activeVideoUrl}
                title={activeVideoTitle}
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
