/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Play, Compass, Award, Heart, GraduationCap, ArrowRight, X } from 'lucide-react';
import { Language } from '../types';

interface AboutUsProps {
  lang: Language;
}

export default function AboutUs({ lang }: AboutUsProps) {
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);
  const [activeVideoTitle, setActiveVideoTitle] = useState<string>('');

  // Four Core Missions (四大宗旨)
  const missions = [
    {
      title: { zh: '以文化弘揚佛法', en: 'Propagate Dharma through Culture' },
      desc: {
        zh: '利用藝術、書畫、音樂劇與學術研討會，拉近佛教與各信仰社群之間的距離，傳播和平。',
        en: 'Using theater, arts, and seminars to foster harmony and bridge connections across diverse religious backgrounds.'
      },
      icon: <Award className="w-8 h-8 text-[#D4AF37]" />
    },
    {
      title: { zh: '以教育培養人才', en: 'Foster Talents through Education' },
      desc: {
        zh: '創辦光明大學及附屬學校，為當地優秀貧困青年提供翻轉人生的世界級免學費高等教育。',
        en: 'Establishing Guang Ming College and schools to provide free world-class education for impoverished youths.'
      },
      icon: <GraduationCap className="w-8 h-8 text-[#D4AF37]" />
    },
    {
      title: { zh: '以慈善福利社會', en: 'Benefit Society through Charity' },
      desc: {
        zh: '常年開辦冬令發放、風災救濟、社區醫療義診與貧民施粥，用慈悲溫暖每一處角落。',
        en: 'Regularly distributing winter relief, typhoon aid, and food to spread warmth to underprivileged sectors.'
      },
      icon: <Heart className="w-8 h-8 text-[#D4AF37]" />
    },
    {
      title: { zh: '以共修淨化人心', en: 'Purify Hearts through Practice' },
      desc: {
        zh: '推廣日常禪修、佛學讀書會與各大消災報恩法會，幫助現代人在塵囂中尋找清淨自性。',
        en: 'Promoting meditation, study groups, and Dharma services to help modern minds rediscover inner calm.'
      },
      icon: <Compass className="w-8 h-8 text-[#D4AF37]" />
    }
  ];

  // Environment Halls (環境介紹)
  const halls = [
    {
      name: { zh: '大雄寶殿', en: 'The Main Shrine Hall' },
      image: 'https://images.unsplash.com/photo-1542044896530-05d85be9b11a?auto=format&fit=crop&q=80&w=800',
      desc: {
        zh: '供奉著莊嚴的釋迦牟尼佛、藥師佛與阿彌陀佛。殿內寬敞明亮，是舉行各項大型法會、功德迴向及信眾修持之主陣地。',
        en: 'The heart of spiritual cultivation. Accommodating grand Dharma ceremonies, it features golden Buddhas under immaculate warm lights.'
      }
    },
    {
      name: { zh: '滴水坊', en: 'Water Drop Teahouse' },
      image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=800',
      desc: {
        zh: '「滴水之恩，湧泉以報」。滴水坊提供美味健康的精緻蔬食與精美茶點，是市民及各國遊客沉澱心靈、自在交流的和諧空間。',
        en: '"A drop of water should be repaid with a bursting spring." It serves nutritious vegetarian cuisines to weary city travelers.'
      }
    },
    {
      name: { zh: '佛光緣美術館馬尼拉館', en: 'Fo Guang Yuan Art Gallery (Manila)' },
      image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&q=80&w=800',
      desc: {
        zh: '定期展出世界級佛教藝術、名家書畫及本土創作者的多元作品。藉由美學展現，向廣大市民推廣佛教的人文精神。',
        en: 'Curating world-class Buddhist arts, calligraphy, and local paintings to introduce humanist ethics through sublime artistic display.'
      }
    }
  ];

  // YouTube Videos (道場影片區) - using standard embed IDs
  const videos = [
    {
      id: 'S405NHe7yOQ',
      title: { zh: '【認識佛光】菲律賓佛光山萬年寺 弘法專題短片', en: 'FGS Mabuhay Temple Manila Documentary' },
      duration: '05:40',
      thumbnail: 'https://images.unsplash.com/photo-1542044896530-05d85be9b11a?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 'dQw4w9WgXcQ',
      title: { zh: '【教育奇蹟】大雅台光明大學 翻轉青年命運之路', en: 'Transforming Lives: GMC Tagaytay Student Stories' },
      duration: '08:12',
      thumbnail: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 'sIe8p_tN7Zk',
      title: { zh: '【人間佛教】《悉達多太子》音樂劇 國際巡演精選', en: 'Siddhartha Musical International Tour Highlights' },
      duration: '12:30',
      thumbnail: 'https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&q=80&w=600'
    }
  ];

  const handlePlayVideo = (id: string, title: string) => {
    setActiveVideoUrl(`https://www.youtube.com/embed/${id}?autoplay=1`);
    setActiveVideoTitle(title);
  };

  return (
    <div className="space-y-16 py-8 pb-16 bg-[#FAF9F6]" id="about-us-view">
      
      {/* Page Title & Visual Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="about-hero">
        <div className="relative rounded-none h-[280px] md:h-[350px] overflow-hidden bg-[#2F4F4F] text-white border border-[#D4AF37]/30">
          <div className="absolute inset-0 bg-[#2F4F4F]/40 z-10" />
          <img
            src="https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=1600"
            alt="About Us Banner"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center p-6">
            <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-widest block mb-2 font-sans">
              ABOUT US
            </span>
            <h2 className="font-serif text-2xl md:text-4xl font-bold tracking-tight text-[#FAF9F6]">
              {lang === 'zh' ? '菲律賓佛光山 宗旨與理念' : 'FGS Philippines Tenets & Vision'}
            </h2>
            <div className="w-16 h-0.5 bg-[#D4AF37] mt-4" />
          </div>
        </div>
      </section>

      {/* 1. Mission statement (四大宗旨) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="about-missions">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h3 className="font-serif text-2xl font-bold text-[#1A1A1A] tracking-tight">
            {lang === 'zh' ? '佛光山四大宗旨' : 'Our Four Primary Objectives'}
          </h3>
          <div className="w-12 h-0.5 bg-[#D4AF37] mx-auto mt-3 mb-4" />
          <p className="font-sans text-xs text-stone-500 leading-relaxed">
            {lang === 'zh' 
              ? '依循星雲大師指導，我們以四大核心理念融入菲律賓天主教社會，推展全人教育與慈善淨化。' 
              : 'Endorsed by Master Hsing Yun, our work integrates respect, service, and secular education to nourish humanity.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {missions.map((mission, idx) => (
            <div
              key={idx}
              className="bg-white rounded-none border border-stone-200 p-6 hover:border-[#D4AF37] transition-all flex space-x-4 items-start shadow-sm"
            >
              <div className="p-3 bg-[#FAF9F6] border border-[#D4AF37]/20 rounded-none flex-shrink-0 text-[#2F4F4F]">
                {mission.icon}
              </div>
              <div className="space-y-1.5 text-left">
                <h4 className="font-serif text-sm font-bold text-[#1A1A1A]">
                  {mission.title[lang]}
                </h4>
                <p className="font-sans text-xs text-stone-500 leading-relaxed">
                  {mission.desc[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Environment introduction (環境介紹) */}
      <section className="bg-white py-16 border-y border-[#D4AF37]/30" id="about-environment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[#D4AF37] font-sans text-xs font-bold tracking-widest uppercase block mb-1">
              CAMPUS & HALLS
            </span>
            <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">
              {lang === 'zh' ? '萬年寺院環境介紹' : 'Explore Mabuhay Temple Environments'}
            </h3>
            <div className="w-12 h-0.5 bg-[#D4AF37] mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
            {halls.map((hall, idx) => (
              <div
                key={idx}
                className="bg-[#FAF9F6] rounded-none border border-stone-200 shadow-sm overflow-hidden flex flex-col hover:border-[#D4AF37] transition-all"
              >
                <div className="h-48 overflow-hidden bg-stone-100">
                  <img
                    src={hall.image}
                    alt={hall.name[lang]}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h4 className="font-serif text-md font-bold text-[#2F4F4F]">
                      {hall.name[lang]}
                    </h4>
                    <p className="font-sans text-xs text-stone-500 leading-relaxed">
                      {hall.desc[lang]}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Temple Video zone (道場影片區) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="about-videos">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[#D4AF37] font-sans text-xs font-bold tracking-widest uppercase block mb-1">
            MEDIA CENTER
          </span>
          <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">
            {lang === 'zh' ? '道場影片與影音精選' : 'Temple Video Zone & Media Spotlights'}
          </h3>
          <div className="w-12 h-0.5 bg-[#D4AF37] mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {videos.map((vid, idx) => (
            <div
              key={idx}
              className="bg-white rounded-none border border-stone-200 overflow-hidden shadow-sm flex flex-col hover:border-[#D4AF37] transition-all group text-left"
            >
              {/* Video Player Thumbnail Frame */}
              <div className="relative aspect-video bg-stone-950 flex items-center justify-center overflow-hidden">
                <img
                  src={vid.thumbnail}
                  alt="Video thumbnail"
                  className="absolute inset-0 w-full h-full object-cover opacity-60"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-[#2F4F4F]/35 group-hover:bg-[#2F4F4F]/10 transition-colors" />
                <button
                  onClick={() => handlePlayVideo(vid.id, vid.title[lang])}
                  className="relative z-10 w-12 h-12 rounded-full bg-white text-[#2F4F4F] flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform hover:bg-[#D4AF37] hover:text-stone-900 border border-[#D4AF37]/35"
                  title="Play Video"
                >
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </button>
                <span className="absolute bottom-2 right-2 z-10 px-1.5 py-0.5 bg-black/70 text-white rounded-none font-sans text-[10px] tracking-wider">
                  {vid.duration}
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <h4 className="font-serif text-xs font-semibold text-stone-900 group-hover:text-[#2F4F4F] transition-colors leading-relaxed line-clamp-2">
                  {vid.title[lang]}
                </h4>
                <button
                  onClick={() => handlePlayVideo(vid.id, vid.title[lang])}
                  className="pt-3 mt-3 border-t border-stone-100 flex items-center justify-between text-[11px] font-semibold text-[#2F4F4F] hover:text-[#D4AF37] transition-colors w-full text-left"
                >
                  <span className="uppercase tracking-widest text-[10px]">{lang === 'zh' ? '點擊播放影片' : 'Watch Documentary'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Elegant state-based YouTube Modal video player to prevent window.alert */}
      {activeVideoUrl && (
        <div className="fixed inset-0 z-50 bg-[#1A1A1A]/90 flex items-center justify-center p-4 animate-fadeIn" id="video-embed-modal">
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
