/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Calendar, Tag, Info, ArrowLeft, Send, CheckCircle } from 'lucide-react';
import { Language, Activity } from '../types';
import { ACTIVITIES_DATA } from '../data';

interface ActivitiesProps {
  lang: Language;
  initialFilter: string; // 'all' | 'education' | 'dharma'
}

export default function Activities({ lang, initialFilter }: ActivitiesProps) {
  const [filter, setFilter] = useState<string>(initialFilter || 'all');
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);

  // Registration state
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPhone, setRegisterPhone] = useState('');
  const [registerRemarks, setRegisterRemarks] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sync state if initialFilter changes
  useState(() => {
    if (initialFilter && initialFilter !== 'all') {
      setFilter(initialFilter);
    }
  });

  const filteredActivities = ACTIVITIES_DATA.filter((act) => {
    if (filter === 'all') return true;
    return act.category === filter;
  });

  const handleRegisterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!registerName || !registerEmail) return;

    // Simulate submission to LocalStorage for persistence/interactivity
    const submissions = JSON.parse(localStorage.getItem('act_registrations') || '[]');
    const newReg = {
      id: Date.now().toString(),
      activityTitle: selectedActivity?.title[lang],
      name: registerName,
      email: registerEmail,
      phone: registerPhone,
      remarks: registerRemarks,
      timestamp: new Date().toLocaleString()
    };
    submissions.push(newReg);
    localStorage.setItem('act_registrations', JSON.stringify(submissions));

    setIsSubmitted(true);
    setTimeout(() => {
      // Clear fields
      setRegisterName('');
      setRegisterEmail('');
      setRegisterPhone('');
      setRegisterRemarks('');
    }, 500);
  };

  const closeDetails = () => {
    setSelectedActivity(null);
    setIsSubmitted(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16 bg-[#FAF9F6]" id="activities-view">
      
      {/* Page Title & Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="text-[#D4AF37] font-sans text-xs font-bold tracking-widest uppercase block mb-1">
          PRACTICE & DHARMA
        </span>
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#1A1A1A] tracking-tight">
          {lang === 'zh' ? '修持與文教活動' : 'Practice & Activities'}
        </h2>
        <div className="w-12 h-0.5 bg-[#D4AF37] mx-auto mt-3" />
      </div>

      {/* Detail / Registration View (Inner Subpage) */}
      {selectedActivity ? (
        <div className="bg-white rounded-none border border-[#D4AF37]/30 overflow-hidden shadow-md text-left max-w-4xl mx-auto animate-fadeIn" id="activity-detail-view">
          
          {/* Back button and banner */}
          <div className="p-4 border-b border-[#D4AF37]/20 flex items-center justify-between bg-[#FAF9F6]">
            <button
              onClick={closeDetails}
              className="inline-flex items-center space-x-2 text-[#2F4F4F] hover:text-[#D4AF37] font-sans text-xs font-semibold uppercase tracking-wider"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lang === 'zh' ? '返回活動列表' : 'Back to List'}</span>
            </button>
            <span className="text-[10px] px-2.5 py-1 bg-[#2F4F4F] text-white rounded-none font-sans font-bold uppercase tracking-widest border border-[#D4AF37]/30">
              {selectedActivity.category === 'education' 
                ? (lang === 'zh' ? '文教活動' : 'Cultural & Educational') 
                : (lang === 'zh' ? '法會修持' : 'Dharma & Cultivation')}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 md:p-8">
            {/* Left side: content and photos */}
            <div className="space-y-6">
              <div className="h-56 md:h-72 bg-stone-100 rounded-none overflow-hidden border border-[#D4AF37]/20">
                <img
                  src={selectedActivity.image}
                  alt={selectedActivity.title[lang]}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-lg md:text-xl font-bold text-[#1A1A1A]">
                  {selectedActivity.title[lang]}
                </h3>
                <div className="flex items-center space-x-2 font-sans text-xs text-[#D4AF37] font-semibold uppercase tracking-wider">
                  <Calendar className="w-4 h-4" />
                  <span>{selectedActivity.date}</span>
                </div>
                <p className="font-sans text-xs text-stone-600 leading-relaxed whitespace-pre-line pt-2">
                  {selectedActivity.description[lang]}
                </p>
              </div>
            </div>

            {/* Right side: interactive register form */}
            <div className="bg-[#FAF9F6] rounded-none border border-[#D4AF37]/30 p-6 flex flex-col justify-between">
              <div>
                <h4 className="font-serif text-sm font-bold text-[#2F4F4F] border-b border-[#D4AF37]/20 pb-2 mb-4 uppercase tracking-wider">
                  {lang === 'zh' ? '活動線上預約 / 報名諮詢' : 'Online Registration & Inquiry'}
                </h4>

                {isSubmitted ? (
                  <div className="py-8 text-center space-y-4 animate-scaleUp">
                    <CheckCircle className="w-16 h-16 text-emerald-600 mx-auto" />
                    <h5 className="font-serif text-md font-semibold text-stone-900">
                      {lang === 'zh' ? '報名提交成功！' : 'Registration Submitted!'}
                    </h5>
                    <p className="font-sans text-xs text-stone-500 leading-relaxed max-w-xs mx-auto">
                      {lang === 'zh' 
                        ? '阿彌陀佛，我們已收到您的預約資訊。道場服務法師/義工將於三個工作天內，以 Email 或電話與您取得聯繫。' 
                        : 'Amituofo! We have received your request. Our temple volunteers or monastics will reach out to you via email or phone within 3 working days.'}
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-5 py-2 mt-4 border border-[#D4AF37] text-[#2F4F4F] hover:bg-stone-100 bg-white font-sans text-xs font-bold uppercase tracking-wider rounded-none"
                    >
                      {lang === 'zh' ? '填寫另一份報名' : 'Submit Another'}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleRegisterSubmit} className="space-y-4 font-sans text-xs text-left">
                    <div>
                      <label className="block text-[#1A1A1A] font-semibold mb-1" htmlFor="reg-name">
                        {lang === 'zh' ? '您的姓名 *' : 'Full Name *'}
                      </label>
                      <input
                        type="text"
                        id="reg-name"
                        value={registerName}
                        onChange={(e) => setRegisterName(e.target.value)}
                        placeholder={lang === 'zh' ? '例如：陳小明 / Juan Cruz' : 'e.g. Juan Cruz / Sophia'}
                        required
                        className="w-full px-3 py-2 border border-stone-300 rounded-none bg-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="block text-[#1A1A1A] font-semibold mb-1" htmlFor="reg-email">
                        {lang === 'zh' ? '電子郵件信箱 *' : 'Email Address *'}
                      </label>
                      <input
                        type="email"
                        id="reg-email"
                        value={registerEmail}
                        onChange={(e) => setRegisterEmail(e.target.value)}
                        placeholder="e.g. example@domain.com"
                        required
                        className="w-full px-3 py-2 border border-stone-300 rounded-none bg-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="block text-[#1A1A1A] font-semibold mb-1" htmlFor="reg-phone">
                        {lang === 'zh' ? '聯絡電話 / 手機' : 'Phone / Mobile'}
                      </label>
                      <input
                        type="tel"
                        id="reg-phone"
                        value={registerPhone}
                        onChange={(e) => setRegisterPhone(e.target.value)}
                        placeholder="e.g. +63 912 345 6789"
                        className="w-full px-3 py-2 border border-stone-300 rounded-none bg-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="block text-[#1A1A1A] font-semibold mb-1" htmlFor="reg-remarks">
                        {lang === 'zh' ? '備註或提問（如：同行人數）' : 'Special Remarks or Questions'}
                      </label>
                      <textarea
                        id="reg-remarks"
                        rows={3}
                        value={registerRemarks}
                        onChange={(e) => setRegisterRemarks(e.target.value)}
                        placeholder={lang === 'zh' ? '請寫下您希望向法師諮詢的事情...' : 'Any details, e.g., number of attendees...'}
                        className="w-full px-3 py-2 border border-stone-300 rounded-none bg-white focus:outline-none focus:border-[#D4AF37] resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#2F4F4F] text-white hover:bg-[#3d6565] border border-[#D4AF37] rounded-none font-semibold flex items-center justify-center space-x-1.5 shadow-sm transition-all uppercase tracking-widest text-[10px]"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{lang === 'zh' ? '提交報名預約' : 'Submit My Reservation'}</span>
                    </button>
                  </form>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-stone-200 text-[9px] text-stone-400 text-center leading-relaxed uppercase tracking-wider">
                {lang === 'zh' 
                  ? '本諮詢報名受隱私政策保護，資訊僅限佛光山道場通訊聯絡使用。' 
                  : 'Your details are secure and processed only for temple registration services.'}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Normal main list view with dropdown filter */
        <div className="space-y-8 animate-fadeIn" id="activity-list-container">
          
          {/* Categories Dropdown Filter Bar */}
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-4 mb-8" id="activities-filter-bar">
            <span className="font-sans text-xs font-semibold text-stone-600">
              {lang === 'zh' ? '篩選活動類別：' : 'Filter Activity Category:'}
            </span>
            <div className="relative">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="appearance-none font-sans text-xs font-semibold text-[#2F4F4F] bg-white border border-[#D4AF37]/30 rounded-none py-2 pl-4 pr-10 focus:outline-none focus:border-[#D4AF37] cursor-pointer"
                id="activity-category-select"
              >
                <option value="all">{lang === 'zh' ? '顯示全部修持活動' : 'All Activities'}</option>
                <option value="education">{lang === 'zh' ? '文教活動 (學校、營隊)' : 'Cultural & Educational'}</option>
                <option value="dharma">{lang === 'zh' ? '法會修持 (共修、梁皇)' : 'Dharma & Cultivation'}</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-[#D4AF37]">
                ▼
              </div>
            </div>
          </div>

          {/* Activities Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredActivities.map((act) => (
              <div
                key={act.id}
                onClick={() => setSelectedActivity(act)}
                className="bg-white rounded-none border border-stone-200 overflow-hidden shadow-sm hover:border-[#D4AF37] transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer flex flex-col group text-left"
              >
                <div className="h-48 overflow-hidden bg-stone-100 relative">
                  <img
                    src={act.image}
                    alt={act.title[lang]}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-3 left-3 bg-[#2F4F4F] text-white text-[9px] py-1 px-2.5 rounded-none font-sans uppercase font-bold tracking-widest border border-[#D4AF37]/30">
                    {act.category === 'education' 
                      ? (lang === 'zh' ? '文教活動' : 'Cultural & Educational') 
                      : (lang === 'zh' ? '法會修持' : 'Dharma & Cultivation')}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-1.5 text-[#D4AF37] font-sans text-xs uppercase tracking-wider font-semibold">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{act.date}</span>
                    </div>
                    <h3 className="font-serif text-md font-bold text-[#1A1A1A] group-hover:text-[#2F4F4F] transition-colors leading-snug">
                      {act.title[lang]}
                    </h3>
                    <p className="font-sans text-xs text-stone-500 leading-relaxed line-clamp-2">
                      {act.summary[lang]}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-stone-100 flex items-center space-x-1 text-xs font-semibold text-[#2F4F4F] group-hover:text-[#D4AF37] transition-colors uppercase tracking-wider text-[10px]">
                    <Info className="w-4 h-4" />
                    <span>{lang === 'zh' ? '查看詳細介紹與線上登記' : 'View Details & Registration'}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredActivities.length === 0 && (
            <div className="py-16 text-center text-stone-400 font-sans text-xs">
              {lang === 'zh' ? '暫時沒有此類別的近期活動。' : 'No upcoming activities in this category.'}
            </div>
          )}
        </div>
      )}

    </div>
  );
}
