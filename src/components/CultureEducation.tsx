/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { ArrowLeft, BookOpen, Music, Calendar, Mail, Send, CheckCircle, GraduationCap, Award, Compass } from 'lucide-react';
import { Language, CultureProject, EducationInstitute } from '../types';
import { CULTURE_PROJECTS, EDUCATION_INSTITUTES } from '../data';

interface CultureEducationProps {
  lang: Language;
  initialFilter: string; // 'all' | 'culture' | 'education'
}

export default function CultureEducation({ lang, initialFilter }: CultureEducationProps) {
  const [activeMode, setActiveMode] = useState<'main' | 'culture' | 'education'>(
    initialFilter === 'culture' ? 'culture' : initialFilter === 'education' ? 'education' : 'main'
  );
  
  const [selectedCulture, setSelectedCulture] = useState<CultureProject | null>(null);
  const [selectedEducation, setSelectedEducation] = useState<EducationInstitute | null>(null);

  // Inquiry/Enrollment form state
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryMsg, setInquiryMsg] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  const handleInquirySubmit = (e: FormEvent, targetEmail: string) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail || !inquiryMsg) return;

    // Simulate sending email inquiry
    const inquiries = JSON.parse(localStorage.getItem('edu_inquiries') || '[]');
    inquiries.push({
      id: Date.now().toString(),
      institution: selectedEducation?.name[lang],
      targetEmail,
      name: inquiryName,
      email: inquiryEmail,
      message: inquiryMsg,
      timestamp: new Date().toLocaleString()
    });
    localStorage.setItem('edu_inquiries', JSON.stringify(inquiries));

    setInquirySent(true);
    setTimeout(() => {
      setInquiryName('');
      setInquiryEmail('');
      setInquiryMsg('');
    }, 500);
  };

  const handleBackToMode = () => {
    setSelectedCulture(null);
    setSelectedEducation(null);
    setInquirySent(false);
  };

  const handleBackToMain = () => {
    setActiveMode('main');
    setSelectedCulture(null);
    setSelectedEducation(null);
    setInquirySent(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16 bg-[#FAF9F6]" id="culture-edu-view">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="text-[#D4AF37] font-sans text-xs font-bold tracking-widest uppercase block mb-1">
          CULTURE & EDUCATION
        </span>
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#1A1A1A] tracking-tight">
          {lang === 'zh' ? '文化與教育推廣' : 'Culture & Education'}
        </h2>
        <div className="w-12 h-0.5 bg-[#D4AF37] mx-auto mt-3" />
      </div>

      {/* 1. MAIN SPLIT PORTAL VIEW */}
      {activeMode === 'main' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto animate-fadeIn" id="culture-edu-portal">
          
          {/* Culture Segment Card */}
          <div className="bg-white rounded-none border border-stone-200 overflow-hidden shadow-sm hover:border-[#D4AF37] transition-all duration-300 flex flex-col group">
            <div className="h-64 overflow-hidden relative bg-stone-100">
              <img
                src="https://images.unsplash.com/photo-1514306191717-452ec28c7814?auto=format&fit=crop&q=80&w=800"
                alt="Culture Banner"
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#2F4F4F]/20 group-hover:bg-[#2F4F4F]/10 transition-colors" />
              <div className="absolute top-4 left-4 bg-[#D4AF37] text-[#1A1A1A] rounded-none p-1.5 shadow border border-[#D4AF37]/30">
                <Music className="w-5 h-5" />
              </div>
            </div>
            <div className="p-6 md:p-8 flex-1 flex flex-col justify-between text-left">
              <div className="space-y-2">
                <h3 className="font-serif text-lg font-bold text-stone-900">
                  {lang === 'zh' ? '文化推廣 (Culture Projects)' : 'Culture Publications & Musicals'}
                </h3>
                <p className="font-sans text-xs text-stone-500 leading-relaxed">
                  {lang === 'zh' 
                    ? '以藝術、音樂、舞蹈與舞台劇與社會共融。包含享譽盛名的《悉達多太子》英文音樂劇巡迴演出與《光明之星》計畫。' 
                    : 'Bringing peace and enlightenment through arts and performance. Featuring "Siddhartha The Musical" and the "Star of Light" projects.'}
                </p>
              </div>
              <button
                onClick={() => setActiveMode('culture')}
                className="mt-6 w-full py-2.5 bg-[#2F4F4F] hover:bg-[#3d6565] text-white font-semibold font-sans text-xs rounded-none transition-colors shadow-sm border border-[#D4AF37] uppercase tracking-widest text-[10px]"
              >
                {lang === 'zh' ? '進入文化類別' : 'Explore Culture Projects'}
              </button>
            </div>
          </div>

          {/* Education Segment Card */}
          <div className="bg-white rounded-none border border-stone-200 overflow-hidden shadow-sm hover:border-[#D4AF37] transition-all duration-300 flex flex-col group">
            <div className="h-64 overflow-hidden relative bg-stone-100">
              <img
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800"
                alt="Education Banner"
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#2F4F4F]/20 group-hover:bg-[#2F4F4F]/10 transition-colors" />
              <div className="absolute top-4 left-4 bg-[#2F4F4F] text-white rounded-none p-1.5 shadow border border-[#D4AF37]/30">
                <BookOpen className="w-5 h-5" />
              </div>
            </div>
            <div className="p-6 md:p-8 flex-1 flex flex-col justify-between text-left">
              <div className="space-y-2">
                <h3 className="font-serif text-lg font-bold text-stone-900">
                  {lang === 'zh' ? '教育機構 (Education Institutes)' : 'Educational Institutions'}
                </h3>
                <p className="font-sans text-xs text-stone-500 leading-relaxed">
                  {lang === 'zh' 
                    ? '佛光山菲律賓五大教育體系，包含光明大學（主校區與宿霧分校）、附屬中小學、三好校園計畫及人間學院。' 
                    : 'Discover our 5 primary academic schools, including Guang Ming College (GMC), affiliate schools, and adult Buddhist institutes.'}
                </p>
              </div>
              <button
                onClick={() => setActiveMode('education')}
                className="mt-6 w-full py-2.5 bg-[#2F4F4F] hover:bg-[#3d6565] text-white font-semibold font-sans text-xs rounded-none transition-colors shadow-sm border border-[#D4AF37] uppercase tracking-widest text-[10px]"
              >
                {lang === 'zh' ? '進入教育類別' : 'Explore Education Institutes'}
              </button>
            </div>
          </div>

        </div>
      )}

      {/* 2. CULTURE DETAILED VIEW */}
      {activeMode === 'culture' && !selectedCulture && (
        <div className="space-y-8 animate-fadeIn">
          {/* Back button */}
          <div className="flex justify-between items-center max-w-4xl mx-auto">
            <button
              onClick={handleBackToMain}
              className="inline-flex items-center space-x-2 text-[#2F4F4F] hover:text-[#D4AF37] font-sans text-xs font-semibold uppercase tracking-wider"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lang === 'zh' ? '返回類別選單' : 'Back to Portal'}</span>
            </button>
            <span className="text-[#D4AF37] font-sans text-xs font-bold tracking-widest uppercase">
              {lang === 'zh' ? '文化藝術專案' : 'Artistic Projects'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {CULTURE_PROJECTS.map((proj) => (
              <div
                key={proj.id}
                onClick={() => setSelectedCulture(proj)}
                className="bg-white rounded-none border border-stone-200 overflow-hidden shadow-sm hover:border-[#D4AF37] transition-all cursor-pointer flex flex-col group text-left"
              >
                <div className="h-48 overflow-hidden bg-stone-100 relative">
                  <img
                    src={proj.image}
                    alt={proj.title[lang]}
                    className="w-full h-full object-cover transition-transform group-hover:scale-103"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-3 left-3 bg-[#D4AF37] text-[#1A1A1A] text-[9px] py-1 px-2.5 rounded-none font-sans uppercase font-bold tracking-widest border border-white/20">
                    {lang === 'zh' ? '文化推廣' : 'Cultural Propagation'}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-serif text-md font-bold text-stone-900 group-hover:text-[#2F4F4F] transition-colors leading-snug">
                      {proj.title[lang]}
                    </h3>
                    <p className="font-sans text-xs text-stone-500 line-clamp-2 leading-relaxed">
                      {proj.subtitle[lang]}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#2F4F4F] group-hover:text-[#D4AF37] transition-colors">
                    <span>{lang === 'zh' ? '查看詳細內容' : 'Learn Project Detail'}</span>
                    <span>→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2.1 CULTURE SINGLE DETAIL VIEW */}
      {activeMode === 'culture' && selectedCulture && (
        <div className="bg-white rounded-none border border-[#D4AF37]/30 overflow-hidden shadow-md text-left max-w-3xl mx-auto animate-fadeIn" id="culture-single-detail">
          <div className="p-4 border-b border-[#D4AF37]/20 flex items-center justify-between bg-[#FAF9F6]">
            <button
              onClick={handleBackToMode}
              className="inline-flex items-center space-x-2 text-[#2F4F4F] hover:text-[#D4AF37] font-sans text-xs font-semibold uppercase tracking-wider"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lang === 'zh' ? '返回文化列表' : 'Back to List'}</span>
            </button>
            <span className="text-[10px] px-2.5 py-1 bg-[#2F4F4F] text-white rounded-none font-sans font-bold uppercase tracking-widest border border-[#D4AF37]/30">
              {lang === 'zh' ? '文化藝術' : 'Arts & Culture'}
            </span>
          </div>

          <div className="p-6 md:p-8 space-y-6">
            <div className="h-64 md:h-80 bg-stone-100 rounded-none overflow-hidden border border-[#D4AF37]/20">
              <img
                src={selectedCulture.image}
                alt={selectedCulture.title[lang]}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-lg md:text-2xl font-bold text-stone-900 leading-snug">
                {selectedCulture.title[lang]}
              </h3>
              <p className="font-sans text-xs text-stone-600 leading-relaxed whitespace-pre-line pt-2 border-t border-stone-100">
                {selectedCulture.description[lang]}
              </p>
            </div>

            {/* Detailed sections array */}
            {selectedCulture.details && selectedCulture.details.length > 0 && (
              <div className="space-y-4 pt-4 border-t border-stone-100">
                <h4 className="font-serif text-xs font-bold text-[#2F4F4F] uppercase tracking-wider">
                  {lang === 'zh' ? '專案詳情與宗旨' : 'Project Highlights'}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedCulture.details.map((detail, idx) => (
                    <div key={idx} className="bg-[#FAF9F6] p-4 border border-[#D4AF37]/20 rounded-none">
                      <p className="font-sans text-xs text-stone-600 leading-relaxed">
                        {detail[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. EDUCATION DETAILED LIST */}
      {activeMode === 'education' && !selectedEducation && (
        <div className="space-y-8 animate-fadeIn">
          {/* Back button */}
          <div className="flex justify-between items-center max-w-4xl mx-auto">
            <button
              onClick={handleBackToMain}
              className="inline-flex items-center space-x-2 text-[#2F4F4F] hover:text-[#D4AF37] font-sans text-xs font-semibold uppercase tracking-wider"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lang === 'zh' ? '返回類別選單' : 'Back to Portal'}</span>
            </button>
            <span className="text-[#D4AF37] font-sans text-xs font-bold tracking-widest uppercase">
              {lang === 'zh' ? '學術與文教機構' : 'Academic Shrines'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {EDUCATION_INSTITUTES.map((inst) => (
              <div
                key={inst.id}
                onClick={() => setSelectedEducation(inst)}
                className="bg-white rounded-none border border-stone-200 overflow-hidden shadow-sm hover:border-[#D4AF37] transition-all cursor-pointer flex flex-col group text-left"
              >
                <div className="h-48 overflow-hidden bg-stone-100 relative">
                  <img
                    src={inst.image}
                    alt={inst.name[lang]}
                    className="w-full h-full object-cover transition-transform group-hover:scale-103"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-3 left-3 bg-[#2F4F4F] text-white text-[9px] py-1 px-2.5 rounded-none font-sans uppercase font-bold tracking-widest border border-[#D4AF37]/30">
                    {lang === 'zh' ? '教育機構' : 'Academic compound'}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-serif text-md font-bold text-stone-900 group-hover:text-[#2F4F4F] transition-colors leading-snug">
                      {inst.name[lang]}
                    </h3>
                    <p className="font-sans text-xs text-stone-500 line-clamp-2 leading-relaxed">
                      {inst.intro[lang]}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#2F4F4F] group-hover:text-[#D4AF37] transition-colors">
                    <span>{lang === 'zh' ? '查看詳細與入學諮詢' : 'Learn Campus & Inquiry'}</span>
                    <span>→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3.1 EDUCATION SINGLE DETAIL VIEW WITH INQUIRY */}
      {activeMode === 'education' && selectedEducation && (
        <div className="bg-white rounded-none border border-[#D4AF37]/30 overflow-hidden shadow-md text-left max-w-4xl mx-auto animate-fadeIn" id="education-single-detail">
          <div className="p-4 border-b border-[#D4AF37]/20 flex items-center justify-between bg-[#FAF9F6]">
            <button
              onClick={handleBackToMode}
              className="inline-flex items-center space-x-2 text-[#2F4F4F] hover:text-[#D4AF37] font-sans text-xs font-semibold uppercase tracking-wider"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lang === 'zh' ? '返回教育機構列表' : 'Back to Schools'}</span>
            </button>
            <span className="text-[10px] px-2.5 py-1 bg-[#2F4F4F] text-white rounded-none font-sans font-bold uppercase tracking-widest border border-[#D4AF37]/30">
              {lang === 'zh' ? '教育推廣' : 'Education'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 md:p-8">
            {/* Left side: details */}
            <div className="space-y-6">
              <div className="h-56 md:h-72 bg-stone-100 rounded-none overflow-hidden border border-[#D4AF37]/20">
                <img
                  src={selectedEducation.image}
                  alt={selectedEducation.name[lang]}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-lg md:text-xl font-bold text-stone-900">
                  {selectedEducation.name[lang]}
                </h3>
                <div className="flex flex-wrap gap-2 text-[10px] font-sans font-bold uppercase tracking-widest">
                  <span className="px-2 py-0.5 bg-[#FAF9F6] border border-[#D4AF37]/30 text-[#D4AF37]">
                    {lang === 'zh' ? '全額獎學金' : 'Complete Scholarship'}
                  </span>
                  <span className="px-2 py-0.5 bg-[#FAF9F6] border border-[#2F4F4F]/30 text-[#2F4F4F]">
                    {lang === 'zh' ? '三好校園' : 'Three Acts of Goodness'}
                  </span>
                </div>
                <p className="font-sans text-xs text-stone-600 leading-relaxed whitespace-pre-line pt-2">
                  {selectedEducation.campusInfo[lang]}
                </p>
              </div>

              {/* Courses array details */}
              {selectedEducation.courses && selectedEducation.courses.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-stone-100">
                  <h4 className="font-serif text-xs font-bold text-[#2F4F4F] uppercase tracking-wider">
                    {lang === 'zh' ? '特色學門與課程' : 'Offered Degrees & Courses'}
                  </h4>
                  <ul className="list-disc list-inside space-y-1 font-sans text-xs text-stone-500 leading-relaxed pl-1">
                    {selectedEducation.courses.map((course, idx) => (
                      <li key={idx}>
                        {course[lang]}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Right side: inquiry form */}
            <div className="bg-[#FAF9F6] rounded-none border border-[#D4AF37]/30 p-6 flex flex-col justify-between">
              <div>
                <h4 className="font-serif text-sm font-bold text-[#2F4F4F] border-b border-[#D4AF37]/20 pb-2 mb-4 uppercase tracking-wider">
                  {lang === 'zh' ? '招生諮詢 / 入學報名預約' : 'Inquiry & Enrollment Registration'}
                </h4>

                {inquirySent ? (
                  <div className="py-8 text-center space-y-4 animate-scaleUp">
                    <CheckCircle className="w-16 h-16 text-emerald-600 mx-auto" />
                    <h5 className="font-serif text-md font-semibold text-stone-900">
                      {lang === 'zh' ? '諮詢表單提交成功！' : 'Inquiry Submitted Successfully!'}
                    </h5>
                    <p className="font-sans text-xs text-stone-500 leading-relaxed max-w-xs mx-auto">
                      {lang === 'zh' 
                        ? '阿彌陀佛，我們已收到您的入學或教育諮詢！負責學務辦公室或法師將於三個工作天內與您 Email 聯繫，為您解答相關細節。' 
                        : 'Thank you! We have received your inquiry. Our Admissions Office or temple monastics will reply to your email address within 3 working days.'}
                    </p>
                    <button
                      onClick={() => setInquirySent(false)}
                      className="px-5 py-2 mt-4 border border-[#D4AF37] text-[#2F4F4F] hover:bg-stone-100 bg-white font-sans text-xs font-bold uppercase tracking-wider rounded-none"
                    >
                      {lang === 'zh' ? '發送另一份諮詢' : 'Send Another Inquiry'}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={(e) => handleInquirySubmit(e, selectedEducation.email)} className="space-y-4 font-sans text-xs text-left">
                    <div>
                      <label className="block text-[#1A1A1A] font-semibold mb-1">
                        {lang === 'zh' ? '您的中/英文姓名 *' : 'Your Full Name *'}
                      </label>
                      <input
                        type="text"
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        placeholder="e.g. Maria Clara / 陳大文"
                        required
                        className="w-full px-3 py-2 border border-stone-300 rounded-none bg-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="block text-[#1A1A1A] font-semibold mb-1">
                        {lang === 'zh' ? '電子郵件信箱 *' : 'Email Address *'}
                      </label>
                      <input
                        type="email"
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        placeholder="e.g. example@domain.com"
                        required
                        className="w-full px-3 py-2 border border-stone-300 rounded-none bg-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="block text-[#1A1A1A] font-semibold mb-1">
                        {lang === 'zh' ? '諮詢或入學提問內容 *' : 'Inquiry Message / Request Details *'}
                      </label>
                      <textarea
                        rows={4}
                        value={inquiryMsg}
                        onChange={(e) => setInquiryMsg(e.target.value)}
                        placeholder={lang === 'zh' ? '請寫下您想了解的招生簡章、獎學金資格、或報考事宜...' : 'Ask about GMC admissions, course requirements, or scholarships...'}
                        required
                        className="w-full px-3 py-2 border border-stone-300 rounded-none bg-white focus:outline-none focus:border-[#D4AF37] resize-none"
                      />
                    </div>

                    <div className="text-[10px] text-stone-500 flex items-center space-x-1.5 py-1 font-mono">
                      <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>{lang === 'zh' ? `招生信箱：${selectedEducation.email}` : `Admissions: ${selectedEducation.email}`}</span>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#2F4F4F] text-white hover:bg-[#3d6565] border border-[#D4AF37] rounded-none font-semibold flex items-center justify-center space-x-1.5 shadow-sm transition-all uppercase tracking-widest text-[10px]"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{lang === 'zh' ? '發送諮詢與報名資訊' : 'Send Inquiry Message'}</span>
                    </button>
                  </form>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-stone-200 text-[9px] text-stone-400 text-center leading-relaxed uppercase tracking-wider">
                {lang === 'zh' 
                  ? '佛光山教育體系全權保障您的私隱，資訊僅限報考及通訊答覆聯絡使用。' 
                  : 'Your academic inquiries are confidential and processed in compliance with privacy acts.'}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
