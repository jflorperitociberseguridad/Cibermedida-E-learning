import React, { useState } from 'react';
import { Sparkles, Loader2, Lightbulb } from 'lucide-react';
import { MOCK_PROJECTS, MOCKED_PYTHON_CODE } from '../data/mock';
import { Project } from '../types';
import { generateGeminiText } from '../services/gemini';
// Corrected import casing for UI components
import { Card, Button, Modal } from '../components/ui';

export default function ProjectsView() {
    const [isOptimizerOpen, setIsOptimizerOpen] = useState(false);
    const [optimizationResult, setOptimizationResult] = useState('');
    const [isOptimizing, setIsOptimizing] = useState(false);

    const handleOptimizeClick = (project: Project) => {
        if (project.tool === 'python') {
            setOptimizationResult('');
            setIsOptimizerOpen(true);
        } else {
            alert(`La optimización con IA solo está disponible para proyectos de Python en este momento.`);
        }
    };
    
    const handleOptimizeCode = async () => {
        setIsOptimizing(true);
        const prompt = `Como un ingeniero de software senior experto en Python, analiza el siguiente script y proporciona sugerencias claras y concisas para mejorarlo. Enfócate en buenas prácticas (PEP 8), eficiencia, seguridad y manejo de errores. Formatea tu respuesta en Markdown, usando bloques de código para las sugerencias. \n\n\`\`\`python\n${MOCKED_PYTHON_CODE}\n\`\`\``;
        try {
            const result = await generateGeminiText(prompt, 'pro');
            setOptimizationResult(result);
        } catch (error) {
            setOptimizationResult("Hubo un error al optimizar el código.");
        } finally {
            setIsOptimizing(false);
        }
    };

    return (
      <>
        <div className="p-8 animate-in">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Proyectos</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MOCK_PROJECTS.map(p => (
                    <Card key={p.id} className="p-6 flex flex-col hover:shadow-lg transition-shadow">
                        <h2 className="font-bold text-lg text-gray-800">{p.name}</h2>
                        <div className="flex items-center gap-2 mt-2">
                           <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider ${p.status === 'active' ? 'bg-green-100 text-green-700' : p.status === 'paused' ? 'bg-gray-100 text-gray-600' : 'bg-red-100 text-red-700'}`}>{p.status}</span>
                           <span className="text-xs text-gray-500 capitalize">{p.tool}</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-4 flex-1">Tasa de éxito: <span className="font-semibold text-gray-800">{p.successRate}%</span></p>
                        <div className="mt-4 pt-4 border-t border-gray-100 flex gap-2">
                            <Button variant="secondary" className="flex-1">Administrar</Button>
                            <Button onClick={() => handleOptimizeClick(p)} variant="primary" className="flex-1" disabled={p.tool !== 'python'}>
                               <Sparkles size={16}/> Optimizar
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
        {isOptimizerOpen && (
            <Modal title="Optimizador de Código con IA" onClose={() => setIsOptimizerOpen(false)}>
                <div className="space-y-4">
                    <p className="text-sm text-gray-600">Analiza tu código Python para encontrar mejoras de rendimiento y buenas prácticas.</p>
                    <div className="prose">
                        <pre><code>{MOCKED_PYTHON_CODE}</code></pre>
                    </div>
                    {optimizationResult ? (
                        <Card className="p-4 bg-gray-50 max-h-64 overflow-y-auto">
                            <h4 className="font-bold text-gray-800 mb-2">Sugerencias de Optimización:</h4>
                            <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: optimizationResult.replace(/\n/g, '<br />') }} />
                        </Card>
                    ) : (
                         <Button onClick={handleOptimizeCode} disabled={isOptimizing} className="w-full">
                            {isOptimizing ? <Loader2 className="animate-spin" /> : <Lightbulb size={16} />}
                            {isOptimizing ? 'Analizando...' : 'Analizar Código'}
                        </Button>
                    )}
                </div>
            </Modal>
        )}
      </>
    );
}