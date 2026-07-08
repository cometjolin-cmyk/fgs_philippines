/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { MapPin, Phone, Mail, Clock, Globe, Facebook, Send, CheckCircle, ListFilter, MessageSquare, ShieldCheck } from 'lucide-react';
import { Language, ContactMessage } from '../types';
import { TEMPLES_DATA } from '../data';

interface ContactUsProps {
  lang: Language;
  selectedTempleId: string; // Dynamic initial select from homepage
}

export default function ContactUs({ lang, selectedTempleId }: ContactUsProps) {
  // Active temple for combined directories and map embed
  const [activeTempleId, setActiveTempleId] = useState<string>('manila-mabuhay');

  // Sync from homepage selection
  useEffect(() => {
    if (selectedTempleId && selectedTempleId !== 'all') {
      setActiveTempleId(selectedTempleId);
    }
  }, [selectedTempleId]);

  // Form states
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [localInbox, setLocalInbox] = useState<ContactMessage[]>([]);

  // Load existing sent messages for high fidelity feedback dashboard
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('contact_messages') || '[]');
    setLocalInbox(saved);
  }, []);

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !email || !message) return;

    const newMsg: ContactMessage = {
      id: Date.now().toString(),
      firstName,
      lastName,
      email,
      message,
      timestamp: new Date().toLocaleString()
    };

    const updated = [newMsg, ...localInbox];
    setLocalInbox(updated);
    localStorage.setItem('contact_messages', JSON.stringify(updated));

    setIsSent(true);
    setTimeout(() => {
      setFirstName('');
      setLastName('');
      setEmail('');
      setMessage('');
    }, 400);
  };

  const activeTemple = TEMPLES_DATA.find((t) => t.id === activeTempleId) || TEMPLES_DATA[0];

  return (
    <div className="space-y-16 py-8 pb-16 bg-[#FAF9F6]" id="contact-us-view">
      
      {/* 1. CONTACT US Top Imagery Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="contact-hero">
        <div className="relative rounded-none h-[260px] md:h-[320px] overflow-hidden bg-stone-900 text-white border border-[#D4AF37]/30">
          <div className="absolute inset-0 bg-[#2F4F4F]/40 z-10" />
          <img
            src="https://images.unsplash.com/photo-1590076275577-289b7ebe3db9?auto=format&fit=crop&q=80&w=1600"
            alt="Contact Us Imagery"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center p-6 animate-fadeIn">
            <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-widest block mb-2 font-sans">
              REACH OUT TO FGS
            </span>
            <h2 className="font-serif text-2xl md:text-4xl font-bold tracking-tight text-[#FAF9F6]">
              {lang === 'zh' ? '聯繫我們 (Contact Us)' : 'Connect With FGS Philippines'}
            </h2>
            <div className="w-16 h-0.5 bg-[#D4AF37] mt-4" />
          </div>
        </div>
      </section>

      {/* 2. Main Contact Info card & Online Form Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-5 gap-10" id="contact-core-grid">
        
        {/* Left Side: Main Contact Channel (3 cols) */}
        <div className="lg:col-span-3 space-y-6 text-left" id="contact-channels-info">
          
          <div className="space-y-2">
            <h3 className="font-serif text-xl md:text-2xl font-bold text-[#1A1A1A]">
              {lang === 'zh' ? '菲律賓佛光山總道場聯絡資訊' : 'FGS Mabuhay Temple Headquarters'}
            </h3>
            <p className="font-sans text-xs text-stone-500">
              {lang === 'zh' 
                ? '歡迎蒞臨佛光山萬年寺，或透過以下管道與我們取得聯繫、報名法會或諮詢問題。' 
                : 'You are warmly welcome to visit Mabuhay Temple Manila. Use any channels below to reach our office.'}
            </p>
          </div>

          {/* Headquarters Fast Contact card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="hq-contact-cards">
            
            {/* Quick Card 1: Directory */}
            <div className="bg-white rounded-none border border-[#D4AF37]/30 p-5 space-y-3 font-sans text-xs shadow-sm">
              <span className="font-serif font-bold text-[#2F4F4F] text-xs block border-b border-stone-100 pb-2 uppercase tracking-wider">
                {lang === 'zh' ? '📍 主道場快速聯絡' : '📍 Manila HQ Fast Cards'}
              </span>
              <div className="space-y-3 pt-1">
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-semibold text-[#1A1A1A] block">{lang === 'zh' ? '總道場地址' : 'Address'}</span>
                    <span className="text-stone-600 leading-snug">656 Pablo Ocampo Sr. St., Malate, Manila</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2 border-t border-stone-100 pt-2">
                  <Mail className="w-4 h-4 text-[#2F4F4F] flex-shrink-0" />
                  <div>
                    <span className="font-semibold text-[#1A1A1A] block">Email</span>
                    <span className="text-stone-600 font-mono">info@fgs.ph</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Card 2: Hours */}
            <div className="bg-white rounded-none border border-stone-200 p-5 space-y-3 font-sans text-xs shadow-sm">
              <span className="font-serif font-bold text-stone-800 text-xs block border-b border-stone-100 pb-2 uppercase tracking-wider">
                {lang === 'zh' ? '🕒 服務時間 & 熱線' : '🕒 Service & Office Hotlines'}
              </span>
              <div className="space-y-3 pt-1">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-[#2F4F4F] flex-shrink-0" />
                  <div>
                    <span className="font-semibold text-[#1A1A1A] block">{lang === 'zh' ? '聯絡電話' : 'Phone Line'}</span>
                    <span className="text-stone-600 font-mono">+63-2-8525-3680</span>
                  </div>
                </div>
                <div className="flex items-start space-x-2 border-t border-stone-100 pt-2">
                  <Clock className="w-4 h-4 text-[#2F4F4F] mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-semibold text-[#1A1A1A] block">{lang === 'zh' ? '開放時間' : 'Opening Hours'}</span>
                    <span className="text-stone-600">
                      {lang === 'zh' ? '週二至週日 (09:00 ~ 17:00)' : 'Tuesday to Sunday (9 AM - 5 PM)'}
                    </span>
                    <span className="text-[10px] text-[#D4AF37] block mt-0.5 font-bold uppercase tracking-wider">
                      {lang === 'zh' ? '（週一例行休館維護）' : '(Mondays closed for maintenance)'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Social connection icons */}
          <div className="flex items-center space-x-4 pt-2 font-sans text-xs text-stone-500" id="contact-social-row">
            <span className="font-semibold uppercase tracking-wider text-[10px]">{lang === 'zh' ? '關注總道場：' : 'Follow Manila Temple:'}</span>
            <a
              href="https://www.facebook.com/fgsmabuhaytemple"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 px-3 py-1 bg-white border border-blue-200 text-blue-600 hover:bg-blue-50 transition-colors rounded-none"
            >
              <Facebook className="w-3.5 h-3.5 fill-current" />
              <span className="font-bold text-[10px] uppercase tracking-wider">Facebook</span>
            </a>
            <a
              href="https://www.fgs.org.tw"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 px-3 py-1 bg-white border border-stone-200 text-stone-600 hover:bg-[#FAF9F6] transition-colors rounded-none"
            >
              <Globe className="w-3.5 h-3.5" />
              <span className="font-bold text-[10px] uppercase tracking-wider">Website</span>
            </a>
          </div>

        </div>

        {/* Right Side: Online Inquiry Message Form (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-none border border-stone-200 p-5 md:p-6 shadow-sm flex flex-col justify-between hover:border-[#D4AF37] transition-all" id="online-inquiry-box">
          <div>
            <h4 className="font-serif text-sm font-bold text-[#2F4F4F] border-b border-[#D4AF37]/20 pb-2 mb-4 text-left flex items-center space-x-1.5 uppercase tracking-wider">
              <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
              <span>{lang === 'zh' ? '線上諮詢留言表單' : 'Online Message Inquiry'}</span>
            </h4>

            {isSent ? (
              <div className="py-8 text-center space-y-4 animate-scaleUp">
                <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                <h5 className="font-serif text-xs font-semibold text-stone-900">
                  {lang === 'zh' ? '留言提交成功！' : 'Message Sent!'}
                </h5>
                <p className="font-sans text-[11px] text-stone-500 leading-relaxed">
                  {lang === 'zh' 
                    ? '阿彌陀佛！我們已收到您的線上諮詢，服務法師或志工將於三個工作天內以 Email 回覆您。' 
                    : 'Amituofo! We have successfully registered your inquiry. Our secretaries will reply via email soon.'}
                </p>
                <button
                  onClick={() => setIsSent(false)}
                  className="px-4 py-1.5 border border-[#D4AF37] text-[#2F4F4F] hover:bg-stone-50 bg-white font-sans text-xs font-bold uppercase tracking-wider rounded-none"
                >
                  {lang === 'zh' ? '填寫新留言' : 'Write New Message'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4 font-sans text-xs text-left">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#1A1A1A] font-semibold mb-1" htmlFor="first-name">
                      {lang === 'zh' ? '姓名 / First Name *' : 'First Name *'}
                    </label>
                    <input
                      type="text"
                      id="first-name"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="e.g. Maria"
                      className="w-full px-3 py-1.5 border border-stone-300 rounded-none bg-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#1A1A1A] font-semibold mb-1" htmlFor="last-name">
                      {lang === 'zh' ? '姓氏 / Last Name *' : 'Last Name *'}
                    </label>
                    <input
                      type="text"
                      id="last-name"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="e.g. Clara"
                      className="w-full px-3 py-1.5 border border-stone-300 rounded-none bg-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#1A1A1A] font-semibold mb-1" htmlFor="cont-email">
                    {lang === 'zh' ? '電子郵件 / Your Email *' : 'Your Email *'}
                  </label>
                  <input
                    type="email"
                    id="cont-email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="maria@clara.ph"
                    className="w-full px-3 py-1.5 border border-stone-300 rounded-none bg-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-[#1A1A1A] font-semibold mb-1" htmlFor="cont-msg">
                    {lang === 'zh' ? '諮詢或留言內容 *' : 'Message Details *'}
                  </label>
                  <textarea
                    id="cont-msg"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={lang === 'zh' ? '請在此寫下您想要詢問或回饋的事情...' : 'Write your questions, prayer requests or details here...'}
                    className="w-full px-3 py-1.5 border border-stone-300 rounded-none bg-white focus:outline-none focus:border-[#D4AF37] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#2F4F4F] text-white hover:bg-[#3d6565] border border-[#D4AF37] rounded-none font-semibold flex items-center justify-center space-x-1.5 shadow-sm transition-all uppercase tracking-widest text-[10px]"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{lang === 'zh' ? '送出諮詢留言' : 'Submit My Message'}</span>
                </button>
              </form>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-center space-x-1.5 text-[9px] text-stone-400 uppercase tracking-widest">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>{lang === 'zh' ? '留言受隱私權政策保護' : 'Secured under Privacy Guidelines'}</span>
          </div>
        </div>

      </section>

      {/* 3. Combined Directory & Interactive Google Map (聯合道場通訊錄) */}
      <section className="bg-white py-16 border-y border-[#D4AF37]/30" id="combined-address-book">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[#D4AF37] font-sans text-xs font-bold tracking-widest uppercase block mb-1">
              JOINT DIRECTORY & MAPS
            </span>
            <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">
              {lang === 'zh' ? '菲律賓佛光山聯合道場通訊錄' : 'Joint branch Address Book'}
            </h3>
            <p className="font-sans text-xs text-stone-500 mt-2 leading-relaxed">
              {lang === 'zh' 
                ? '點擊下方任何一個道場，右側地圖與通訊資訊將自動定位同步，方便您快速查詢交通地址與熱線。' 
                : 'Click any temple to instantly view its verified address, contact phone line, and custom Google Map embed.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8" id="combined-directory-grid">
            
            {/* Left Col: Temple Directory Selector List (2 cols) */}
            <div className="lg:col-span-2 space-y-3 text-left" id="temple-directory-list">
              <h4 className="font-serif text-[11px] font-bold text-stone-500 mb-4 uppercase tracking-widest flex items-center space-x-1">
                <ListFilter className="w-4 h-4 text-[#D4AF37]" />
                <span>{lang === 'zh' ? '選擇道場查看資訊' : 'Select Branch Temple'}</span>
              </h4>
              
              <div className="space-y-2 max-h-[420px] overflow-y-auto pr-2">
                {TEMPLES_DATA.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveTempleId(t.id)}
                    className={`w-full text-left p-4 rounded-none border transition-all flex justify-between items-center ${
                      activeTempleId === t.id
                        ? 'bg-[#FAF9F6] border-[#D4AF37] shadow-sm'
                        : 'bg-white border-stone-200 hover:border-[#D4AF37]/40'
                    }`}
                  >
                    <div className="space-y-1 text-left">
                      <span className="font-serif text-xs font-bold text-[#1A1A1A] block leading-tight">
                        {t.name[lang]}
                      </span>
                      <span className="font-sans text-[10px] text-stone-500 block leading-tight pt-0.5">
                        📍 {t.address[lang].substring(0, 30)}...
                      </span>
                    </div>
                    <span className={`text-[9px] uppercase font-sans font-bold tracking-wider px-2 py-0.5 rounded-none border ml-2 ${
                      activeTempleId === t.id 
                        ? 'bg-[#2F4F4F] text-white border-[#D4AF37]/35' 
                        : 'bg-stone-50 text-stone-400 border-stone-200'
                    }`}>
                      {t.location[lang]}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Col: Interactive Map and Details Card (3 cols) */}
            <div className="lg:col-span-3 bg-white rounded-none border border-stone-200 shadow-sm p-4 md:p-6 space-y-6 text-left flex flex-col justify-between hover:border-[#D4AF37] transition-all" id="temple-interactive-map-panel">
              
              <div className="space-y-3">
                <span className="text-[9px] text-[#D4AF37] font-sans font-bold uppercase tracking-widest block">
                  {lang === 'zh' ? '🔍 定位與聯絡詳情' : '🔍 Current Selected details'}
                </span>
                <h4 className="font-serif text-md font-bold text-stone-900 border-b border-stone-100 pb-2">
                  {activeTemple.name[lang]}
                </h4>

                {/* Sub Contact List */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs text-stone-600 bg-[#FAF9F6] rounded-none p-4 border border-[#D4AF37]/20">
                  <div className="flex items-start space-x-2">
                    <MapPin className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-[#2F4F4F] block uppercase tracking-wider text-[10px]">{lang === 'zh' ? '地址' : 'Address'}</span>
                      <span className="leading-relaxed text-[11px] pt-0.5 block">{activeTemple.address[lang]}</span>
                    </div>
                  </div>
                  <div className="space-y-3 border-l border-stone-200/80 pl-3">
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-[#2F4F4F] flex-shrink-0" />
                      <div>
                        <span className="font-bold text-[#2F4F4F] block uppercase tracking-wider text-[10px]">{lang === 'zh' ? '電話' : 'Phone'}</span>
                        <span className="font-mono text-[11px]">{activeTemple.phone}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 border-t border-stone-200/60 pt-2">
                      <Mail className="w-4 h-4 text-[#2F4F4F] flex-shrink-0" />
                      <div>
                        <span className="font-bold text-[#2F4F4F] block uppercase tracking-wider text-[10px]">Email</span>
                        <span className="font-mono text-[11px]">{activeTemple.email}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Real Google Map Embed Iframe */}
              <div className="relative aspect-video rounded-none overflow-hidden border border-stone-200 bg-stone-100 shadow-inner h-[240px] md:h-[280px]">
                <iframe
                  title={`Google Map - ${activeTemple.name[lang]}`}
                  src={activeTemple.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full"
                />
              </div>

            </div>

          </div>

         </div>
      </section>

      {/* Optional Feedback Inbox/Console for testing submissions */}
      {localInbox.length > 0 && (
        <section className="max-w-4xl mx-auto px-4" id="sent-feedback-console">
          <div className="bg-white rounded-none border border-stone-200 p-5 text-left space-y-4">
            <h4 className="font-serif text-[10px] font-bold text-stone-400 uppercase tracking-widest border-b border-stone-100 pb-2">
              📬 {lang === 'zh' ? '您填寫的線上諮詢記錄 (僅存於本地瀏覽器)' : 'Your offline inquiry submissions (Saved locally)'}
            </h4>
            <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
              {localInbox.map((msg) => (
                <div key={msg.id} className="bg-[#FAF9F6] rounded-none p-3 border border-stone-100 font-sans text-[11px] text-stone-600 flex justify-between items-start">
                  <div className="text-left">
                    <span className="font-bold text-stone-800 block">
                      {msg.lastName} {msg.firstName} &nbsp; 
                      <span className="text-[10px] text-stone-400 font-normal">({msg.email})</span>
                    </span>
                    <span className="text-stone-500 block mt-1 leading-snug">「{msg.message}」</span>
                  </div>
                  <span className="text-[9px] text-stone-400 font-mono flex-shrink-0">{msg.timestamp}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
