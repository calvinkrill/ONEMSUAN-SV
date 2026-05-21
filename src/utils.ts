import { Campus } from './types';

export interface CampusThemeDetails {
  id: string;
  name: Campus;
  primaryColor: string;
  bgColor: string;
  borderColor: string;
  textMuted: string;
  tagBg: string;
  tagText: string;
  accentColor: string;
  gradient: string;
  headerBanner: string;
  logoEmoji: string;
  motto: string;
}

// Custom campus styles mapping to satisfy:
// Feature 13: Campus Customization System - Every campus has unique themes, colors, logos, banners, and tags.
export const CAMPUS_THEMES: Record<Campus, CampusThemeDetails> = {
  'Mindanao State University Main Campus': {
    id: 'main',
    name: 'Mindanao State University Main Campus',
    primaryColor: 'bg-gradient-to-r from-[#7A0010] to-[#9E0C1B]', // Royal Maroon
    bgColor: 'bg-[#7A0010]/5',
    borderColor: 'border-[#7A0010]',
    textMuted: 'text-[#7A0010]',
    tagBg: 'bg-[#7A0010]/10',
    tagText: 'text-[#7A0010]',
    accentColor: 'text-[#D4AF37]', // Rich Gold
    gradient: 'from-[#7A0010] via-[#9E0C1B] to-[#D4AF37]',
    headerBanner: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000&auto=format&fit=crop&q=80',
    logoEmoji: '🏛️🔴🟡',
    motto: 'The Grand Main Campus, Center of Cultural Harmony',
  },
  'Mindanao State University–Iligan Institute of Technology': {
    id: 'iit',
    name: 'Mindanao State University–Iligan Institute of Technology',
    primaryColor: 'bg-stone-900', // Crimson Tech
    bgColor: 'bg-red-700/10',
    borderColor: 'border-red-700',
    textMuted: 'text-red-700',
    tagBg: 'bg-[#FDF2F2]',
    tagText: 'text-red-700',
    accentColor: 'text-red-600',
    gradient: 'from-stone-900 via-stone-850 to-red-700',
    headerBanner: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1000&auto=format&fit=crop&q=80',
    logoEmoji: '⚡🔬📡',
    motto: 'Center of International Engineering & Tech Innovation',
  },
  'Mindanao State University–General Santos': {
    id: 'gensan',
    name: 'Mindanao State University–General Santos',
    primaryColor: 'bg-[#0D47A1]', // Admiral Blue & Orange
    bgColor: 'bg-blue-50',
    borderColor: 'border-[#0D47A1]',
    textMuted: 'text-blue-700',
    tagBg: 'bg-blue-50',
    tagText: 'text-[#0D47A1]',
    accentColor: 'text-orange-500',
    gradient: 'from-[#0D47A1] via-[#1565C0] to-[#FF6D00]',
    headerBanner: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1000&auto=format&fit=crop&q=80',
    logoEmoji: '🌊🐟⛵',
    motto: 'The Premier Gateway of Excellence in SOCCSKSARGEN',
  },
  'Mindanao State University–Naawan': {
    id: 'naawan',
    name: 'Mindanao State University–Naawan',
    primaryColor: 'bg-[#00695C]', // Marine Teal
    bgColor: 'bg-teal-50',
    borderColor: 'border-teal-700',
    textMuted: 'text-teal-700',
    tagBg: 'bg-teal-50',
    tagText: 'text-teal-800',
    accentColor: 'text-cyan-400',
    gradient: 'from-[#004D40] via-[#00695C] to-[#4DB6AC]',
    headerBanner: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000&auto=format&fit=crop&q=80',
    logoEmoji: '🌊🐠🐚',
    motto: 'Pioneers in Sea-Lab Research, Hatchery & Fisheries Science',
  },
  'Mindanao State University–Maguindanao': {
    id: 'maguindanao',
    name: 'Mindanao State University–Maguindanao',
    primaryColor: 'bg-[#2E7D32]', // Rich Green
    bgColor: 'bg-green-50',
    borderColor: 'border-green-600',
    textMuted: 'text-green-700',
    tagBg: 'bg-green-50',
    tagText: 'text-green-800',
    accentColor: 'text-amber-500',
    gradient: 'from-[#1B5E20] via-[#2E7D32] to-[#81C784]',
    headerBanner: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1000&auto=format&fit=crop&q=80',
    logoEmoji: '🌿🌾🚜',
    motto: 'Beacon of Peace & Agricultural Productivity',
  },
  'Mindanao State University–Sulu': {
    id: 'sulu',
    name: 'Mindanao State University–Sulu',
    primaryColor: 'bg-[#EF6C00]', // Orange & Deep Emerald
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-600',
    textMuted: 'text-orange-700',
    tagBg: 'bg-orange-50',
    tagText: 'text-[#E65100]',
    accentColor: 'text-emerald-500',
    gradient: 'from-[#D84315] via-[#EF6C00] to-[#2E7D32]',
    headerBanner: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=1000&auto=format&fit=crop&q=80',
    logoEmoji: '🌟🌴🏰',
    motto: 'Cultivating Talents & Preserving Rich Lupah Sug Heritage',
  },
  'Mindanao State University–Tawi-Tawi College of Technology and Oceanography': {
    id: 'tawitawi',
    name: 'Mindanao State University–Tawi-Tawi College of Technology and Oceanography',
    primaryColor: 'bg-[#00838F]', // Sea Cyan & Sky Coral
    bgColor: 'bg-cyan-50',
    borderColor: 'border-cyan-600',
    textMuted: 'text-cyan-700',
    tagBg: 'bg-cyan-50',
    tagText: 'text-cyan-800',
    accentColor: 'text-rose-450',
    gradient: 'from-[#006064] via-[#00838F] to-[#26C6DA]',
    headerBanner: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1000&auto=format&fit=crop&q=80',
    logoEmoji: '🐬🏖️🧭',
    motto: 'The Southernmost Oceanography & Fishery Hub',
  },
  'Mindanao State University–Buug': {
    id: 'buug',
    name: 'Mindanao State University–Buug',
    primaryColor: 'bg-[#6A1B9A]', // Purple & Gold
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-600',
    textMuted: 'text-purple-700',
    tagBg: 'bg-purple-50',
    tagText: 'text-purple-800',
    accentColor: 'text-yellow-400',
    gradient: 'from-[#4A148C] via-[#6A1B9A] to-[#BA68C8]',
    headerBanner: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&auto=format&fit=crop&q=80',
    logoEmoji: '📖✏️🏆',
    motto: 'Rising Standard of Academic Competence in Sibugay',
  },
  'Mindanao State University–Lanao National College of Arts and Trades': {
    id: 'lnac',
    name: 'Mindanao State University–Lanao National College of Arts and Trades',
    primaryColor: 'bg-[#4E342E]', // Wood Brown & Amber
    bgColor: 'bg-amber-50/50',
    borderColor: 'border-[#4E342E]/80',
    textMuted: 'text-[#5D4037]',
    tagBg: 'bg-amber-50',
    tagText: 'text-amber-900',
    accentColor: 'text-amber-500',
    gradient: 'from-[#3E2723] via-[#4E342E] to-[#A1887F]',
    headerBanner: 'https://images.unsplash.com/photo-1455734729978-db1ae4f687fc?w=1000&auto=format&fit=crop&q=80',
    logoEmoji: '⚙️👷🔩',
    motto: 'Fostering Technological Competencies & Voc-Tech Excellence',
  },
  'Mindanao State University–Maigo School of Arts and Trades': {
    id: 'msat',
    name: 'Mindanao State University–Maigo School of Arts and Trades',
    primaryColor: 'bg-[#37474F]', // Blue Grey & Orange
    bgColor: 'bg-blue-slate-50',
    borderColor: 'border-slate-500',
    textMuted: 'text-slate-700',
    tagBg: 'bg-slate-100',
    tagText: 'text-slate-800',
    accentColor: 'text-orange-400',
    gradient: 'from-[#21272A] via-[#37474F] to-[#78909C]',
    headerBanner: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1000&auto=format&fit=crop&q=80',
    logoEmoji: '🛠️⚡🧱',
    motto: 'Laying the Foundations of Modern Craftsmanship',
  },
  'Mindanao State University–Lanao del Norte Agricultural College': {
    id: 'lnac-agri',
    name: 'Mindanao State University–Lanao del Norte Agricultural College',
    primaryColor: 'bg-[#33691E]', // Olive green
    bgColor: 'bg-lime-50',
    borderColor: 'border-lime-700',
    textMuted: 'text-lime-850',
    tagBg: 'bg-lime-50',
    tagText: 'text-lime-900',
    accentColor: 'text-yellow-400',
    gradient: 'from-[#1B5E20] via-[#33691E] to-[#689F38]',
    headerBanner: 'https://images.unsplash.com/photo-1500937386664-56d15943747d?w=1000&auto=format&fit=crop&q=80',
    logoEmoji: '🌱🐓🍎',
    motto: 'Nurturing Modern Farm Scientists & Agroecological Methods',
  },
  'Mindanao State University–Sindangan Extension': {
    id: 'sindangan',
    name: 'Mindanao State University–Sindangan Extension',
    primaryColor: 'bg-[#01579B]', // Sky blue
    bgColor: 'bg-sky-50',
    borderColor: 'border-sky-600',
    textMuted: 'text-sky-700',
    tagBg: 'bg-sky-50',
    tagText: 'text-sky-800',
    accentColor: 'text-yellow-300',
    gradient: 'from-[#006064] via-[#01579B] to-[#29B6F6]',
    headerBanner: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5c?w=1000&auto=format&fit=crop&q=80',
    logoEmoji: '🌟🎯🏝️',
    motto: 'Pioneering Higher Education Extensions in Zamboanga del Norte',
  },
  'Mindanao State University–Bataraza Extension': {
    id: 'bataraza',
    name: 'Mindanao State University–Bataraza Extension',
    primaryColor: 'bg-[#AA00FF]', // Royal purple
    bgColor: 'bg-purple-50',
    borderColor: 'border-fuchsia-600',
    textMuted: 'text-purple-800',
    tagBg: 'bg-purple-50',
    tagText: 'text-purple-900',
    accentColor: 'text-amber-300',
    gradient: 'from-[#4A00E0] via-[#8E2DE2] to-[#AA00FF]',
    headerBanner: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1000&auto=format&fit=crop&q=80',
    logoEmoji: '🌴⛰️🦜',
    motto: 'Connecting Ecological Integrity & Trans-Regional Education',
  },
};

// Feature 11: Campus Map & Navigation Coordinates
export interface CampusMapMarker {
  id: string;
  name: string;
  type: 'classroom' | 'office' | 'facilities' | 'landmark' | 'dining';
  description: string;
  building: string;
  facilitiesInside: string[];
  safePassage: boolean;
  x_percent: number;
  y_percent: number;
}

export const CAMPUS_MAPS_DATA: Record<string, { title: string; image: string; landmarks: CampusMapMarker[] }> = {
  main: {
    title: 'Mindanao State University - Main Campus (Marawi)',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80',
    landmarks: [
      { id: 'm1', name: 'King Faisal Mosque', type: 'landmark', description: 'Central religious edifice of cultural concord.', building: 'Faisal Plaza', facilitiesInside: ['Main prayer hall', 'Islamic library', 'Courtyard'], safePassage: true, x_percent: 45, y_percent: 25 },
      { id: 'm2', name: 'College of Engineering (COE) Building', type: 'classroom', description: 'Central instruction hub for engineering and software drafting programs.', building: 'COE Block Alpha', facilitiesInside: ['Lecture Rooms 201-209', 'Structural mechanics lab', 'Computer Center'], safePassage: true, x_percent: 30, y_percent: 50 },
      { id: 'm3', name: 'Grand State Gymnasium', type: 'facilities', description: 'Central sports arena hosting intramural meets.', building: 'Gymnasium Complex', facilitiesInside: ['Basketball arena', 'Badminton court', 'Athlete barracks'], safePassage: true, x_percent: 70, y_percent: 40 },
      { id: 'm4', name: 'University Cafeteria & Co-op', type: 'dining', description: 'Delicious Halal local native foods & fast hot chocolate.', building: 'General Services', facilitiesInside: ['Tiya Pinang Moro Eatery', 'Student co-op bookstore'], safePassage: true, x_percent: 55, y_percent: 70 },
      { id: 'm5', name: 'Office of Student Affairs', type: 'office', description: 'Primary hub for student IDs & verified badges.', building: 'Administration Hall', facilitiesInside: ['Counseling desk', 'Scholarship audit'], safePassage: true, x_percent: 45, y_percent: 80 },
    ],
  },
  iit: {
    title: 'Mindanao State University - Iligan Institute of Technology',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80',
    landmarks: [
      { id: 'i1', name: 'Center for Information Technology', type: 'classroom', description: 'Pristine computing facilities and servers.', building: 'SCS Building', facilitiesInside: ['Software Lab 304', 'Cloud research station'], safePassage: true, x_percent: 25, y_percent: 30 },
      { id: 'i2', name: 'Department of Student Affairs (DSA)', type: 'office', description: 'Management for student services & verifications.', building: 'DSA Ground Floor', facilitiesInside: ['Help desk', 'Organizations desk'], safePassage: true, x_percent: 50, y_percent: 60 },
      { id: 'i3', name: 'COET Laboratory Complex', type: 'facilities', description: 'Robotics and engineering prototype bays.', building: 'MechBlock', facilitiesInside: ['Pneumatics station', '3D printing room'], safePassage: true, x_percent: 75, y_percent: 45 },
    ],
  },
  gensan: {
    title: 'Mindanao State University - General Santos',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&auto=format&fit=crop&q=80',
    landmarks: [
      { id: 'g1', name: 'Gensan Administration Center', type: 'office', description: 'Unified hub of SOCCSKSARGEN student relations.', building: 'Admin Block', facilitiesInside: ['Scholarship desk', 'Registrar archive'], safePassage: true, x_percent: 40, y_percent: 30 },
      { id: 'g2', name: 'Marine Resources Aquarium', type: 'facilities', description: 'Fabulous oceanography research collection.', building: 'Fisheries Dept', facilitiesInside: ['Tuna breeding tanks', 'Plankton culture room'], safePassage: true, x_percent: 65, y_percent: 55 },
    ],
  },
};

// Feature 9: Campus Leaderboard mock listings (Helpful contributors, study champions, event participations)
export interface LeaderboardUser {
  rank: number;
  name: string;
  campus: Campus;
  avatar: string;
  points: number;
  badge: 'Study Guru' | 'Helpful Peer' | 'Event Champion' | 'Peace Advocate';
}

export const LEADERBOARD_DATA: LeaderboardUser[] = [
  { rank: 1, name: 'Reynaldo Cruz', campus: 'Mindanao State University–Iligan Institute of Technology', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80', points: 1480, badge: 'Study Guru' },
  { rank: 2, name: 'Fatima Alawi', campus: 'Mindanao State University Main Campus', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80', points: 1250, badge: 'Helpful Peer' },
  { rank: 3, name: 'Sarah Solaiman', campus: 'Mindanao State University–Naawan', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80', points: 940, badge: 'Event Champion' },
  { rank: 4, name: 'Ali Mangandang', campus: 'Mindanao State University–Maguindanao', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80', points: 810, badge: 'Peace Advocate' },
  { rank: 5, name: 'Princess Jamil', campus: 'Mindanao State University–Sulu', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', points: 760, badge: 'Helpful Peer' },
];

export function getCampusTheme(campus: Campus): CampusThemeDetails {
  const base = CAMPUS_THEMES[campus] || CAMPUS_THEMES['Mindanao State University Main Campus'];
  return {
    ...base,
    primaryColor: 'bg-gradient-to-r from-[#7A0010] to-[#9E0C1B]',
    bgColor: 'bg-[#7A0010]/5',
    borderColor: 'border-[#7A0010]',
    textMuted: 'text-[#7A0010]',
    tagBg: 'bg-[#7A0010]/10',
    tagText: 'text-[#7A0010]',
    accentColor: 'text-[#D4AF37]',
    gradient: 'from-[#7A0010] via-[#9E0C1B] to-[#D4AF37]',
  };
}
