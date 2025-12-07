import React from 'react';
import { X, Sparkles, Video, FileText, CheckCircle, BookOpen, Circle, Video as VideoIcon } from 'lucide-react';
import { Course } from '../types';

export const Card = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-gray-200 ${className}`}>
    {children}
  </div>
);

export const ProgressBar = ({ progress, color = "bg-indigo-600" }: { progress: number, color?: string }) => (
  <div className="w-full bg-gray-200 rounded-full h-2.5">
    <div 
      className={`${color} h-2.5 rounded-full transition-all duration-500`} 
      style={{ width: `${progress}%` }}
    ></div>
  </div>
);

export const Button = ({ children, onClick, variant = 'primary', className = '', disabled = false }: { children: React.ReactNode, onClick?: React.MouseEventHandler<HTMLButtonElement>, variant?: 'primary' | 'secondary' | 'ghost', className?: string, disabled?: boolean }) => {
  const baseClasses = 'px-4 py-2 rounded-lg font-semibold text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed';
  const variants = {
    primary: 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm',
    secondary: 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50',
    ghost: 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'
  };
  return <button onClick={onClick} className={`${baseClasses} ${variants[variant]} ${className}`} disabled={disabled}>{children}</button>;
};

export const Toggle = ({ enabled, onToggle }: { enabled: boolean, onToggle: (val: boolean) => void }) => (
    <button 
      onClick={() => onToggle(!enabled)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
        enabled ? 'bg-indigo-600' : 'bg-gray-200'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          enabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );

export const Modal = ({ children, title, onClose }: { children: React.ReactNode, title: string, onClose: () => void }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <h3 className="font-bold text-gray-800 flex items-center gap-2"><Sparkles size={18} className="text-indigo-600"/>{title}</h3>
                <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={20}/></button>
            </div>
            <div className="p-6">{children}</div>
        </div>
    </div>
);

export function NavItem({ icon, text, active, onClick }: { icon: React.ReactNode, text: string, active: boolean, onClick: () => void }) {
    return (
      <button 
        onClick={onClick}
        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors
        ${active 
          ? 'bg-blue-600 text-white shadow-lg' 
          : 'text-slate-300 hover:bg-slate-800 hover:text-white'
        }`}
      >
        {icon}
        <span className="font-medium">{text}</span>
      </button>
    );
}
  
export function StatCard({ title, value, icon, color, onClick, subtitle }: { title: string, value: string, icon: React.ReactNode, color: string, onClick?: () => void, subtitle?: string }) {
    return (
      <div 
        onClick={onClick}
        className={`bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4 transition-all ${onClick ? 'cursor-pointer hover:shadow-md hover:scale-[1.02]' : ''}`}
      >
        <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${color}`}>
          {icon}
        </div>
        <div>
          <p className="text-sm text-gray-500 font-medium">{title}</p>
          <p className="text-2xl font-bold text-gray-800">{value}</p>
          {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
        </div>
      </div>
    );
}
  
interface CourseCardProps {
    course: Course;
    onClick: () => void;
}
  
export const CourseCard: React.FC<CourseCardProps> = ({ course, onClick }) => {
    return (
      <div 
        onClick={onClick}
        className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer group"
      >
        <div className="h-40 overflow-hidden relative">
          <img 
            src={course.image} 
            alt={course.title} 
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-gray-700">
            {course.category}
          </div>
        </div>
        <div className="p-5">
          <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-1">{course.title}</h3>
          <p className="text-sm text-gray-500 mb-4">{course.instructor}</p>
          
          <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
            <span>Completado</span>
            <span className="font-bold">{course.progress}%</span>
          </div>
          <ProgressBar progress={course.progress} />
        </div>
      </div>
    );
}

export const IconByType = ({ type }: { type: string }) => {
    switch(type) {
      case 'video': return <VideoIcon size={18} className="text-red-500" />;
      case 'pdf': return <FileText size={18} className="text-blue-500" />;
      case 'quiz': return <CheckCircle size={18} className="text-green-500" />;
      case 'assignment': return <BookOpen size={18} className="text-orange-500" />;
      case 'live': return <Video size={18} className="text-purple-500" />;
      default: return <Circle size={18} className="text-gray-400" />;
    }
};