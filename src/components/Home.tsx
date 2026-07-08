/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Phone, Mail, ArrowRight, Compass, Heart, Award, GraduationCap } from 'lucide-react';
import { Language, Temple } from '../types';
import { TEMPLES_DATA } from '../data';

interface HomeProps {
  lang: Language;
  setCurrentTab: (tab: string) => void;
  setSubFilter: (filter: string) => void;
}

export default function Home({ lang, setCurrentTab, setSubFilter }: HomeProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedTemple, setSelectedTemple] = useState<Temple | null>(null);

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1542044896530-05d85be9b11a?auto=format&fit=crop&q=80&w=1600',
      title: {
        zh: '菲律賓佛光山：人間佛教的良善之光',
        en: 'FGS Philippines: The Bright Light of Humanistic Buddhism'
      },
      desc: {
        zh: '以慈悲、教育與藝術，深耕群島，溫暖每一個心靈。',
        en: 'Cultivating minds across the archipelago through compassion, education, and stage performing arts.'
      }
    },
    {
      image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=1600',
      title: {
        zh: '大雅台光明大學：用教育翻轉青年的生命',
        en: 'Guang Ming College: Empowering Lives through Education'
      },
      desc: {
        zh: '為菲律賓清寒子弟提供全額獎學金，插上藝術與夢想的翅膀。',
        en: 'Offering complete scholarships to gifted youths to pursue dance, sports science, and theater.'
      }
    },
    {
      image: 'https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&q=80&w=1600',
      title: {
        zh: '傳唱和平：悉達多太子英文音樂劇巡演',
        en: 'Siddhartha The Musical: Sowing Seeds of Peace'
      },
      desc: {
        zh: '菲律賓青年演員傳奇演繹釋迦牟尼佛的一生，震撼全球人心。',
        en: 'Over 100 global tours showing Buddha\'s compassion through beautiful local Filipino voices.'
      }
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handleTempleClick = (temple: Temple) => {
    setSelectedTemple(temple);
  };

  const handleDirectToContactMap = (templeId: string) => {
    setSelectedTemple(null);
    setCurrentTab('contact');
    setSubFilter(templeId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Four Sectors / Tenets (四大宗風)
  const tenets = [
    {
      title: { zh: '菲律賓佛光山萬年寺介紹', en: 'Mabuhay Temple Manila Introduction' },
      desc: { zh: '深入了解主道場之宏偉殿宇、宗風宗旨與人間佛教的發展理念。', en: 'Discover the grand architecture, mission statements, and administrative center of FGS in Manila.' },
      icon: <Compass className="w-8 h-8 text-[#D4AF37]" />,
      btnText: { zh: '前往「關於我們」', en: 'View About Us' },
      action: () => {
        setCurrentTab('about');
        setSubFilter('all');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      title: { zh: '最新動態與修持活動', en: 'Latest Updates & Services' },
      desc: { zh: '查看近期正在舉辦或籌備中的法會、修持、禪修與青年冬夏令營。', en: 'Explore current and upcoming repentance services, mindfulness zen camps, and youth retreats.' },
      icon: <Heart className="w-8 h-8 text-[#D4AF37]" />,
      btnText: { zh: '前往「近期活動」', en: 'Explore Activities' },
      action: () => {
        setCurrentTab('activities');
        setSubFilter('all');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      title: { zh: '佛光山學校', en: 'FGS Academic Schools' },
      desc: { zh: '大雅台光明大學、附屬中小學以及三好校園計畫，教育深耕的結晶。', en: 'Discover GMC Tagaytay, Cebu Performing Arts, affiliate schools, and DepEd character campaigns.' },
      icon: <GraduationCap className="w-8 h-8 text-[#D4AF37]" />,
      btnText: { zh: '前往「文化教育」', en: 'Explore Education' },
      action: () => {
        setCurrentTab('culture-education');
        setSubFilter('education');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      title: { zh: '佛光山佛乘創 (藝術文化)', en: 'FGS Art & Culture Projects' },
      desc: { zh: '《悉達多太子》音樂劇與《光明之星》計畫，用藝術與大眾廣結善緣。', en: 'Review "Siddhartha The Musical" and "Star of Light" youth artistic scholarship missions.' },
      icon: <Award className="w-8 h-8 text-[#D4AF37]" />,
      btnText: { zh: '前往「文化教育」', en: 'Explore Culture' },
      action: () => {
        setCurrentTab('culture-education');
        setSubFilter('culture');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  ];

  return (
    <div className="space-y-16 pb-16 bg-[#FAF9F6]" id="home-view">
      
      {/* 1. Hero Slideshow Area */}
      <section className="relative h-[480px] md:h-[580px] w-full overflow-hidden border-b border-[#D4AF37]/30" id="hero-carousel-section">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <div className="absolute inset-0 bg-[#2F4F4F]/40 z-10" />
            <img
              src={slide.image}
              alt={slide.title[lang]}
              className="w-full h-full object-cover transform scale-105 transition-transform duration-[6000ms] ease-out"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-x-0 bottom-16 md:bottom-24 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-left animate-fadeIn">
              <span className="inline-block px-3 py-1 bg-[#D4AF37] text-[#1A1A1A] text-[10px] md:text-xs font-semibold font-sans tracking-widest uppercase rounded-none mb-3">
                {lang === 'zh' ? '菲律賓佛光山焦點' : 'FGS Philippines Focus'}
              </span>
              <h2 className="font-serif text-2xl md:text-4xl font-bold tracking-tight max-w-3xl leading-tight text-[#FAF9F6]">
                {slide.title[lang]}
              </h2>
              <p className="font-sans text-xs md:text-sm text-stone-200 mt-2 max-w-xl font-light">
                {slide.desc[lang]}
              </p>
            </div>
          </div>
        ))}

        {/* Carousel Arrows */}
        <button
          onClick={handlePrevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-none border border-white/40 bg-[#1A1A1A]/35 text-white hover:bg-[#1A1A1A]/70 hover:border-white transition-all"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-none border border-white/40 bg-[#1A1A1A]/35 text-white hover:bg-[#1A1A1A]/70 hover:border-white transition-all"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2.5 h-2.5 transition-all duration-300 ${
                index === currentSlide ? 'bg-[#D4AF37] w-6' : 'bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 2. Global Temples Section (五個道場簡介) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="temples-grid-section">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[#D4AF37] font-sans text-xs font-bold tracking-widest uppercase block mb-2">
            {lang === 'zh' ? '菲律賓佛光山全球道場簡介' : 'Fo Guang Shan Branch Temples in the Philippines'}
          </span>
          <h2 className="font-serif text-3xl font-bold text-[#1A1A1A] tracking-tight">
            {lang === 'zh' ? '法水長流：五出道場與文教中心' : 'Five Sacred Shrines across the Archipelago'}
          </h2>
          <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto mt-4" />
          <p className="font-sans text-xs text-[#2F4F4F]/80 mt-4 leading-relaxed">
            {lang === 'zh' 
              ? '從首都馬尼拉到南島宿務、描戈律、怡朗與大雅台，佛光山道場為廣大信眾提供慈悲的庇護、心靈的智慧與改變命運的教育機會。' 
              : 'From Manila to Cebu, Bacolod, Iloilo, and Tagaytay, our branch compounds offer serene safe havens, deep spiritual insight, and transformative scholarships.'}
          </p>
        </div>

        {/* Temples Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEMPLES_DATA.map((temple) => (
            <div
              key={temple.id}
              onClick={() => handleTempleClick(temple)}
              className="bg-white rounded-none border border-stone-200 overflow-hidden hover:border-[#D4AF37] transition-all duration-300 transform hover:-translate-y-1 cursor-pointer flex flex-col group shadow-sm"
            >
              {/* Image block */}
              <div className="relative h-48 overflow-hidden bg-stone-100">
                <img
                  src={temple.image}
                  alt={temple.name[lang]}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-[#2F4F4F]/95 text-[#D4AF37] text-[10px] font-sans font-semibold py-1 px-2.5 rounded-none shadow-sm flex items-center space-x-1 border border-[#D4AF37]/30">
                  <MapPin className="w-3 h-3" />
                  <span className="tracking-wider uppercase">{temple.location[lang]}</span>
                </div>
              </div>

              {/* Text block */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-md font-bold text-[#1A1A1A] tracking-tight group-hover:text-[#2F4F4F] transition-colors leading-snug">
                    {temple.name[lang]}
                  </h3>
                  <p className="font-sans text-xs text-stone-500 mt-2.5 line-clamp-3 leading-relaxed">
                    {temple.intro[lang]}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-[#2F4F4F] group-hover:text-[#D4AF37] transition-colors">
                  <span className="uppercase tracking-wider text-[10px]">{lang === 'zh' ? '詳細介紹與通訊' : 'Learn Details'}</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Four Core Goals / Tenets (四大宗風/四大清單) */}
      <section className="bg-white py-16 border-y border-[#D4AF37]/30" id="four-tenets-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[#D4AF37] font-sans text-xs font-bold tracking-widest uppercase block mb-1">
              {lang === 'zh' ? '四大弘法宗風' : 'Four Tenets of propagation'}
            </span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#1A1A1A]">
              {lang === 'zh' ? '深耕菲國：推廣人間佛教' : 'Propagating Goodwill & Culture'}
            </h2>
            <div className="w-12 h-0.5 bg-[#D4AF37] mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tenets.map((tenet, idx) => (
              <div
                key={idx}
                className="bg-[#FAF9F6] rounded-none border border-stone-200 p-6 hover:border-[#D4AF37] transition-all duration-300 flex space-x-4 items-start"
              >
                <div className="flex-shrink-0 p-3 bg-white border border-[#D4AF37]/20 rounded-none">
                  {tenet.icon}
                </div>
                <div className="flex-1 space-y-2 text-left">
                  <h3 className="font-serif text-sm font-bold text-[#1A1A1A]">
                    {tenet.title[lang]}
                  </h3>
                  <p className="font-sans text-xs text-stone-500 leading-relaxed">
                    {tenet.desc[lang]}
                  </p>
                  <button
                    onClick={tenet.action}
                    className="inline-flex items-center space-x-1.5 font-sans text-[10px] tracking-wider uppercase font-semibold text-[#2F4F4F] hover:text-[#D4AF37] pt-1 transition-all"
                  >
                    <span>{tenet.btnText[lang]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Simple Quote / Zen Area */}
      <section className="max-w-4xl mx-auto px-4 text-center" id="home-wisdom-callout">
        <div className="relative p-8 md:p-12 bg-white border border-[#D4AF37]/30 rounded-none shadow-sm overflow-hidden">
          {/* Decorative Lotus silhouette */}
          <div className="absolute right-0 bottom-0 text-[#D4AF37]/5 pointer-events-none transform translate-y-6 translate-x-6">
            <Compass className="w-64 h-64" />
          </div>
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex justify-center text-[#D4AF37]">
              <Compass className="w-10 h-10" />
            </div>
            <p className="font-serif text-lg md:text-xl text-stone-800 leading-relaxed italic">
              {lang === 'zh' 
                ? '「做好事，說好話，存好心。三好運動，是世間最美的語言與力量，能將善緣與和諧帶入群島的每一寸土地。」' 
                : '"Do Good Deeds, Speak Good Words, Think Good Thoughts. The Three Acts of Goodness campaign is the most beautiful language that can weave affinity and harmony across every corner of the archipelago."'}
            </p>
            <div className="font-sans text-xs text-[#D4AF37] font-semibold tracking-wider uppercase">
              {lang === 'zh' ? '— 佛光山開山 星雲大師' : '— Venerable Master Hsing Yun, Founder'}
            </div>
          </div>
        </div>
      </section>

      {/* Temple Detail Modal */}
      {selectedTemple && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 flex items-center justify-center p-4 animate-fadeIn" id="temple-detail-modal">
          <div className="bg-white rounded-none max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#D4AF37]">
            {/* Header Block */}
            <div className="relative h-64 md:h-80 bg-stone-100">
              <img
                src={selectedTemple.image}
                alt={selectedTemple.name[lang]}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent" />
              <button
                onClick={() => setSelectedTemple(null)}
                className="absolute top-4 right-4 z-30 p-2 rounded-none bg-black/45 text-white hover:bg-black/60 transition-colors font-sans font-bold text-xs"
              >
                ✕
              </button>
              <div className="absolute bottom-6 left-6 text-white text-left">
                <span className="px-2 py-0.5 bg-[#D4AF37] text-[#1A1A1A] text-[10px] font-sans font-bold uppercase rounded-none tracking-wider">
                  {selectedTemple.location[lang]}
                </span>
                <h3 className="font-serif text-xl md:text-2xl font-bold mt-2 text-white">
                  {selectedTemple.name[lang]}
                </h3>
              </div>
            </div>

            {/* Content Details Block */}
            <div className="p-6 md:p-8 space-y-6 text-left">
              <div className="space-y-2">
                <h4 className="font-serif text-sm font-bold text-stone-900 border-b border-[#D4AF37]/20 pb-2">
                  {lang === 'zh' ? '道場簡介' : 'Compound Overview'}
                </h4>
                <p className="font-sans text-xs text-stone-600 leading-relaxed whitespace-pre-line">
                  {selectedTemple.description[lang]}
                </p>
              </div>

              {/* Location and Contacts Info Card */}
              <div className="bg-[#FAF9F6] rounded-none p-4 md:p-6 border border-[#D4AF37]/30 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                <div className="space-y-2">
                  <div className="flex items-start space-x-2">
                    <MapPin className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold text-stone-800 block">{lang === 'zh' ? '地址' : 'Address'}</span>
                      <span className="text-stone-600">{selectedTemple.address[lang]}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-[#2F4F4F] flex-shrink-0" />
                    <div>
                      <span className="font-semibold text-stone-800 block">{lang === 'zh' ? '電話' : 'Phone'}</span>
                      <span className="text-stone-600">{selectedTemple.phone}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-[#2F4F4F] flex-shrink-0" />
                    <div>
                      <span className="font-semibold text-stone-800 block">Email</span>
                      <span className="text-stone-600">{selectedTemple.email}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Buttons */}
              <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-3 pt-4 border-t border-stone-100">
                <button
                  onClick={() => setSelectedTemple(null)}
                  className="px-5 py-2.5 border border-stone-300 text-stone-600 hover:bg-stone-50 rounded-none text-xs font-sans font-medium transition-colors"
                >
                  {lang === 'zh' ? '關閉視窗' : 'Close Window'}
                </button>
                <button
                  onClick={() => handleDirectToContactMap(selectedTemple.id)}
                  className="px-5 py-2.5 bg-[#2F4F4F] text-white hover:bg-[#3d6565] border border-[#D4AF37] rounded-none text-xs font-sans font-semibold shadow-sm flex items-center justify-center space-x-1.5 transition-all"
                >
                  <MapPin className="w-4 h-4" />
                  <span className="uppercase tracking-widest text-[10px]">{lang === 'zh' ? '查看 Google 地圖' : 'View Google Map'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
