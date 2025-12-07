import React, { useState } from 'react';
import { Lightbulb, Plus, ThumbsUp, MessageSquare, Repeat, Loader2, Sparkles } from 'lucide-react';
import { MOCK_COMMUNITY_POSTS } from '../data/mock';
import { generateGeminiText } from '../services/gemini';
// Corrected import casing for UI components
import { Card, Button, Modal } from '../components/ui';

export default function CommunityView() {
    const [isIdeaModalOpen, setIsIdeaModalOpen] = useState(false);
    const [ideaTopic, setIdeaTopic] = useState('');
    const [generatedIdeas, setGeneratedIdeas] = useState<string[]>([]);
    const [isGeneratingIdeas, setIsGeneratingIdeas] = useState(false);

    const handleGenerateIdeas = async () => {
        if(!ideaTopic.trim()) return;
        setIsGeneratingIdeas(true);
        const prompt = `Actúa como un dinamizador de comunidades de aprendizaje online. Genera 3 ideas de publicaciones de foro interesantes y que inviten a la participación sobre el tema "${ideaTopic}". Cada idea debe estar en una línea, separadas por "||".`;
        try {
            const result = await generateGeminiText(prompt, 'flash');
            setGeneratedIdeas(result.split('||').filter(Boolean).map(idea => idea.trim()));
        } catch (error) {
            alert("Error al generar ideas.");
        } finally {
            setIsGeneratingIdeas(false);
        }
    };

     return (
        <>
            <div className="p-8 animate-in max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-900">Comunidad</h1>
                    <div className="flex gap-2">
                        <Button onClick={() => setIsIdeaModalOpen(true)} variant="secondary"><Lightbulb size={16}/> Generador de Ideas</Button>
                        <Button variant="primary"><Plus size={16}/> Nueva Publicación</Button>
                    </div>
                </div>
                <div className="space-y-6">
                    {MOCK_COMMUNITY_POSTS.map(post => (
                        <Card key={post.id} className="p-6 hover:shadow-lg transition-shadow">
                            <div className="flex items-start gap-4">
                                <img src={post.author.avatar} className="w-10 h-10 rounded-full" alt={post.author.name} />
                                <div>
                                    <p className="font-semibold text-gray-800">{post.author.name} <span className="text-gray-500 font-normal text-sm">· {post.time}</span></p>
                                    <p className="text-sm text-gray-500">{post.author.role}</p>
                                </div>
                            </div>
                            <p className="mt-4 text-gray-700">{post.content}</p>
                            <div className="flex gap-6 mt-4 pt-4 border-t border-gray-100 text-sm text-gray-500">
                               <button className="flex items-center gap-1.5 hover:text-indigo-600 transition-colors"><ThumbsUp size={16}/> {post.likes} Likes</button>
                               <button className="flex items-center gap-1.5 hover:text-indigo-600 transition-colors"><MessageSquare size={16}/> {post.comments} Comentarios</button>
                               <button className="flex items-center gap-1.5 hover:text-indigo-600 transition-colors"><Repeat size={16}/> Compartir</button>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
            {isIdeaModalOpen && (
                <Modal title="Generador de Ideas para Publicaciones" onClose={() => setIsIdeaModalOpen(false)}>
                    <div className="space-y-4">
                        <p className="text-sm text-gray-600">¿No sabes sobre qué escribir? Introduce un tema y la IA te dará algunas ideas para iniciar una conversación.</p>
                        <div>
                            <label className="text-sm font-medium text-gray-700">Tema</label>
                            <input type="text" value={ideaTopic} onChange={(e) => setIdeaTopic(e.target.value)} placeholder="Ej: Webhooks, Python, APIs..." className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"/>
                        </div>
                        <Button onClick={handleGenerateIdeas} disabled={isGeneratingIdeas} className="w-full">
                            {isGeneratingIdeas ? <Loader2 className="animate-spin" /> : <Sparkles size={16}/>}
                            {isGeneratingIdeas ? 'Generando...' : 'Generar Ideas'}
                        </Button>
                        {generatedIdeas.length > 0 && (
                            <div className="pt-4 border-t">
                                <h4 className="font-bold text-gray-800 mb-2">Aquí tienes algunas ideas:</h4>
                                <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700">
                                    {generatedIdeas.map((idea, i) => <li key={i}>{idea}</li>)}
                                </ul>
                            </div>
                        )}
                    </div>
                </Modal>
            )}
        </>
    );
}