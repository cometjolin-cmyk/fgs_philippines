/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Award, Compass, Heart, Calendar, Users, Download, Send, CheckCircle, ArrowRight } from 'lucide-react';
import { Language } from '../types';

interface JoinUsProps {
  lang: Language;
  initialFilter: string; // 'all' | 'youth' | 'blia'
}

export default function JoinUs({ lang, initialFilter }: JoinUsProps) {
  const [activeTab, setActiveTab] = useState<'youth' | 'blia'>(
    initialFilter === 'blia' ? 'blia' : 'youth'
  );

  // Online Sign-up form states
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantChapter, setApplicantChapter] = useState('');
  const [applicantMessage, setApplicantMessage] = useState('');
  const [signupSuccess, setSignupSuccess] = useState(false);

  const handleSignupSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantEmail) return;

    // Save to LocalStorage
    const members = JSON.parse(localStorage.getItem('joint_applications') || '[]');
    members.push({
      id: Date.now().toString(),
      type: activeTab,
      name: applicantName,
      email: applicantEmail,
      chapter: applicantChapter || 'General / Unknown',
      message: applicantMessage,
      timestamp: new Date().toLocaleString()
    });
    localStorage.setItem('joint_applications', JSON.stringify(members));

    setSignupSuccess(true);
    setTimeout(() => {
      setApplicantName('');
      setApplicantEmail('');
      setApplicantChapter('');
      setApplicantMessage('');
    }, 500);
  };

  const handleDownloadForm = () => {
    // Generate a simple mock text/plain file and trigger download
    const fileContent = `==========================================================
佛光山菲律賓道場 / 國際佛光會菲律賓協會 - 入會申請表
FGS Mabuhay Temple / BLIA Philippines - Membership Form
==========================================================

個人基本資料 (Personal Details):
----------------------------------------------------------
姓名 (Name): _______________________
性別 (Gender): ______
生日 (Birth Date): _______________
電子郵件 (Email): _____________________________________
聯絡電話 (Phone): _____________________________________
地址 (Address): _______________________________________

申請加入類別 (Apply for):
[ ] 菲律賓佛光青年團 (FGS YAD - Youth Association, Age 15-35)
[ ] 國際佛光會菲律賓協會 (BLIA - Association, Age 18+)

申請分會 (Preferred Chapter):
[ ] 馬尼拉萬年協會 (Manila Mabuhay Chapter)
[ ] 宿務分會 (Cebu Chapter)
[ ] 描戈律分會 (Bacolod Chapter)
[ ] 怡朗分會 (Iloilo Chapter)

簽名 (Signature): ____________________  日期 (Date): ___________

請填妥本表後送回佛光山各分道場，或發送至 info@fgs.ph 辦理。阿彌陀佛！
`;
    const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `FGS_BLIA_Membership_Application_Form.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const youthGallery = [
    { title: { zh: '佛光青年生命成長營', en: 'Youth Life Growth Retreat' }, image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=400' },
    { title: { zh: '青年義工培訓計畫', en: 'Volunteer Training Seminar' }, image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=400' },
    { title: { zh: '《悉達多》舞台排練', en: 'Siddhartha Theatre Practice' }, image: 'https://images.unsplash.com/photo-1514306191717-452ec28c7814?auto=format&fit=crop&q=80&w=400' },
    { title: { zh: '三好校園愛心關懷行動', en: 'TAG Outreach & Care Program' }, image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=400' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16 bg-[#FAF9F6]" id="join-us-view">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="text-[#D4AF37] font-sans text-xs font-bold tracking-widest uppercase block mb-1">
          JOIN OUR FAMILY
        </span>
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#1A1A1A] tracking-tight">
          {lang === 'zh' ? '加入佛光：同願同行' : 'Join FGS Community'}
        </h2>
        <div className="w-12 h-0.5 bg-[#D4AF37] mx-auto mt-3" />
      </div>

      {/* Selector Sub-menu Tabs */}
      <div className="flex justify-center space-x-4 mb-10" id="join-us-tabs">
        <button
          onClick={() => { setActiveTab('youth'); setSignupSuccess(false); }}
          className={`px-5 py-2.5 rounded-none border font-sans text-xs font-bold uppercase tracking-widest transition-all ${
            activeTab === 'youth' 
              ? 'bg-[#2F4F4F] text-white border-[#D4AF37] shadow' 
              : 'bg-white text-[#2F4F4F] border-stone-300 hover:bg-[#FAF9F6]'
          }`}
        >
          {lang === 'zh' ? '佛光青年團 (Youth Group)' : 'YAD Youth Group'}
        </button>
        <button
          onClick={() => { setActiveTab('blia'); setSignupSuccess(false); }}
          className={`px-5 py-2.5 rounded-none border font-sans text-xs font-bold uppercase tracking-widest transition-all ${
            activeTab === 'blia' 
              ? 'bg-[#2F4F4F] text-white border-[#D4AF37] shadow' 
              : 'bg-white text-[#2F4F4F] border-stone-300 hover:bg-[#FAF9F6]'
          }`}
        >
          {lang === 'zh' ? '國際佛光會 (BLIA)' : 'BLIA Association'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 text-left max-w-6xl mx-auto">
        
        {/* Left 2 Columns: Detailed info & Images (2 cols) */}
        <div className="lg:col-span-2 space-y-8">
          
          {activeTab === 'youth' ? (
            /* 1. YOUTH GROUP CONTENT */
            <div className="space-y-6 animate-fadeIn" id="youth-group-content">
              
              {/* Slogan & Banner block */}
              <div className="relative rounded-none overflow-hidden h-48 md:h-64 bg-stone-100 border border-[#D4AF37]/30">
                <img
                  src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=800"
                  alt="FGS Youth Group"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-stone-950/40" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white text-left">
                  <h4 className="font-serif text-md md:text-lg font-bold">
                    {lang === 'zh' ? '「信仰與承擔：用青年力量溫暖群島」' : '"Faith & Responsibility: Warming the Islands"'}
                  </h4>
                  <p className="font-sans text-[10px] md:text-xs text-[#D4AF37] font-semibold tracking-wide mt-1 uppercase">
                    {lang === 'zh' ? '菲律賓佛光青年團 (FGS YAD Philippines)' : 'Fo Guang Shan Youth Association (YAD)'}
                  </p>
                </div>
              </div>

              {/* Descriptions */}
              <div className="space-y-4 text-xs text-stone-600 font-sans leading-relaxed">
                <p>
                  {lang === 'zh' 
                    ? '菲律賓佛光青年團（簡稱菲青團）是由熱心服務、信仰人間佛教的本地大中學生及社會青年組成。我們致力於將星雲大師「做好事、說好話、存好心」三好運動帶入校園、社區，用音樂、戲劇、藝術與科技推展人文之美。' 
                    : 'The Fo Guang Shan Youth Adult Division (YAD) is composed of proactive students and professionals committed to the "Three Acts of Goodness" campaign. We run charity events, retreats, and cultural missions across the Philippines.'}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-2">
                  <div className="bg-white p-4 border border-stone-200 rounded-none flex items-start space-x-3">
                    <div className="p-2 bg-[#FAF9F6] border border-[#D4AF37]/30 text-[#2F4F4F] rounded-none">
                      <Award className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h5 className="font-serif text-xs font-bold text-stone-900">{lang === 'zh' ? '多元學習平台' : 'Dynamic Skills Platform'}</h5>
                      <p className="text-[11px] text-stone-500">{lang === 'zh' ? '開辦領袖營、舞台劇排練與國際文化交流，展現多面才華。' : 'Conducting leadership camps, theater courses, and global exchange tours.'}</p>
                    </div>
                  </div>
                  <div className="bg-white p-4 border border-stone-200 rounded-none flex items-start space-x-3">
                    <div className="p-2 bg-[#FAF9F6] border border-[#D4AF37]/30 text-[#2F4F4F] rounded-none">
                      <Compass className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h5 className="font-serif text-xs font-bold text-stone-900">{lang === 'zh' ? '三好行善社區服務' : 'TAG Social Outreach'}</h5>
                      <p className="text-[11px] text-stone-500">{lang === 'zh' ? '推廣校園減塑、社區發放與山區關懷義工行，回饋社會。' : 'Fostering plastic-reduction, food relief, and volunteer works in provinces.'}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Photos Gallery */}
              <div className="space-y-3">
                <h4 className="font-serif text-sm font-bold text-stone-900">{lang === 'zh' ? '青年團生活剪影' : 'Youth Life Moments'}</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {youthGallery.map((gal, idx) => (
                    <div key={idx} className="bg-white rounded-none border border-stone-200 overflow-hidden shadow-sm flex flex-col hover:border-[#D4AF37] transition-all">
                      <div className="h-24 bg-stone-100 overflow-hidden">
                        <img src={gal.image} alt={gal.title[lang]} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="p-2 flex-1 flex items-center justify-center">
                        <span className="font-sans text-[9px] text-stone-500 font-bold leading-tight tracking-wide uppercase">{gal.title[lang]}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            /* 2. BLIA GROUP CONTENT */
            <div className="space-y-6 animate-fadeIn" id="blia-content">
              
              {/* Slogan & Banner block */}
              <div className="relative rounded-none overflow-hidden h-48 md:h-64 bg-stone-100 border border-[#D4AF37]/30">
                <img
                  src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800"
                  alt="BLIA Philippines"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-stone-950/40" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white text-left">
                  <h4 className="font-serif text-md md:text-lg font-bold">
                    {lang === 'zh' ? '「佛光普照三千界，法水長流五大洲」' : '"Dharma Water Flowing Through the Five Continents"'}
                  </h4>
                  <p className="font-sans text-[10px] md:text-xs text-[#D4AF37] font-semibold tracking-wide mt-1 uppercase">
                    {lang === 'zh' ? '國際佛光會菲律賓協會 (BLIA Philippines)' : 'Buddha\'s Light International Association (BLIA)'}
                  </p>
                </div>
              </div>

              {/* Descriptions */}
              <div className="space-y-4 text-xs text-stone-600 font-sans leading-relaxed">
                <p>
                  {lang === 'zh' 
                    ? '國際佛光會是一個全球性的佛教居士團體。菲律賓協會自創會以來，在馬尼拉、宿霧、描戈律、怡朗等省市建立分會。我們不分地域、國籍與膚色，以慈悲、智慧與喜捨服務大眾，積極與天主教等不同宗教團體攜手合作，促進社會穩定與精神和諧。' 
                    : 'Buddha\'s Light International Association (BLIA) is a worldwide lay organization. In the Philippines, chapters are established in key cities (Manila, Cebu, Bacolod, Iloilo). We actively build inter-faith initiatives with Catholic organizations to promote spiritual and social wellness.'}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-2">
                  <div className="bg-white p-4 border border-stone-200 rounded-none flex items-start space-x-3">
                    <div className="p-2 bg-[#FAF9F6] border border-[#D4AF37]/30 text-[#2F4F4F] rounded-none">
                      <Heart className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h5 className="font-serif text-xs font-bold text-stone-900">{lang === 'zh' ? '慈悲社會公益福利' : 'Typhoon Relief & Aid'}</h5>
                      <p className="text-[11px] text-stone-500">{lang === 'zh' ? '遭遇颱風等重大災害時，佛光會員第一時間親赴災區發放物資與愛心。' : 'BLIA leads immediate emergency responses during natural disasters.'}</p>
                    </div>
                  </div>
                  <div className="bg-white p-4 border border-stone-200 rounded-none flex items-start space-x-3">
                    <div className="p-2 bg-[#FAF9F6] border border-[#D4AF37]/30 text-[#2F4F4F] rounded-none">
                      <Users className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h5 className="font-serif text-xs font-bold text-stone-900">{lang === 'zh' ? '讀書共修與多元聯誼' : 'Book Study & Dharma Practice'}</h5>
                      <p className="text-[11px] text-stone-500">{lang === 'zh' ? '開展人間佛教讀書會、家庭普照、朝山共修，實現解行並重的幸福生活。' : 'Organizing book circles, family visits, and retreats to cultivate inner joy.'}</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Right 1 Column: Action Sign-up Card & Form */}
        <div className="space-y-6">
          
          {/* Quick Stats/Actions */}
          <div className="bg-[#2F4F4F] text-white p-6 rounded-none border border-[#D4AF37] shadow-sm relative overflow-hidden">
            <div className="absolute right-[-20px] bottom-[-20px] text-white/5 pointer-events-none">
              <Users className="w-28 h-28" />
            </div>
            <h4 className="font-serif text-sm font-bold text-[#D4AF37] mb-2 uppercase tracking-wider">
              {lang === 'zh' ? '索取紙本申請表' : 'Download Paper Form'}
            </h4>
            <p className="font-sans text-[11px] text-[#FAF9F6]/85 leading-relaxed mb-4">
              {lang === 'zh' 
                ? '若您需要列印或填寫紙本申請表送交至道場，請點擊下方按鈕直接下載。' 
                : 'If you prefer paper application, click below to download and print the txt/PDF form directly.'}
            </p>
            <button
              onClick={handleDownloadForm}
              className="w-full py-2 bg-white text-stone-900 hover:bg-[#D4AF37] font-sans font-bold text-[10px] uppercase tracking-widest rounded-none flex items-center justify-center space-x-1.5 transition-colors border border-[#D4AF37]/30"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{lang === 'zh' ? '下載紙本入會申請表' : 'Download Application Form'}</span>
            </button>
          </div>

          {/* Interactive online signup */}
          <div className="bg-white rounded-none border border-stone-200 p-6 shadow-sm">
            <h4 className="font-serif text-sm font-bold text-[#2F4F4F] border-b border-[#D4AF37]/20 pb-2 mb-4 uppercase tracking-wider">
              {lang === 'zh' ? '線上報名預約意向登記' : 'Online Registration & Sign-up'}
            </h4>

            {signupSuccess ? (
              <div className="py-8 text-center space-y-4 animate-scaleUp">
                <CheckCircle className="w-16 h-16 text-emerald-600 mx-auto" />
                <h5 className="font-serif text-md font-semibold text-stone-900">
                  {lang === 'zh' ? '提交登記成功！' : 'Sign-up Submitted!'}
                </h5>
                <p className="font-sans text-[11px] text-stone-500 leading-relaxed">
                  {lang === 'zh' 
                    ? '阿彌陀佛！我們已記錄您的意向登記。青年團秘書處或佛光會秘書處，將於一週內寄送正式入會資料與您接洽。' 
                    : 'Amituofo! We have logged your request. The Secretariat will send the official documents to your email within a week.'}
                </p>
                <button
                  onClick={() => setSignupSuccess(false)}
                  className="px-5 py-2 border border-[#D4AF37] text-[#2F4F4F] hover:bg-stone-50 bg-white font-sans text-xs font-bold uppercase tracking-wider rounded-none"
                >
                  {lang === 'zh' ? '再次填寫' : 'Register Another'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSignupSubmit} className="space-y-4 font-sans text-xs text-left">
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    {lang === 'zh' ? '您的中/英文全名 *' : 'Your Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="e.g. Sophia Garcia / 李小龍"
                    className="w-full px-3 py-2 border border-stone-300 rounded-none bg-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    {lang === 'zh' ? '電子郵件信箱 *' : 'Email Address *'}
                  </label>
                  <input
                    type="email"
                    required
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    placeholder="e.g. example@domain.com"
                    className="w-full px-3 py-2 border border-stone-300 rounded-none bg-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    {lang === 'zh' ? '希望加入的分會 / 地區' : 'Preferred Chapter / Region'}
                  </label>
                  <select
                    value={applicantChapter}
                    onChange={(e) => setApplicantChapter(e.target.value)}
                    className="w-full px-3 py-2 border border-stone-300 rounded-none bg-white focus:outline-none focus:border-[#D4AF37] cursor-pointer"
                  >
                    <option value="">{lang === 'zh' ? '-- 請選擇分會/道場 --' : '-- Choose Chapter --'}</option>
                    <option value="Manila">{lang === 'zh' ? '馬尼拉萬年寺分會' : 'Manila Mabuhay Chapter'}</option>
                    <option value="Cebu">{lang === 'zh' ? '宿務慈恩寺分會' : 'Cebu Compassion Chapter'}</option>
                    <option value="Bacolod">{lang === 'zh' ? '描戈律圓通寺分會' : 'Bacolod Chapter'}</option>
                    <option value="Iloilo">{lang === 'zh' ? '怡朗佛光緣' : 'Iloilo Buddhist Center'}</option>
                    <option value="Tagaytay">{lang === 'zh' ? '甲美地光明排院/大雅台' : 'Tagaytay GMC Student'}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    {lang === 'zh' ? '自我介紹或提問（如專長）' : 'Intro or Special Skills'}
                  </label>
                  <textarea
                    rows={3}
                    value={applicantMessage}
                    onChange={(e) => setApplicantMessage(e.target.value)}
                    placeholder={lang === 'zh' ? '請簡單介紹您的專長，如：攝影、美術、歌唱、教學等...' : 'Briefly describe your interest or talents (e.g., photo, drama, music)...'}
                    className="w-full px-3 py-2 border border-stone-300 rounded-none bg-white focus:outline-none focus:border-[#D4AF37] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#2F4F4F] text-white hover:bg-[#3d6565] border border-[#D4AF37] rounded-none font-semibold flex items-center justify-center space-x-1.5 shadow-sm transition-all uppercase tracking-widest text-[10px]"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{lang === 'zh' ? '提交線上報名登記' : 'Submit Sign-up Details'}</span>
                </button>
              </form>
            )}

            <div className="mt-4 pt-4 border-t border-stone-100 text-[9px] text-stone-400 text-center leading-relaxed uppercase tracking-wider">
              {lang === 'zh' ? '填妥資料將由佛光會及菲青團秘書處進行內部審理聯絡。' : 'Your data will be securely processed by the BLIA/YAD Secretariat.'}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
