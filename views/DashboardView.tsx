import React, { useState, useEffect } from 'react';
import { Sparkles, Loader2, ArrowRight, Clock, FolderKanban } from 'lucide-react';
import { MOCK_GRADES, MOCK_PROJECTS } from '../data/mock';
import { generateGeminiText } from '../services/gemini';
import { Card, ProgressBar, Button } from '../components/ui';
import { Course } from '../types';

export default function DashboardView({ userName, onNavigate, course }: { userName: string, onNavigate: (view: string) => void, course: Course }) {
  const [nextSteps, setNextSteps] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchNextSteps = async () => {
      setIsLoading(true);
      const prompt = `Como asesor académico de IA para el estudiante ${userName}, analiza su estado y genera 3 "próximos pasos" claros y accionables. Sé conciso y motivador.
      - Curso: ${course.title}
      - Progreso: ${course.progress}%
      - Calificaciones: ${JSON.stringify(MOCK_GRADES.slice(0,2))}
      - Proyectos: ${JSON.stringify(MOCK_PROJECTS.map(p => ({name: p.name, status: p.status})))}
      Genera solo una lista de 3 items, cada uno en una nueva línea, empezando con un emoji relevante.`;

      try {
        const result = await generateGeminiText(prompt, 'pro');
        setNextSteps(result.split('\n').filter(Boolean));
      } catch (error) {
        console.error("Failed to generate next steps:", error);
        setNextSteps(["✅ Revisa el último módulo.", "🗓️ Prepara el próximo quiz.", "💡 Contacta a tu tutor si tienes dudas."]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchNextSteps();
  }, [course, userName]);

  return (
    <div className="p-8 space-y-8 animate-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">¡Bienvenido de nuevo, {userName.split(' ')[0]}! 👋</h1>
        <p className="text-gray-500 mt-1">Vamos a seguir construyendo el futuro, una automatización a la vez.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="p-6">
            <h2 className="font-bold text-lg text-gray-800 flex items-center gap-2 mb-4"><Sparkles className="text-indigo-500" /> Tus Próximos Pasos</h2>
            {isLoading ? <div className="flex items-center justify-center h-24"><Loader2 className="animate-spin text-indigo-500" /></div> :
              <ul className="space-y-3">
                {nextSteps.map((step, i) => <li key={i} className="flex items-center gap-3 text-sm font-medium text-gray-700">{step}</li>)}
              </ul>
            }
          </Card>
          <Card>
            <div className="p-6">
              <h2 className="font-bold text-lg text-gray-800 mb-4">Continuar Aprendiendo</h2>
              <div className="flex gap-6 items-center">
                <img src={course.image} alt={course.title} className="w-48 h-28 object-cover rounded-lg shrink-0" />
                <div>
                  <h3 className="font-bold text-gray-900">{course.title}</h3>
                  <p className="text-sm text-gray-500 mb-3">{course.instructor}</p>
                  <ProgressBar progress={course.progress} />
                  <p className="text-xs text-gray-500 mt-1">{course.progress}% completado</p>
                </div>
              </div>
            </div>
            <div className="border-t border-gray-200 bg-gray-50/50 px-6 py-4">
              <Button onClick={() => onNavigate('learning')} variant="primary" className="w-full">
                <span>Ir al curso</span><ArrowRight size={16} />
              </Button>
            </div>
          </Card>
        </div>
        <div className="space-y-8">
          <Card className="p-6">
            <h2 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2"><Clock /> Próximas Entregas</h2>
            <ul className="space-y-3 text-sm">
                {MOCK_GRADES.filter(g => g.status === 'Pendiente').map(g => (
                    <li key={g.id} className="flex justify-between items-center"><span className="font-medium text-gray-700">{g.activity}</span><span className="text-xs font-semibold text-orange-600 bg-orange-100 px-2 py-0.5 rounded-full">{g.date}</span></li>
                ))}
            </ul>
          </Card>
          <Card className="p-6">
            <h2 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2"><FolderKanban /> Proyectos Activos</h2>
            <ul className="space-y-3 text-sm">
                {MOCK_PROJECTS.filter(p => p.status === 'active').map(p => (
                    <li key={p.id} className="flex items-center gap-2.5"><div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div><span className="font-medium text-gray-700">{p.name}</span></li>
                ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}