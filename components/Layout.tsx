
import React, { useState, useRef, useEffect } from 'react';
import { LayoutDashboard, BookCopy, FolderKanban, Users, Settings, LogOut, Search, Bell, ChevronDown, Calendar, Video, X, Check, Trash2, Mail } from 'lucide-react';
import { User, Notification } from '../types';

export const Sidebar = ({ activeView, setActiveView, onLogout }: { activeView: string, setActiveView: (view: string) => void, onLogout: () => void }) => {
  const navItems = [
    { id: 'dashboard', icon: <LayoutDashboard size={20} />, text: 'Dashboard' },
    { id: 'learning', icon: <BookCopy size={20} />, text: 'Mi Aprendizaje' },
    { id: 'projects', icon: <FolderKanban size={20} />, text: 'Proyectos' },
    { id: 'community', icon: <Users size={20} />, text: 'Comunidad' },
    { id: 'calendar', icon: <Calendar size={20} />, text: 'Calendario' },
    { id: 'communications', icon: <Mail size={20} />, text: 'Comunicaciones' },
  ];
  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white text-lg">C</div>
        <h1 className="text-xl font-bold text-white">Cibermedida</h1>
      </div>
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map(item => (
          <a key={item.id} href="#" onClick={(e) => { e.preventDefault(); setActiveView(item.id); }} className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors ${activeView === item.id ? 'bg-slate-800 text-white font-semibold' : 'hover:bg-slate-800'}`}>
            {item.icon}<span>{item.text}</span>
          </a>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-800">
        <a href="#" onClick={(e) => { e.preventDefault(); setActiveView('settings'); }} className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors ${activeView === 'settings' ? 'bg-slate-800 text-white font-semibold' : 'hover:bg-slate-800'}`}><Settings size={20} /><span>Ajustes</span></a>
        <a href="#" onClick={(e) => { e.preventDefault(); onLogout(); }} className="flex items-center gap-3 px-4 py-2.5 mt-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-red-500"><LogOut size={20} /><span>Cerrar Sesión</span></a>
      </div>
    </aside>
  );
};

interface HeaderProps {
  user: User;
  onVideoCallClick: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  notifications: Notification[];
  onMarkAsRead: (id?: number) => void;
  onDeleteNotification: (id: number) => void;
}

export const Header = ({ user, onVideoCallClick, searchQuery, setSearchQuery, notifications, onMarkAsRead, onDeleteNotification }: HeaderProps) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="h-20 bg-white/80 backdrop-blur-sm border-b border-gray-200 flex items-center justify-between px-8 shrink-0 z-40 relative">
      <div className="relative w-96">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-900 pointer-events-none" />
        <input 
          type="text" 
          placeholder="Buscar cursos, proyectos, o en la comunidad..." 
          className="w-full pl-11 pr-10 py-2.5 bg-slate-100 rounded-full text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X size={16} />
          </button>
        )}
      </div>
      <div className="flex items-center gap-6">
        <button onClick={onVideoCallClick} className="text-gray-500 hover:text-gray-900"><Video size={22} /></button>
        
        {/* Notification Area */}
        <div className="relative" ref={notificationRef}>
          <button 
            onClick={() => setShowNotifications(!showNotifications)} 
            className="text-gray-500 hover:text-gray-900 relative p-1 rounded-full hover:bg-gray-100 transition-colors"
          >
            <Bell size={22} />
            {unreadCount > 0 && <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 animate-in fade-in slide-in-from-top-2 overflow-hidden z-50">
              <div className="p-3 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <h3 className="font-semibold text-gray-900 text-sm">Notificaciones</h3>
                {unreadCount > 0 && (
                  <button onClick={() => onMarkAsRead()} className="text-xs text-indigo-600 hover:text-indigo-700 font-medium">
                    Marcar todo leído
                  </button>
                )}
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center text-gray-500 text-sm">
                    <Bell size={24} className="mx-auto mb-2 opacity-20" />
                    No tienes notificaciones
                  </div>
                ) : (
                  notifications.map(notif => (
                    <div 
                      key={notif.id} 
                      className={`p-3 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors group relative ${notif.read ? 'opacity-60 bg-gray-50/30' : 'bg-white'}`}
                      onClick={() => onMarkAsRead(notif.id)}
                    >
                      <div className="flex justify-between items-start gap-3">
                         <div className="flex-1">
                            <h4 className={`text-sm ${notif.read ? 'font-medium text-gray-700' : 'font-bold text-gray-900'}`}>{notif.title}</h4>
                            <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{notif.message}</p>
                            <span className="text-[10px] text-gray-400 mt-1 block">{notif.time}</span>
                         </div>
                         <button 
                            onClick={(e) => { e.stopPropagation(); onDeleteNotification(notif.id); }}
                            className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                            title="Eliminar"
                         >
                            <Trash2 size={14} />
                         </button>
                      </div>
                      {!notif.read && <div className="absolute left-0 top-3 w-1 h-8 bg-indigo-500 rounded-r"></div>}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <img src={user.avatar} alt="User" className="w-10 h-10 rounded-full object-cover" />
          <div>
            <p className="font-semibold text-sm text-gray-800">{user.name}</p>
            <p className="text-xs text-gray-500">{user.role}</p>
          </div>
          <ChevronDown size={16} className="text-gray-400" />
        </div>
      </div>
    </header>
  );
};