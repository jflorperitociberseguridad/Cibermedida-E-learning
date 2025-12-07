
import React, { useState } from 'react';
import { MOCK_USER, INITIAL_COURSES, INITIAL_NOTIFICATIONS } from './data/mock';
import { User, Course, Notification } from './types';
import LoginScreen from './components/LoginScreen';
import { Sidebar, Header } from './components/Layout';
import DashboardView from './views/DashboardView';
import LearningView from './views/LearningView';
import ProjectsView from './views/ProjectsView';
import CommunityView from './views/CommunityView';
import SettingsView from './views/SettingsView';
import CalendarView from './views/CalendarView';
import VideoConferenceView from './components/VideoConferenceView';
import SearchView from './views/SearchView';
import CommunicationsView from './views/CommunicationsView';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState(MOCK_USER.name);
  const [activeView, setActiveView] = useState('dashboard');
  const [user, setUser] = useState<User>(MOCK_USER);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);

  const handleLogin = (name: string) => {
    const newName = name.trim() || MOCK_USER.name;
    setUserName(newName);
    setUser(prev => ({ ...prev, name: newName }));
    setIsLoggedIn(true);
    setActiveView('dashboard');
  };

  const handleLogout = () => setIsLoggedIn(false);

  const handleNavigateTo = (view: string) => {
    setActiveView(view);
    setSearchQuery(''); // Clear search to show the view
  };

  const handleToggleItemCompletion = (courseId: number, moduleId: number, itemId: string) => {
    setCourses(prevCourses => {
      return prevCourses.map(course => {
        if (course.id !== courseId) return course;

        let totalItems = 0;
        let completedItems = 0;

        const updatedModules = course.modules.map(module => {
            const currentModuleItems = module.items.map(item => {
                totalItems++;
                // If it's the item we're toggling
                if (module.id === moduleId && item.id === itemId) {
                    if (!item.completed) completedItems++; // it's now complete
                    return { ...item, completed: !item.completed };
                }
                // For all other items
                if (item.completed) completedItems++;
                return item;
            });
            return { ...module, items: currentModuleItems };
        });

        const newProgress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
        
        return { ...course, modules: updatedModules, progress: newProgress };
      });
    });
  };

  const handleMarkAsRead = (id?: number) => {
    if (id) {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    } else {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    }
  };

  const handleDeleteNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  if (!isLoggedIn) {
    return <LoginScreen onLoginSuccess={handleLogin} />;
  }

  const renderView = () => {
    if (searchQuery.trim()) {
      return <SearchView searchQuery={searchQuery} onNavigate={handleNavigateTo} />;
    }

    const course = courses[0];

    switch (activeView) {
      case 'dashboard': return <DashboardView userName={userName} onNavigate={setActiveView} course={course} />;
      case 'learning': return <LearningView course={course} onToggleItemCompletion={handleToggleItemCompletion} />;
      case 'projects': return <ProjectsView />;
      case 'community': return <CommunityView />;
      case 'calendar': return <CalendarView />;
      case 'settings': return <SettingsView user={user} setUser={setUser} />;
      case 'communications': return <CommunicationsView />;
      default: return <DashboardView userName={userName} onNavigate={setActiveView} course={course} />;
    }
  };

  return (
    <div className="flex h-full bg-slate-100">
      <Sidebar activeView={activeView} setActiveView={setActiveView} onLogout={handleLogout} />
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <Header 
          user={user} 
          onVideoCallClick={() => setIsVideoOpen(true)}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          notifications={notifications}
          onMarkAsRead={handleMarkAsRead}
          onDeleteNotification={handleDeleteNotification}
        />
        <div className="flex-1 overflow-y-auto no-scrollbar">
          {renderView()}
        </div>
      </main>
      {isVideoOpen && <VideoConferenceView onClose={() => setIsVideoOpen(false)} />}
    </div>
  );
}