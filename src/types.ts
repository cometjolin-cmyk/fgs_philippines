/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'zh' | 'en';

export interface BilingualText {
  zh: string;
  en: string;
}

export interface Temple {
  id: string;
  name: BilingualText;
  location: BilingualText;
  image: string;
  intro: BilingualText;
  description: BilingualText;
  address: BilingualText;
  phone: string;
  email: string;
  mapEmbedUrl: string;
  coordinates: { x: number; y: number }; // Relative positions on custom PH map (percentage)
}

export interface Activity {
  id: string;
  category: 'education' | 'dharma'; // 文教活動 | 法會修持
  title: BilingualText;
  date: string;
  image: string;
  summary: BilingualText;
  description: BilingualText;
}

export interface NewsItem {
  id: string;
  category: 'text' | 'video';
  title: BilingualText;
  date: string;
  year: number;
  image: string;
  videoUrl?: string; // YouTube ID or similar
  content?: BilingualText;
  masterTalk?: BilingualText; // 法師開示摘要
  photos?: string[];
}

export interface CultureProject {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  image: string;
  description: BilingualText;
  details: BilingualText[];
}

export interface EducationInstitute {
  id: string;
  name: BilingualText;
  image: string;
  intro: BilingualText;
  campusInfo: BilingualText;
  courses: BilingualText[];
  email: string;
}

export interface ContactMessage {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  message: string;
  timestamp: string;
}
