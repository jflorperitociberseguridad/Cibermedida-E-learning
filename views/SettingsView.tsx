import React, { useState } from 'react';
import { User as UserIcon, Save, Wand2, Loader2 } from 'lucide-react';
import { User } from '../types';
import { generateGeminiText } from '../services/gemini';
// Corrected import casing for UI components
import { Card, Button } from '../components/ui';

export default function SettingsView({ user, setUser }: { user: User, setUser: (user: User) => void }) {
    const [bio, setBio] = useState(user.bio);
    const [name, setName] = useState(user.name);
    const [isGeneratingBio, setIsGeneratingBio] = useState(false);
    
    const handleGenerateBio = async () => {
        setIsGeneratingBio(true);
        const prompt = `Basado en estas habilidades: ${user.skills?.join(', ')}, escribe una biografía corta (2-3 frases), profesional y atractiva para un estudiante apasionado por la automatización y la inteligencia artificial.`;
        try {
          const generatedBio = await generateGeminiText(prompt, 'flash');
          setBio(generatedBio);
        } catch (error) {
          alert("Hubo un error al generar la biografía.");
        } finally {
          setIsGeneratingBio(false);
        }
    };

    const handleSaveChanges = () => {
        setUser({ ...user, name, bio });
        alert("¡Cambios guardados con éxito!");
    };

    return (
        <div className="p-8 animate-in max-w-3xl mx-auto">
             <h1 className="text-3xl font-bold text-gray-900 mb-6">Ajustes</h1>
             <div className="space-y-8">
                <Card className="p-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Perfil</h2>
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium text-gray-700">Nombre</label>
                                <input 
                                    type="text" 
                                    value={name} 
                                    onChange={(e) => setName(e.target.value)} 
                                    className="w-full mt-1 p-2 bg-gray-600 text-white border-none rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                                />
                            </div>
                             <div>
                                <label className="text-sm font-medium text-gray-700">Email</label>
                                <input 
                                    type="email" 
                                    value={user.email} 
                                    disabled 
                                    className="w-full mt-1 p-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500"
                                />
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <label className="text-sm font-medium text-gray-700">Biografía</label>
                                <Button onClick={handleGenerateBio} variant="ghost" className="text-xs" disabled={isGeneratingBio}>
                                    {isGeneratingBio ? <Loader2 className="animate-spin" size={14} /> : <Wand2 size={14}/>}
                                    {isGeneratingBio ? 'Generando...' : 'Autocompletar con IA'}
                                </Button>
                            </div>
                            <textarea 
                                value={bio} 
                                onChange={(e) => setBio(e.target.value)} 
                                rows={3} 
                                className="w-full p-2 bg-gray-600 text-white border-none rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                            />
                        </div>
                    </div>
                    <div className="mt-6 flex justify-end">
                        <Button onClick={handleSaveChanges} variant="primary"><Save size={16}/> Guardar Cambios</Button>
                    </div>
                </Card>
                 <Card className="p-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Seguridad</h2>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm font-medium text-gray-700">Contraseña Actual</label>
                            <input 
                                type="password" 
                                placeholder="••••••••" 
                                className="w-full mt-1 p-2 bg-gray-600 text-white border-none rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none placeholder-gray-400"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-700">Nueva Contraseña</label>
                            <input 
                                type="password" 
                                placeholder="••••••••" 
                                className="w-full mt-1 p-2 bg-gray-600 text-white border-none rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none placeholder-gray-400"
                            />
                        </div>
                     </div>
                     <div className="mt-6 flex justify-end">
                        <Button variant="secondary">Actualizar Contraseña</Button>
                    </div>
                </Card>
             </div>
        </div>
    );
};