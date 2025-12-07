import React, { useState } from 'react';
import { ChevronRight, ArrowRight, Video as VideoIcon, FileText, CheckCircle, BookOpen, BarChart3, Clock, TrendingUp, Award, Activity, PieChart, Download, CheckSquare, Check, Play, Layers, Plus, Star, AlertCircle, Calendar, Share2, Video, Clock as ClockIcon, CalendarPlus, PlayCircle, Lock, Megaphone, MessageCircle, FileBadge, Sparkles } from 'lucide-react';
// FIX: Added missing types 'Competency' and 'Session'
import { Course, Competency, Session } from '../types';
// Corrected import casing for UI components
import { StatCard, IconByType, ProgressBar } from '../components/ui';
// FIX: Added missing mock data imports
import { MOCK_COMPETENCIES, MOCK_SESSIONS, MOCK_REPORTS_DATA } from '../data/mock';
import AIChatAssistant from '../components/AIChatAssistant';
// FIX: Import chart components to resolve 'Cannot find name' errors.
import { SimpleLineChart, SimpleBarChart, SkillRadar } from '../components/Charts';

interface Props {
  selectedCourse: Course;
  courseTab: 'content' | 'reports';
  setCourseTab: (tab: 'content' | 'reports') => void;
  goToGrades: () => void;
  goToProjects: () => void;
  aiChatOpen: boolean;
  setAiChatOpen: (open: boolean) => void;
  toggleModule: (id: number) => void;
  toggleItemCompletion: (cId: number, mId: number, iId: string) => void;
}

export default function CourseView({ selectedCourse, courseTab, setCourseTab, goToGrades, goToProjects, aiChatOpen, setAiChatOpen, toggleModule, toggleItemCompletion }: Props) {
  const [courseSection, setCourseSection] = useState('general');
  const [reportTimeRange, setReportTimeRange] = useState<'weekly' | 'monthly' | 'all'>('weekly');
  const [reportMetric, setReportMetric] = useState<'time' | 'score'>('time');
  const [showMentorshipSchedule, setShowMentorshipSchedule] = useState<number | null>(null);

  const getChartData = () => {
    const data = MOCK_REPORTS_DATA[reportTimeRange];
    return data.labels.map((label, i) => ({ label, value: data.activity[i] }));
  };

  const getPerformanceData = () => {
      const data = MOCK_REPORTS_DATA[reportTimeRange];
      return ["Módulo 1", "Módulo 2", "Módulo 3"].map((m, i) => ({ label: m, value: data.modulePerformance[i] || 0 }));
  }

  const scrollToModule = (moduleId: number) => {
    const element = document.getElementById(`module-${moduleId}`);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleModuleClick = (moduleId: number) => {
    setCourseSection('syllabus');
    const module = selectedCourse.modules.find(m => m.id === moduleId);
    
    if (module && !module.isOpen) {
        toggleModule(moduleId);
        setTimeout(() => scrollToModule(moduleId), 300);
    } else {
        setTimeout(() => scrollToModule(moduleId), 100);
    }
  };

  return (
    <div className="animate-in fade-in duration-300 flex flex-col h-[calc(100vh-140px)]">
        <div className="bg-white border-b border-gray-2