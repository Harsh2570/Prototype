export interface User {
  id: string;
  type: 'anonymous' | 'verified' | 'organisation';
  email?: string;
  name?: string;
  orgName?: string;
  streak: number;
  achievements: string[];
  joinedDate: string;
}

export interface MoodEntry {
  id: string;
  date: string;
  mood: number;
  note?: string;
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: string;
}

export interface KnowledgeCard {
  id: string;
  title: string;
  content: string;
  fullContent?: string;
  language: 'en' | 'hi';
  category: string;
  tags: string[];
}

export interface ForumPost {
  id: string;
  author: string;
  title: string;
  content: string;
  category: string;
  upvotes: number;
  replies: ForumReply[];
  timestamp: string;
  isAnonymous: boolean;
}

export interface ForumReply {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  upvotes: number;
}

export interface Appointment {
  id: string;
  counselor: string;
  date: string;
  time: string;
  type: 'individual' | 'group';
  status: 'scheduled' | 'completed' | 'cancelled';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface Habit {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  streak: number;
}

export type PetType = 'dog' | 'cat';
export type PetStage = 'baby' | 'teen' | 'adult';

export interface VirtualPet {
  type: PetType;
  name: string;
  stage: PetStage;
}

export interface Resource {
  id: string;
  title: string;
  type: 'article' | 'video' | 'exercise';
  content: string;
  duration?: string;
  category: string;
  bookmarked: boolean;
}