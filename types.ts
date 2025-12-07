
export interface User {
  name: string;
  role: string;
  avatar: string;
  email: string;
  bio: string;
  skills: string[];
}

export interface CourseItem {
  id: string;
  type: 'video' | 'pdf' | 'quiz' | 'assignment';
  title: string;
  duration?: string;
  completed: boolean;
}

export interface Module {
  id: number;
  title: string;
  isOpen: boolean;
  items: CourseItem[];
}

export interface Course {
  id: number;
  title: string;
  instructor: string;
  progress: number;
  image: string;
  modules: Module[];
  // FIX: Added optional category property used in CourseCard
  category?: string;
}

export interface Grade {
    id: number;
    activity: string;
    module: string;
    score: number | null;
    maxScore: number;
    status: 'Completado' | 'Pendiente' | 'Bloqueado';
    date: string;
}

export interface Project {
  id: number;
  name: string;
  tool: 'python' | 'make' | 'zapier';
  status: 'active' | 'paused' | 'error';
  successRate: number;
  // FIX: Added missing executions property
  executions?: number;
}

export interface CommunityPost {
    id: number;
    author: {
        name: string;
        role: string;
        avatar: string;
    };
    time: string;
    content: string;
    likes: number;
    comments: number;
}

// FIX: Added missing Competency and Session types for CourseView
export interface CompetencyTask {
    id: number;
    name: string;
    completed: boolean;
}

export interface Competency {
    id: number;
    title: string;
    level: 'Principiante' | 'Intermedio' | 'Avanzado';
    progress: number;
    color: string;
    tasks: CompetencyTask[];
    projects: number;
}

export interface Session {
    id: number;
    title: string;
    status: 'upcoming' | 'past';
    month: string;
    day: string;
    time: string;
    duration: string;
    platform: string;
    date?: string; // Only for past sessions
}

export interface CalendarEvent {
  day: number;
  title: string;
  type: 'quiz' | 'assignment' | 'live' | 'google' | 'personal';
  time: string;
  notes: string;
}

export interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'alert';
}

// --- Communications Types ---

export interface ChatMessage {
  id: number;
  text: string;
  sender: 'me' | 'other';
  time: string;
}

export interface ChatConversation {
  id: number;
  name: string;
  role: string;
  avatar: string;
  online: boolean;
  unread: number;
  messages: ChatMessage[];
}

export interface Email {
  id: number;
  from: string;
  fromEmail: string;
  subject: string;
  preview: string;
  body: string;
  date: string;
  read: boolean;
  folder: 'inbox' | 'sent' | 'drafts';
  avatar: string;
}