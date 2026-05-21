export type Campus =
  | 'Mindanao State University Main Campus'
  | 'Mindanao State University–Iligan Institute of Technology'
  | 'Mindanao State University–General Santos'
  | 'Mindanao State University–Naawan'
  | 'Mindanao State University–Maguindanao'
  | 'Mindanao State University–Sulu'
  | 'Mindanao State University–Tawi-Tawi College of Technology and Oceanography'
  | 'Mindanao State University–Buug'
  | 'Mindanao State University–Lanao National College of Arts and Trades'
  | 'Mindanao State University–Maigo School of Arts and Trades'
  | 'Mindanao State University–Lanao del Norte Agricultural College'
  | 'Mindanao State University–Sindangan Extension'
  | 'Mindanao State University–Bataraza Extension';

export interface User {
  id: string;
  email: string;
  fullName: string;
  studentId: string;
  isVerified: boolean;
  campus: Campus;
  course: string;
  yearLevel: '1st Year' | '2nd Year' | '3rd Year' | '4th Year' | '5th Year' | 'Graduate';
  bio: string;
  avatar: string;
  role: 'student' | 'moderator' | 'admin';
  joinedDate: string;
}

export interface Comment {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  authorCampus: Campus;
  authorVerified: boolean;
  content: string;
  timestamp: string;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  authorCampus: Campus;
  authorVerified: boolean;
  content: string;
  image?: string;
  reactions: {
    like: number;
    heart: number;
    support: number;
  };
  userReactions: { [userId: string]: 'like' | 'heart' | 'support' };
  comments: Comment[];
  campus: Campus | 'All' | 'Cross-Campus';
  isAnnouncement: boolean;
  timestamp: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  timestamp: string;
  reaction?: string;
  replyTo?: string;
  isGroup: boolean;
  groupId?: string;
  recipientId?: string;
  image?: string;
}

export interface Group {
  id: string;
  name: string;
  campus: Campus | 'All Campuses';
  category: 'campus' | 'academic' | 'club' | 'interest';
  course?: string;
  description: string;
  memberCount: number;
  isJoined: boolean;
  image: string;
}

export interface Reviewer {
  id: string;
  title: string;
  description: string;
  course: string;
  subject: string;
  uploaderName: string;
  campus: Campus;
  fileType: 'pdf' | 'docx' | 'image' | 'xlsx';
  downloads: number;
  timestamp: string;
  fileUrl?: string;
}

export interface CampusEvent {
  id: string;
  title: string;
  description: string;
  organizer: string;
  campus: Campus | 'All Campuses';
  date: string;
  time: string;
  location: string;
  participantsCount: number;
  isJoined: boolean;
  category: 'academic' | 'cultural' | 'sports' | 'seminar';
}

export interface LostFoundItem {
  id: string;
  type: 'lost' | 'found';
  itemName: string;
  description: string;
  location: string;
  date: string;
  contactInfo: string;
  status: 'unresolved' | 'resolved';
  image?: string;
  reporterName: string;
  reporterCampus: Campus;
}

export interface MarketItem {
  id: string;
  title: string;
  description: string;
  price: number;
  category: 'books' | 'supplies' | 'gadgets' | 'clothing' | 'food' | 'other';
  condition: 'new' | 'like-new' | 'used';
  sellerName: string;
  sellerCampus: Campus;
  sellerId: string;
  contact: string;
  image?: string;
  status: 'available' | 'sold';
}

export interface SafetyReport {
  id: string;
  reporterName: string;
  reason: string;
  type: 'harassment' | 'scam' | 'spam' | 'other';
  reportedName: string;
  status: 'pending' | 'resolved';
  timestamp: string;
  contentSnapshot?: string;
}

export interface Notification {
  id: string;
  type: 'message' | 'reply' | 'reaction' | 'comment' | 'event' | 'verification' | 'safety' | 'system';
  title: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  link?: string;
}
