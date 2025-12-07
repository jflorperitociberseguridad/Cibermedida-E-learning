import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, X, Loader2, Send, BrainCircuit } from 'lucide-react';
import { Course } from '../types';
import { createGeminiChat } from '../services/gemini';
import { Chat } from '@google/genai';
import { Toggle } from './ui';

interface Props {
  contextCourse: Course;
  isOpen: boolean;
  onClose: () => void;
}

const AIChatAssistant: React.FC<Props> = ({ contextCourse, isOpen, onClose }) => {
  const [messages, setMessages] = useState<{ role: 'model' | 'user', text: string }[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isThinkingMode, setIsThinkingMode] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatSessionRef = useRef<Chat | null>(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });

  useEffect(() => {
    if (isOpen) {
      const systemPrompt = `Eres un tutor de IA experto en el curso "${contextCourse.title}". Tu especialidad es la Automatización (Zapier, Make, Python). Asiste al estudiante exclusivamente con preguntas relacionadas a los contenidos del curso, que incluyen los siguientes módulos: ${contextCourse.modules.map(m => m.title).join(', ')}. Responde de manera técnica pero accesible. Si piden código, usa Python. Si piden flujos, describe los nodos de Make/Zapier. No respondas preguntas fuera del temario del curso.`;
      
      chatSessionRef.current = createGeminiChat(systemPrompt, isThinkingMode ? 'pro' : 'flash');

      // Reset messages and provide context-aware greeting
      let initialMessage = '';
      if (isThinkingMode) {
          initialMessage = `🧠 **Modo Pensamiento Profundo Activado.** Estoy usando un modelo más avanzado para ayudarte con el curso **${contextCourse.title}**. ¿Necesitas que analice un flujo de trabajo complejo o genere un script avanzado?`;
      } else {
          initialMessage = `¡Hola! Estoy aquí para ayudarte con el curso de **${contextCourse.title}**. ⚡ ¿Quieres que te ayude a crear un escenario en Make o depurar un script?`;
      }
      setMessages([{ role: 'model', text: initialMessage }]);
    }
  }, [isOpen, contextCourse, isThinkingMode]);

  useEffect(() => scrollToBottom(), [messages]);

  const handleSendMessage = async () => {
    if (!inputText.trim() || !chatSessionRef.current) return;
    const userMessageText = inputText;
    setMessages(prev => [...prev, { role: 'user', text: userMessageText }]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await chatSessionRef.current.sendMessage({ message: userMessageText });
      const responseText = response.text || "No se pudo obtener una respuesta.";
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Lo siento, hubo un error de conexión." }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-24 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col z-50 animate-in slide-in-from-bottom-5 duration-300 overflow-hidden font-sans">
      <div className="bg-indigo-600 p-4 text-white flex justify-between items-center">
        <div className="flex items-center gap-2"><Sparkles size={18} className="text-yellow-300" /><span className="font-bold">Tutor IA Auto</span></div>
        <div className="flex items-center gap-3">
            <div className="flex items-center gap-2" title="Activa el modo de pensamiento profundo para consultas complejas. La conversación se reiniciará.">
                <label className="flex items-center gap-2 cursor-pointer">
                  <BrainCircuit size={18} className={`transition-colors duration-300 ${isThinkingMode ? 'text-yellow-300 animate-pulse' : 'text-indigo-300'}`} />
                  <Toggle enabled={isThinkingMode} onToggle={setIsThinkingMode} />
                </label>
            </div>
            <button onClick={onClose} className="hover:bg-indigo-700 p-1 rounded transition-colors"><X size={18} /></button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none'}`}>
              {msg.text.split('\n').map((line, i) => <p key={i} className="mb-1 last:mb-0">{line}</p>)}
            </div>
          </div>
        ))}
        {isLoading && <div className="flex justify-start"><div className="bg-white p-3 rounded-2xl rounded-bl-none border border-gray-100 shadow-sm flex items-center gap-2 text-sm text-gray-500"><Loader2 className="animate-spin" size={14} /><span>Analizando flujo...</span></div></div>}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
        <input type="text" value={inputText} onChange={(e) => setInputText(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()} placeholder="Pregunta sobre tu automatización..." className="flex-1 bg-gray-100 text-gray-800 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 border-none" />
        <button onClick={handleSendMessage} disabled={isLoading || !inputText.trim()} className="p-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"><Send size={18} /></button>
      </div>
    </div>
  );
};

export default AIChatAssistant;