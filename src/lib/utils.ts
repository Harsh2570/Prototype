import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Simple i18n utility for UI labels
export type SupportedLanguage = 'en' | 'hi' | 'bn' | 'mr' | 'te' | 'ta' | 'gu' | 'pa' | 'kn' | 'ml';

type Dictionary = Record<string, Partial<Record<SupportedLanguage, string>>>;

export const tDict: Dictionary = {
  'nav.dashboard': { en: 'Dashboard', hi: 'डैशबोर्ड' },
  'nav.chat': { en: 'Chat Support', hi: 'चैट सहायता' },
  'nav.mood': { en: 'Mood Tracker', hi: 'मूड ट्रैकर' },
  'nav.knowledge': { en: 'Knowledge Hub', hi: 'ज्ञान केंद्र' },
  'nav.emergency': { en: 'Emergency', hi: 'आपातकाल' },
  'nav.student': { en: 'Student Space', hi: 'विद्यार्थी स्पेस' },
  'nav.vision': { en: 'Future Vision', hi: 'भविष्य दृष्टि' },
  'nav.booking': { en: 'Book Session', hi: 'सेशन बुक करें' },
  'nav.community': { en: 'Community', hi: 'समुदाय' },
  'nav.achievements': { en: 'Achievements', hi: 'उपलब्धियां' },
  'nav.habits': { en: 'Habit Builder', hi: 'आदत निर्माता' },
  'nav.resources': { en: 'Resources', hi: 'संसाधन' },
  'nav.admin': { en: 'Admin', hi: 'प्रशासन' },
  'nav.org': { en: 'Org Dashboard', hi: 'संस्था डैशबोर्ड' },
  'nav.soul': { en: 'Soul Space', hi: 'सोल स्पेस' },
  'nav.escape': { en: 'Escape Tension', hi: 'तनाव से राहत' },
  'nav.journal': { en: 'Journal', hi: 'जर्नल' },
  'nav.safety': { en: 'Safety & Personalization', hi: 'सुरक्षा व वैयक्तिकरण' },
  'nav.cognitive': { en: 'Cognitive Tools', hi: 'संज्ञानात्मक उपकरण' },
  'nav.mindbody': { en: 'Mind–Body Support', hi: 'मन–शरीर सहायता' },
  'nav.sleep': { en: 'Sleep Support', hi: 'नींद सहायता' },

  // Common headers
  'header.search.placeholder': { en: 'Search resources, articles, or ask a question...', hi: 'संसाधन/लेख खोजें या प्रश्न पूछें...' },

  // Page titles
  'page.community.title': { en: 'Community Forum', hi: 'समुदाय फ़ोरम' },
  'page.community.subtitle': { en: 'Connect with peers, share experiences, and support each other', hi: 'साथियों से जुड़ें, अनुभव साझा करें और सहयोग करें' },
  'page.achievements.title': { en: 'Achievements', hi: 'उपलब्धियां' },
  'page.achievements.subtitle': { en: 'Track your progress and unlock rewards on your mental health journey', hi: 'अपनी प्रगति ट्रैक करें और इनाम पाएं' },
  'page.studentSpace.title': { en: 'Student Space', hi: 'विद्यार्थी स्पेस' },
  'page.studentSpace.subtitle': { en: 'Tools to study, connect, and grow', hi: 'पढ़ाई, जुड़ाव और विकास के उपकरण' },
  'page.soulSpace.title': { en: 'Soul Space', hi: 'सोल स्पेस' },
  'page.soulSpace.subtitle': { en: 'Meditation, music, and expressive tools', hi: 'ध्यान, संगीत और अभिव्यक्ति' },
  'page.escapeTension.title': { en: 'Escape Tension', hi: 'तनाव से राहत' },
  'page.escapeTension.subtitle': { en: 'Quick relief tools and safe distractions', hi: 'त्वरित राहत और सुरक्षित ध्यान-बंटाव' },
  'page.safety.title': { en: 'Safety & Personalization', hi: 'सुरक्षा व वैयक्तिकरण' },
  'page.safety.subtitle': { en: 'Stay safe with triggers and plans', hi: 'ट्रिगर्स और योजनाओं से सुरक्षित रहें' },
  'page.cognitive.title': { en: 'Cognitive Tools', hi: 'संज्ञानात्मक उपकरण' },
  'page.cognitive.subtitle': { en: 'Reframe thoughts and focus your mind', hi: 'विचारों को नया रूप दें और एकाग्रता बढ़ाएं' },
  'page.mindbody.title': { en: 'Mind–Body Support', hi: 'मन–शरीर सहायता' },
  'page.mindbody.subtitle': { en: 'Gentle movement and symptom logging', hi: 'हलचल और लक्षण लॉगिंग' },
  'page.sleep.title': { en: 'Sleep Support', hi: 'नींद सहायता' },
  'page.sleep.subtitle': { en: 'Track sleep, analyze dreams, calm nights', hi: 'नींद ट्रैक करें, सपनों का विश्लेषण करें' },
};

export function t(key: string, lang: SupportedLanguage): string {
  const entry = tDict[key];
  if (!entry) return key;
  return entry[lang] || entry['en'] || key;
}
