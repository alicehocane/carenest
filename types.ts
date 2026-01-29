
export enum UserRole {
  SENIOR = 'senior',
  FAMILY = 'family',
  STAFF = 'staff'
}

export enum AppTab {
  HOME = 'home',
  COMMUNITY = 'community',
  SCHEDULE = 'schedule',
  HELP = 'help',
  RESIDENTS = 'residents',
  ALERTS = 'alerts',
  PHOTOS = 'photos',
  MOMENT = 'moment',
  GAMES = 'games',
  WELLNESS = 'wellness',
  MESSAGES = 'messages',
  STAFF_ANNOUNCE = 'staff_announce',
  STAFF_EVENTS = 'staff_events',
  STAFF_WELLNESS = 'staff_wellness',
  STAFF_ALERTS = 'staff_alerts',
  PRIVACY = 'privacy'
}

export interface EventItem {
  id: string;
  time: string;
  title: string;
  location: string;
  type: 'meal' | 'activity' | 'medical';
  joined?: boolean;
}

export interface FeedPost {
  id: string;
  author: string;
  content: string;
  image?: string;
  date: string;
  type: 'announcement' | 'family' | 'photo';
}

export interface Message {
  role: 'user' | 'model' | 'staff';
  text: string;
  timestamp: Date;
}
