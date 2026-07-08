/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Temple, Activity, NewsItem, CultureProject, EducationInstitute } from './types';

export const TEMPLES_DATA: Temple[] = [
  {
    id: 'manila-mabuhay',
    name: {
      zh: '馬尼拉萬年寺 (菲律賓佛光山總道場)',
      en: 'F.G.S. Mabuhay Temple (Manila Headquarters)'
    },
    location: {
      zh: '馬尼拉 (Manila)',
      en: 'Manila'
    },
    image: 'https://images.unsplash.com/photo-1542044896530-05d85be9b11a?auto=format&fit=crop&q=80&w=1200', // Pagoda/Asian architecture look
    intro: {
      zh: '座落於馬尼拉灣畔，是菲律賓佛光山的行政與弘法總樞紐。',
      en: 'Located by the beautiful Manila Bay, serving as the administrative and spiritual headquarters of FGS Philippines.'
    },
    description: {
      zh: '萬年寺自建寺以來，積極推動人間佛教，秉持星雲大師「以文化弘揚佛法，以教育培養人才，以慈善福利社會，以共修淨化人心」之宗旨，在此天主教國家深耕。寺內設有大雄寶殿、滴水坊、展覽館與多功能大禮堂，提供社區身心安頓的港灣。',
      en: 'F.G.S. Mabuhay Temple actively propagates Humanistic Buddhism in the Philippines. It holds the core ideals of Venerable Master Hsing Yun to foster culture, education, charity, and spiritual practice. The temple houses the Grand Shrine, Water Drop Teahouse, Art Gallery, and multi-purpose halls to serve the local community.'
    },
    address: {
      zh: '菲律賓馬尼拉市馬拉地區巴勃羅奧坎波大街 656 號',
      en: '656 Pablo Ocampo Sr. St., Malate, Manila, Philippines'
    },
    phone: '+63-2-8525-3680',
    email: 'info@fgs.ph',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3861.350616140535!2d120.98925577584555!3d14.56763407817028!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397ca2611760c41%3A0xc3e7f4bd99c4eb5e!2sFo%20Guang%20Shan%20Mabuhay%20Temple!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph',
    coordinates: { x: 48, y: 35 } // Central Luzon/Manila area on relative map
  },
  {
    id: 'cebu-chu-un',
    name: {
      zh: '宿務慈恩寺',
      en: 'F.G.S. Chu Un Temple'
    },
    location: {
      zh: '宿霧 (Cebu)',
      en: 'Cebu'
    },
    image: 'https://images.unsplash.com/photo-1590076275577-289b7ebe3db9?auto=format&fit=crop&q=80&w=1200',
    intro: {
      zh: '位於宿務市山麓，是中菲律賓最具代表性的佛教叢林與藝術發源地。',
      en: 'Nestled in the hills of Cebu City, a cultural cradle and the creative birthplace of Siddhartha The Musical.'
    },
    description: {
      zh: '慈恩寺歷史悠久，環境清幽宜人。此處不僅是佛光會宿務分會與青年的修持基地，更孕育了享譽國際的《悉達多太子》音樂劇。寺方長期耕耘藝術弘法與慈善發放，與當地不同信仰社群建立了極佳的友好關係。',
      en: 'Chu Un Temple is a peaceful sanctuary with historical charm. It serves as a major practice base for BLIA Cebu and FGS Cebu Youth, and is the birth cradle of the internationally acclaimed "Siddhartha The Musical". It actively fosters artistic propagation and interfaith harmony.'
    },
    address: {
      zh: '菲律賓宿務市拉胡格區 14 號路',
      en: '14-A P. Cabantan St., Mabolo, Cebu City, Philippines'
    },
    phone: '+63-32-231-2292',
    email: 'cebu@fgs.ph',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3925.3262335198943!2d123.90695027582208!3d10.315664189807185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x330719665f8a002b%3A0xe744883907eb6bf!2sFo%20Guang%20Shan%20Chu%20Un%20Temple!5e0!3m2!1sen!2sph!4v1700000000001!5m2!1sen!2sph',
    coordinates: { x: 56, y: 64 } // Visayas/Cebu on relative map
  },
  {
    id: 'bacolod-yuan-thong',
    name: {
      zh: '描戈律圓通寺',
      en: 'F.G.S. Yuan Thong Temple'
    },
    location: {
      zh: '描戈律 (Bacolod)',
      en: 'Bacolod'
    },
    image: 'https://images.unsplash.com/photo-1608958416715-bc4404746f36?auto=format&fit=crop&q=80&w=1200',
    intro: {
      zh: '深耕「製糖之都」描戈律，以推廣三好教育與社區共融著稱。',
      en: 'Deeply rooted in the "Sugar City" of Bacolod, highly recognized for promoting the Three Acts of Goodness.'
    },
    description: {
      zh: '圓通寺長期推廣人間佛教，走入社區與校園，落行星雲大師「做好事、說好話、存好心」三好運動，在當地深受政府與學校器重。每年舉辦光明大學獎學金甄選、冬令救濟、中元普度法會與端午感恩茶會等。',
      en: 'Yuan Thong Temple has successfully promoted the "Three Acts of Goodness" campaign throughout local schools and public sectors. It hosts annual scholarships, relief drives, Dharma services, and cultural events that blend Chinese tradition with Filipino warmth.'
    },
    address: {
      zh: '菲律賓描戈律市布爾戈斯街擴展區',
      en: 'Burgos St. Extension, Bacolod City, Negros Occidental, Philippines'
    },
    phone: '+63-34-433-2287',
    email: 'bacolod@fgs.ph',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3920.4076118471587!2d122.9691866758252!3d10.664319488544976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33aec1dfaa000001%3A0xe9c35b5bdc6f4705!2sFo%20Guang%20Shan%20Yuan%20Thong%20Temple!5e0!3m2!1sen!2sph!4v1700000000002!5m2!1sen!2sph',
    coordinates: { x: 51, y: 62 } // Bacolod/Negros Occidental on relative map
  },
  {
    id: 'iloilo-center',
    name: {
      zh: '怡朗佛光緣',
      en: 'F.G.S. Iloilo Buddhist Center'
    },
    location: {
      zh: '怡朗 (Iloilo)',
      en: 'Iloilo'
    },
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=1200',
    intro: {
      zh: '怡朗歷史古城中的寧靜港灣，是信眾薰修與研讀佛學的心靈教室。',
      en: 'A peaceful sanctuary in the historic city of Iloilo, offering spiritual learning and quiet meditation.'
    },
    description: {
      zh: '怡朗佛光緣以小而溫馨、清淨莊嚴見長。設有佛堂、圖書室及會議空間，定期舉辦共修法會、人間佛教讀書會、禪修與蔬食推廣。提供在地居民認識佛教並淨化心靈的和諧平台。',
      en: 'FGS Iloilo Buddhist Center is a cozy and warm hub. It features a shrine room, library, and workshop space, regular practice services, study groups, and vegetarian food propagation, offering a serene platform for local residents to pursue inner peace.'
    },
    address: {
      zh: '菲律賓怡朗市拉巴斯區勒德斯馬街 31 號',
      en: '31 Ledesma St., La Paz, Iloilo City, Philippines'
    },
    phone: '+63-33-320-1111',
    email: 'iloilo@fgs.ph',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15673.570494487926!2d122.56455!3d10.72655!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33aee51555555555%3A0x77abcdf3b77da123!2sIloilo%20City%2C%20Iloilo!5e0!3m2!1sen!2sph!4v1700000000003!5m2!1sen!2sph',
    coordinates: { x: 47, y: 59 } // Iloilo on relative map
  },
  {
    id: 'cavite-guangming',
    name: {
      zh: '甲美地光明排院 (大雅台光明大學園區)',
      en: 'F.G.S. Guang Ming College Cavite Compound'
    },
    location: {
      zh: '甲美地/大雅台 (Cavite/Tagaytay)',
      en: 'Cavite'
    },
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1200',
    intro: {
      zh: '群山環繞的教育殿堂，培育卓越藝術與體育人才的光明搖籃。',
      en: 'A grand educational compound in Tagaytay mountains, nurturing exceptional youths in performing arts and sports.'
    },
    description: {
      zh: '甲美地光明排院/光明大學校區（Guang Ming College）是星雲大師在全球創辦的第五所大學，也是佛光山在菲律賓實踐教育弘法最重要的里程碑。此處環境優美，俯瞰大雅台火山景緻。透過提供全額獎學金，給予菲律賓優秀寒門青年一條翻轉人生的藝術與教育大道。',
      en: 'The Cavite Compound / Guang Ming College (GMC) Tagaytay Campus is the 5th university in the FGS global system. Overlooking the scenic Taal volcano, it provides complete tuition-and-board scholarships, enabling marginalized but talented Filipino youths to transform their lives through fine arts, dance, theatre, and sports science.'
    },
    address: {
      zh: '菲律賓大雅台市聖何塞區光明大學校區',
      en: 'Guang Ming College, Ridge View, San Jose, Tagaytay City, Cavite, Philippines'
    },
    phone: '+63-46-413-0888',
    email: 'gmc@fgs.ph',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3868.5714771234!2d120.9658!3d14.1153!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33bd7747e909a399%3A0xe47d04fefd4e5f03!2sGuang%20Ming%20College!5e0!3m2!1sen!2sph!4v1700000000004!5m2!1sen!2sph',
    coordinates: { x: 47, y: 39 } // Cavite/Tagaytay, slightly south of Manila
  }
];

export const ACTIVITIES_DATA: Activity[] = [
  {
    id: 'act-1',
    category: 'education',
    title: {
      zh: '2026 三好青少年領袖培訓與冬令營',
      en: '2026 Three Acts of Goodness Youth Leadership & Winter Camp'
    },
    date: '2026-11-20 ~ 2026-11-25',
    image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=800',
    summary: {
      zh: '帶領青少年實踐三好精神：做好事、說好話、存好心，培養未來青年領袖。',
      en: 'Guiding teenagers to practice the TAG spirit: Do Good Deeds, Speak Good Words, and Think Good Thoughts.'
    },
    description: {
      zh: '本營隊專為 12 至 18 歲菲律賓學子設計，於馬尼拉萬年寺與大雅台光明大學園區兩地進行。課程融合團隊協作、戶外素質拓展、基礎禪修、感恩教育及藝術展演。學員將在五天四夜中，探索生命價值，建立互信互助的三好良好品德。',
      en: 'A highly interactive camp held in Manila and Cavite, designed for students aged 12-18. Programs integrate team collaboration, outdoor leadership tasks, basic meditation practice, gratitude workshops, and artistic performances to foster deep noble values.'
    }
  },
  {
    id: 'act-2',
    category: 'dharma',
    title: {
      zh: '菲律賓佛光山萬年寺 梁皇寶懺法會',
      en: 'Emperor Liang Repentance Dharma Service - FGS Mabuhay Temple'
    },
    date: '2026-08-15 ~ 2026-08-22',
    image: 'https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&q=80&w=800',
    summary: {
      zh: '以此禮懺功德迴向過往先祖、親友，祈願消災免難、福慧增長。',
      en: 'Repent karmic obstacles and dedicate merits to ancestors and relatives, praying for safety and wisdom.'
    },
    description: {
      zh: '《梁皇寶懺》為佛教忏悔法門之王。法會期間，將禮請多位法師親臨主法，帶領信眾虔誠唱誦懺文、頂禮諸佛。本寺特設超薦牌位與消災祿位，歡迎各界信眾隨喜登記，同沾法喜，共沐佛恩。',
      en: 'The Emperor Liang Repentance is esteemed as the supreme repentance liturgy. Led by esteemed monastics, participants gather to chant the repentance texts and make prostrations to Buddha. Tablet registrations for blessings and memorial dedication are warmly open.'
    }
  },
  {
    id: 'act-3',
    category: 'education',
    title: {
      zh: '菲律賓佛光山 人間佛教精進禪修研習營',
      en: 'Humanistic Buddhism Intensive Zen Meditation Retreat'
    },
    date: '2026-10-02 ~ 2026-10-04',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800',
    summary: {
      zh: '在喧囂的都市中尋找心靈的寧靜，學習將禪意融入日常生活。',
      en: 'Find inner calm amidst urban noise. Learn the practice of mindfulness and Zen in daily life.'
    },
    description: {
      zh: '由住持特別指導，內容包含：太極、止觀、坐禪、行禪（經行）、茶禪、茶話及戶外心靈對話。本營隊對英文及中文雙語開放，不限信仰背景，歡迎渴望深度心靈放鬆與學習正念的各界人士踴躍報名。',
      en: 'Guided by the Abbot, featuring Taichi, mindfulness breathing, sitting and walking meditation, tea Chan, and philosophical discussions. Open to all faiths, conducted in both English and Mandarin Chinese for deep spiritual decompression.'
    }
  },
  {
    id: 'act-4',
    category: 'dharma',
    title: {
      zh: '藥師消災祈福大法會',
      en: 'Medicine Buddha Puja & Prayer Service'
    },
    date: '2026-11-12',
    image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&q=80&w=800',
    summary: {
      zh: '虔誦《藥師琉璃光如來本願功德經》，燃燈祈願大眾消災延壽、世界和平。',
      en: 'Chanting the Medicine Buddha Sutra and offering lanterns for physical health, peace, and safety.'
    },
    description: {
      zh: '為恭逢藥師琉璃光如來聖誕，菲律賓佛光山各道場將聯合舉辦「藥師消災祈福法會」。信眾可透過線上與線下同修，共同燃燈供佛，虔誦經文與宣讀星雲大師〈向藥師如來祈願文〉，迴向闔家平安、消除災厄。',
      en: 'Celebrating the sacred birthday of Medicine Buddha, FGS Temples in the Philippines jointly organize this Dharma assembly. Offer bright lanterns, chant the sutra, and dedicate blessings for your family and global wellness.'
    }
  }
];

export const NEWS_DATA: NewsItem[] = [
  {
    id: 'news-1',
    category: 'text',
    title: {
      zh: '「星雲大師圓寂周年追思會」於馬尼拉萬年寺隆重舉行',
      en: 'Venerable Master Hsing Yun Memorial Service Solemnly Held at Mabuhay Temple'
    },
    date: '2026-02-05',
    year: 2026,
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800',
    content: {
      zh: '來自菲律賓社會各界的政要、天主教代表、教育界人士與廣大佛光人齊聚馬尼拉萬年寺，感念星雲大師一生推廣人間佛教與文化教育的偉大貢獻。追思大會上，光明大學藝術學系學生帶來大師作詞的梵樂獻唱，悠揚莊嚴的歌聲令人動容。',
      en: 'Dignitaries, Catholic representatives, educators, and BLIA members gathered at FGS Mabuhay Temple to honor the legacy of Venerable Master Hsing Yun. Students from Guang Ming College Performing Arts Department rendered moving Buddhist hymns written by the Master.'
    },
    masterTalk: {
      zh: '住持妙淨法師慈悲開示：「大師的心願是透過教育與藝術，幫助青年翻轉生命。我們雖然萬分懷念大師，但最真誠的緬懷就是繼續傳承大師的精神，將三好運動推廣到菲律賓的每一個角落。」',
      en: 'Head Abbess Venerable Miao Jing shared: "Venerable Master\'s ultimate wish was to transform the lives of youth through education and art. The most sincere way to remember him is to continue carrying out his compassionate vision in every corner of the Philippines."'
    },
    photos: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'news-2',
    category: 'text',
    title: {
      zh: '宿務慈恩寺施粥慶佛寶節 兩萬碗臘八粥溫暖菲國街頭',
      en: 'FGS Cebu Chu Un Temple Shares 20,000 Bowls of Laba Congee on Dharma Day'
    },
    date: '2026-01-20',
    year: 2026,
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=800',
    content: {
      zh: '為紀念釋迦牟尼佛成道日（法寶節），宿務慈恩寺與佛光會宿務分會聯合發起「臘八施粥」行動。大批志工自清晨三點起開始烹煮。兩萬碗熱騰騰、融匯八種珍貴食材與無限慈悲的臘八粥，被分批送往醫院、老人院、孤兒院以及貧民社區，傳遞佛陀的關懷與平安祝福。',
      en: 'To mark the Enlightenment Day of Shakyamuni Buddha, Cebu Chu Un Temple and local BLIA volunteers distributed over 20,000 bowls of hot Laba Congee. Volunteers worked from 3 AM to pack and deliver nutritious, warm congee to orphanages, elderly homes, hospitals, and low-income areas.'
    },
    masterTalk: {
      zh: '監寺有霖法師指出：「臘八粥象徵包容與和諧，在不同信仰的土地上，這一碗熱粥是超越宗派的心靈溫暖。看到孩子們接過熱粥時的笑容，就是最美的人間佛教。」',
      en: 'Venerable You Lin noted: "Laba congee represents harmony and tolerance. In a predominantly Catholic country, this hot bowl of porridge is a gesture of love. Seeing the children\'s radiant smiles is Humanistic Buddhism in action."'
    },
    photos: [
      'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'news-3',
    category: 'video',
    title: {
      zh: '【光明之星】大雅台光明大學 2026 年新校舍落成啟用典禮',
      en: 'Video: Grand Opening Ceremony of GMC Tagaytay Campus New Academic Wing'
    },
    date: '2026-05-15',
    year: 2026,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' // Representative video iframe mock
  },
  {
    id: 'news-4',
    category: 'video',
    title: {
      zh: '【星雲之光】《悉達多太子》音樂劇菲律賓全國百場巡迴精彩片段回顧',
      en: 'Video: Best Highlights of 100th Tour Performance of Siddhartha The Musical'
    },
    date: '2025-12-10',
    year: 2025,
    image: 'https://images.unsplash.com/photo-1460889652573-41b777658c9d?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: 'news-5',
    category: 'text',
    title: {
      zh: '描戈律圓通寺三好學校授牌儀式 攜手培育清淨幼苗',
      en: 'FGS Yuan Thong Temple Bestows TAG Awards to Bacolod Elementary Schools'
    },
    date: '2025-11-14',
    year: 2025,
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800',
    content: {
      zh: '描戈律圓通寺攜手當地教育局，為新加入「三好校園」計畫的五所中小學舉行隆重的授牌儀式。各校校長表示，「做好事、說好話、存好心」雖然簡單，但對於改善校園霸凌、提升學童道德涵養有極其顯著的效果。儀式上，全體師生合唱三好之歌，場面溫馨。',
      en: 'Yuan Thong Temple partnered with Bacolod Division of DepEd to induct five elementary schools into the "Three Acts of Goodness" campaign. School heads testified that simple practices of Do Good, Speak Good, and Think Good successfully curbed bullying and improved manners.'
    }
  }
];

export const CULTURE_PROJECTS: CultureProject[] = [
  {
    id: 'siddhartha-musical',
    title: {
      zh: '《悉達多太子》音樂劇',
      en: 'Siddhartha The Musical'
    },
    subtitle: {
      zh: '佛光山菲律賓藝術弘法的不朽史詩',
      en: 'FGS Philippines\' Legendary Theatrical Masterpiece'
    },
    image: 'https://images.unsplash.com/photo-1514306191717-452ec28c7814?auto=format&fit=crop&q=80&w=800', // Theater
    description: {
      zh: '改編自星雲大師著作《釋迦牟尼佛傳》，由宿務慈恩寺發起，並由一群才華橫溢、信仰天主教的菲律賓青年演員以英語創作並演出的原創音樂劇。',
      en: 'Adapted from the book "Biography of Sakyamuni Buddha" by Venerable Master Hsing Yun, this grand original English musical is cast entirely by immensely talented Filipino actors, mostly devout Catholics, from Cebu.'
    },
    details: [
      {
        zh: '【藝術起源】2007年，大雅台光明大學尚未落成前，為了感謝星雲大師對菲律賓青年的教育栽培，宿務青年自發以歌舞編排釋迦牟尼佛的故事，深受各界感動，因而催生此劇。',
        en: '【Origin】In 2007, to express gratitude for Master Hsing Yun\'s educational initiatives, Cebuano youth created a musical drama of Buddha\'s life, leading to the creation of this professional stage-play.'
      },
      {
        zh: '【全球巡演】至今已在菲律賓、台灣、美國、紐西蘭、新加坡、馬來西亞等數十個國家巡迴演出超過百場，將慈悲與智慧的和平種子播灑在全球觀眾心中。',
        en: '【Global Impact】It has toured the US, Taiwan, New Zealand, Singapore, Malaysia, and beyond for over 100 successful performances, warming hearts with messages of universal peace and compassion.'
      }
    ]
  },
  {
    id: 'star-of-light',
    title: {
      zh: '《光明之星》青年培訓',
      en: 'Star of Light (Estrella de Luz)'
    },
    subtitle: {
      zh: '用音符與舞步擦亮生命的希望之光',
      en: 'Sparking the Light of Hope through Chords and Choral Harmony'
    },
    image: 'https://images.unsplash.com/photo-1511193311914-0346f16efe90?auto=format&fit=crop&q=80&w=800', // Musical instruments
    description: {
      zh: '《光明之星》是針對菲律賓極具藝術潛能但家境貧困學童的長期培育計畫，提供專業的聲樂、樂器、舞蹈及戲劇培訓。',
      en: 'A dedicated, long-term talent cultivation program providing professional vocal, instrumental, dance, and dramatic training to highly talented children from economically disadvantaged backgrounds.'
    },
    details: [
      {
        zh: '【圓夢舞台】透過佛光會與光明大學師資的指導，孩子們不僅獲得一技之長，更有機會登上萬年寺與光明大學的年度大舞台。',
        en: '【Empowerment Stage】Under professional guidance from BLIA mentors and GMC faculty, scholars achieve mastery and build confidence to stand tall on major national stages.'
      },
      {
        zh: '【翻轉人生】不只學習藝術，更將「三好」品格教育深植其心，培養孩子自立自強、回饋感恩的心態，實現真正的人身翻轉。',
        en: '【Transformative Character】Apart from performance skills, the program infuses deep "Three Acts of Goodness" ethics, teaching kids responsibility, self-reliance, and heartfelt gratitude.'
      }
    ]
  }
];

export const EDUCATION_INSTITUTES: EducationInstitute[] = [
  {
    id: 'gmc-main',
    name: {
      zh: '佛光山光明大學 (大雅台主校區)',
      en: 'Guang Ming College (GMC Tagaytay)'
    },
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800',
    intro: {
      zh: '星雲大師於全球創辦的第五所大學，為菲律賓清寒青年提供「全額獎學金」高等教育。',
      en: 'The fifth university in the FGS global system, offering fully subsidized higher education to disadvantaged Filipino youths.'
    },
    campusInfo: {
      zh: '座落於風景秀麗的大雅台山脊，校園融合了現代節能環保建築與佛教清淨的美學理念。設有教學大樓、排練廳、體育館與學生宿舍，是一座集身、心、靈於一體的大學城。',
      en: 'Located on the scenic ridge of Tagaytay, Cavite. The campus integrates sustainable green technology with pristine Buddhist architectural aesthetics. Equipped with state-of-the-art practice studios, academic hubs, and accommodations.'
    },
    courses: [
      { zh: '舞蹈學士學位 (Bachelor of Performing Arts in Dance)', en: 'Bachelor of Performing Arts in Dance' },
      { zh: '戲劇學士學位 (Bachelor of Performing Arts in Theater)', en: 'Bachelor of Performing Arts in Theater' },
      { zh: '體育學士學位 (Bachelor of Physical Education - Sports Science)', en: 'Bachelor of Physical Education - Sports Science' },
      { zh: '佛學研究與多元文化課程', en: 'Buddhist Studies and Intercultural Dialogue Seminars' }
    ],
    email: 'admissions@guangmingcollege.edu.ph'
  },
  {
    id: 'gmc-cebu',
    name: {
      zh: '佛光山光明大學宿霧分校',
      en: 'Guang Ming College - Cebu Campus'
    },
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800',
    intro: {
      zh: '著重於演藝與音樂劇人才的深度孵化，是宿務音樂劇大本營。',
      en: 'Deeply focused on musical theatre and voice pedagogy, carrying the performance spirit of Cebu.'
    },
    campusInfo: {
      zh: '依託宿務慈恩寺的優越文化底蘊，宿霧分校與在地劇團密切合作，旨在為才華橫溢的菲律賓南部青年提供世界一流的戲劇與聲樂學科培訓。',
      en: 'Leveraging the cultural heritage of Chu Un Temple, the Cebu campus works closely with theater networks to deliver world-class vocal pedagogy and stage craft training to Southern youths.'
    },
    courses: [
      { zh: '聲樂與音樂劇專修班', en: 'Vocal Pedagogy and Musical Theatre Certificate Course' },
      { zh: '舞台技術與燈光音響設計', en: 'Stage Craft and Production Technical Design' },
      { zh: '跨學科劇場編創工作坊', en: 'Interdisciplinary Theatre Collaborative Workshop' }
    ],
    email: 'cebu.admissions@guangmingcollege.edu.ph'
  },
  {
    id: 'gmc-schools',
    name: {
      zh: '佛光山光明大學附屬中小學',
      en: 'GMC Affiliate Elementary & High Schools'
    },
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800',
    intro: {
      zh: '將優質教育與品德教育向下扎根，培育學識與品格兼備之兒童。',
      en: 'Nurturing sound academic basics alongside character-building to mold upright children.'
    },
    campusInfo: {
      zh: '設有馬尼拉與宿霧分部，在完全遵照菲律賓教育部教學標準的基礎上，特別融入生命教育、環保素養、以及「做好事、說好話、存好心」之習慣養成，深受廣大家長好評。',
      en: 'With branches in Manila and Cebu, these schools follow the official DepEd curriculum while infusing holistic lifestyle skills, ecological preservation ethics, and the Three Acts of Goodness habit-building.'
    },
    courses: [
      { zh: '幼兒雙語啟蒙教育', en: 'Bilingual Early Childhood Education' },
      { zh: '小學三好品格教育與全腦開發', en: 'Elementary Character Integration & Cognition Development' },
      { zh: '中學藝術通識與科技實踐課程', en: 'High School Art Appreciation & Technology Lab Science' }
    ],
    email: 'prep@guangmingcollege.edu.ph'
  },
  {
    id: '3good-schools',
    name: {
      zh: '菲律賓三好校園計畫',
      en: 'Three Acts of Goodness (TAG) Schools Philippines'
    },
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800',
    intro: {
      zh: '菲律賓教育部高度支持的全國中小學校園品德推廣專案。',
      en: 'A highly recognized national character development partnership endorsed by the Department of Education.'
    },
    campusInfo: {
      zh: '由菲律賓佛光山與佛光會大力資助，目前全菲已有超過百所學校參與掛牌。提供教師「三好教學工作坊」，分發三好繪本、三好標語，將良善之光帶入大眾基層。',
      en: 'Supported by FGS Philippines and BLIA, over a hundred public schools are recognized. We deliver teacher workshop forums, donate books, and install moral-campaign badges to light up local school communities.'
    },
    courses: [
      { zh: '全國教師「三好生命教育」研習營', en: 'National Educators TAG Life Seminars' },
      { zh: '中小學三好創意海報與演講大賽', en: 'Inter-School Creative Poster & Speech Contests' },
      { zh: '社區三好實踐與綠化環保日', en: 'TAG Community Greening and Cleanup Drives' }
    ],
    email: 'tag@fgs.ph'
  },
  {
    id: 'humanistic-inst',
    name: {
      zh: '菲律賓人間學院',
      en: 'Humanistic Buddhism Institute Philippines (HBIP)'
    },
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800',
    intro: {
      zh: '專為社會大眾、大專青年提供佛教義理、經典研讀與修持之教育機構。',
      en: 'An adult-education facility dedicated to Buddhism study, scriptural insights, and Zen practice.'
    },
    campusInfo: {
      zh: '常年開辦於馬尼拉萬年寺與宿務慈恩寺，設有線上虛擬課堂。提供對佛學、禪修、蔬食健康及中華文化感興趣的菲律賓本土大眾一處系統化學習平台。',
      en: 'Mainly based in Mabuhay Temple Manila and Chu Un Temple Cebu, with comprehensive online channels. Provides structured courses on Buddhist philosophy, meditation, vegetarian living, and Asian culture.'
    },
    courses: [
      { zh: '大乘八宗概要 (中文/英文雙語授課)', en: 'Intro to the Eight Schools of Mahayana Buddhism (Bilingual)' },
      { zh: '日常正念與基礎止觀禪修班', en: 'Daily Mindfulness and Fundamental Sitting Chan Course' },
      { zh: '青年人間佛教義理實踐論壇', en: 'FGS Youth Forum on Humanistic Buddhist Action' }
    ],
    email: 'hbip@fgs.ph'
  }
];
