import React, { useState } from 'react';
import { X, CalendarDays, Globe, Loader2, Plus, Video, FileText, CheckCircle, BookOpen, Circle } from 'lucide-react';
import { MOCK_CALENDAR_EVENTS } from '../data/mock';
import { CalendarEvent } from '../types';
// Corrected import casing for UI components
import { Card, Button } from '../components/ui';

export default function CalendarView() {
    const [events, setEvents] = useState<CalendarEvent[]>(MOCK_CALENDAR_EVENTS);
    const [isSyncing, setIsSyncing] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDay, setSelectedDay] = useState<number | null>(null);
    const [newEvent, setNewEvent] = useState({ title: '', type: 'personal' as CalendarEvent['type'], time: '09:00', notes: '' });

    const handleSync = () => {
        setIsSyncing(true);
        setTimeout(() => {
            const newGoogleEvents: CalendarEvent[] = [
                { day: 5, title: 'Reunión Google Meet', type: 'google', time: '10:00', notes: 'Sync desde Google' },
                { day: 18, title: 'Entrega Final Proyecto', type: 'google', time: '23:59', notes: 'Recordatorio automático' }
            ];
            setEvents(prev => [...prev, ...newGoogleEvents]);
            setIsSyncing(false);
            alert("Sincronización con Google Calendar completada.");
        }, 1500);
    };

    const openEventModal = (day: number) => {
        setSelectedDay(day);
        setIsModalOpen(true);
    };

    const handleSaveEvent = () => {
        if (!newEvent.title || !selectedDay) return;
        setEvents([...events, { ...newEvent, day: selectedDay }]);
        setIsModalOpen(false);
        setNewEvent({ title: '', type: 'personal', time: '09:00', notes: '' });
    };
    
    const getEventStyle = (type: CalendarEvent['type']) => {
        switch(type) {
            case 'quiz': return 'bg-green-50 border-l-green-500 text-green-700';
            case 'assignment': return 'bg-orange-50 border-l-orange-500 text-orange-700';
            case 'live': return 'bg-blue-50 border-l-blue-500 text-blue-700';
            case 'google': return 'bg-red-50 border-l-red-500 text-red-700';
            case 'personal': return 'bg-purple-50 border-l-purple-500 text-purple-700';
            default: return 'bg-gray-50 border-l-gray-500 text-gray-700';
        }
    };

    return (
        <>
            <div className="p-8 animate-in">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Calendario Académico</h1>
                        <p className="text-gray-500">Noviembre 2025</p>
                    </div>
                    <Button onClick={handleSync} disabled={isSyncing}>
                        {isSyncing ? <Loader2 className="animate-spin" /> : <Globe size={16} />}
                        {isSyncing ? 'Sincronizando...' : 'Sincronizar con Google'}
                    </Button>
                </div>

                <Card className="overflow-hidden">
                    <div className="grid grid-cols-7 border-b bg-gray-50/70">
                        {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map(day => (
                            <div key={day} className="py-3 text-center text-sm font-semibold text-gray-600">{day}</div>
                        ))}
                    </div>
                    <div className="grid grid-cols-7 h-[calc(100vh-20rem)]">
                        {Array.from({ length: 30 }).map((_, i) => {
                            const day = i + 1;
                            const dayEvents = events.filter(e => e.day === day);
                            return (
                                <div key={day} onClick={() => openEventModal(day)} className="min-h-[120px] border-b border-r p-2 relative hover:bg-gray-50/50 transition-colors cursor-pointer group">
                                    <span className="text-sm font-medium text-gray-500 group-hover:text-indigo-600">{day}</span>
                                    <div className="space-y-1 mt-1">
                                        {dayEvents.map((event, idx) => (
                                            <div key={idx} className={`text-[11px] p-1.5 rounded border-l-2 truncate font-medium ${getEventStyle(event.type)}`} title={event.notes}>
                                                <span className="opacity-75 mr-1">{event.time}</span>
                                                {event.title}
                                            </div>
                                        ))}
                                    </div>
                                    <button className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-indigo-600">
                                        <Plus size={16} />
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </Card>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
                    <Card className="w-full max-w-md p-0">
                        <div className="px-6 py-4 border-b flex justify-between items-center bg-gray-50">
                            <h3 className="font-bold text-gray-800 flex items-center gap-2"><CalendarDays size={18} className="text-indigo-600" /> Nuevo Evento para Noviembre {selectedDay}</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Asunto</label>
                                <input type="text" autoFocus value={newEvent.title} onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg" placeholder="Ej: Estudiar para el Quiz" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Tipo</label>
                                    <select value={newEvent.type} onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value as CalendarEvent['type'] })} className="w-full p-2 border border-gray-300 rounded-lg bg-white">
                                        <option value="personal">Personal</option>
                                        <option value="quiz">Examen/Quiz</option>
                                        <option value="assignment">Tarea</option>
                                        <option value="live">Clase en Vivo</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Hora</label>
                                    <input type="time" value={newEvent.time} onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })} className="w-full p-2 border border-gray-300 rounded-lg" />
                                </div>
                            </div>
                            <Button onClick={handleSaveEvent} variant="primary" className="w-full">Guardar Evento</Button>
                        </div>
                    </Card>
                </div>
            )}
        </>
    );
}