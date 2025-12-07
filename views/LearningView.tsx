import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, ChevronDown, CheckCircle, Bot, Send, Loader2, BrainCircuit, BookCopy, FileText, Video, ArrowLeft, UploadCloud, AlertCircle } from 'lucide-react';
import { createGeminiChat } from '../services/gemini';
import { Chat } from '@google/genai';
import { Toggle, Button, Card } from '../components/ui';
import { CourseItem, Course } from '../types';

const IconByType = ({ type }: { type: CourseItem['type'] }) => {
    switch(type) {
        case 'video': return <Video size={18} className="text-red-500" />;
        case 'pdf': return <FileText size={18} className="text-blue-500" />;
        case 'quiz': return <CheckCircle size={18} className="text-green-500" />;
        case 'assignment': return <BookCopy size={18} className="text-orange-500" />;
        default: return <FileText size={18} className="text-gray-400" />;
    }
};

interface SyllabusTabProps {
    course: Course;
    onToggleItemCompletion: (courseId: number, moduleId: number, itemId: string) => void;
    onItemSelect: (item: CourseItem) => void;
}

const SyllabusTab = ({ course, onToggleItemCompletion, onItemSelect }: SyllabusTabProps) => {
  const [modules, setModules] = useState(course.modules);

  useEffect(() => {
    setModules(course.modules);
  }, [course.modules]);

  const toggleModule = (id: number) => setModules(mods => mods.map(m => m.id === id ? { ...m, isOpen: !m.isOpen } : m));

  const handleItemClick = (item: CourseItem) => {
      onItemSelect(item);
  };

  return (
    <div className="space-y-4">
      {modules.map(module => (
        <div key={module.id} className="border border-gray-200 rounded-lg bg-white">
          <button onClick={() => toggleModule(module.id)} className="w-full text-left p-4 flex justify-between items-center hover:bg-gray-50/50 rounded-t-lg">
            <h3 className="font-semibold text-gray-800">{module.title}</h3>
            <ChevronDown size={20} className={`text-gray-400 transition-transform ${module.isOpen ? 'rotate-180' : ''}`} />
          </button>
          {module.isOpen && (
            <ul className="px-4 pb-2">
              {module.items.map(item => (
                <li key={item.id} className="flex items-center gap-3 py-3 border-t border-gray-100 group">
                  <div className="flex-1 flex items-center gap-3 cursor-pointer hover:bg-slate-50 p-2 rounded transition-colors" onClick={() => handleItemClick(item)}>
                    <IconByType type={item.type} />
                    <span className={`font-medium text-sm ${item.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}>{item.title}</span>
                  </div>
                  <span className="text-xs text-gray-400">{item.duration}</span>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleItemCompletion(course.id, module.id, item.id);
                    }}
                    className="z-10 p-1"
                  >
                    <CheckCircle size={18} className={`transition-colors ${item.completed ? "text-green-500" : "text-gray-300 group-hover:text-green-400"}`} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
};


const AIStudyBuddyTab = ({course}: {course: Course}) => {
  const [messages, setMessages] = useState<{role: 'user' | 'model', text: string}[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isThinkingMode, setIsThinkingMode] = useState(false);
  const chatSession = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
      const systemInstruction = `Eres un "AI Study Buddy" experto en el curso "${course.title}". Eres amigable, motivador y un experto en ciberseguridad. Tu propósito es ayudar al estudiante a aprender y prepararse. No respondas a preguntas fuera de este contexto.`;
      chatSession.current = createGeminiChat(systemInstruction, isThinkingMode ? 'pro' : 'flash');
      
      const initialMessage = isThinkingMode ? 
          `🧠 **Modo Pensamiento Profundo Activado.** Estoy usando un modelo más avanzado para analizar tus dudas sobre "${course.title}". ¿En qué concepto complejo o script podemos trabajar?` :
          `¡Hola! Soy tu AI Study Buddy para el curso "${course.title}". ¿Cómo puedo ayudarte a prepararte hoy? Puedo explicar conceptos, generar resúmenes o crear un quiz.`;
      
      setMessages([{ role: 'model', text: initialMessage }]);
  }, [isThinkingMode, course]);
  
  useEffect(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
      if (!input.trim() || !chatSession.current) return;
      const userMessage = input;
      setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
      setInput('');
      setIsLoading(true);

      try {
          const stream = await chatSession.current.sendMessageStream({ message: userMessage });
          let responseText = '';
          setMessages(prev => [...prev, { role: 'model', text: '' }]);

          for await (const chunk of stream) {
              responseText += (chunk.text || '');
              setMessages(prev => {
                  const newMessages = [...prev];
                  newMessages[newMessages.length - 1] = { role: 'model', text: responseText };
                  return newMessages;
              });
          }
      } catch (error) {
          setMessages(prev => [...prev, { role: 'model', text: "Lo siento, tuve un problema. Intenta de nuevo." }]);
      } finally {
          setIsLoading(false);
      }
  };

  return (
      <div className="h-[calc(100vh-22rem)] flex flex-col border border-gray-200 rounded-lg bg-white shadow-sm">
          <div className="p-3 border-b bg-gray-50/50 flex justify-end items-center gap-3">
              <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-gray-600" title="Usa un modelo más potente para respuestas complejas. La conversación se reiniciará.">
                  <BrainCircuit size={16} className={isThinkingMode ? 'text-indigo-600' : 'text-gray-400'} />
                  <span>Modo Pensamiento Profundo</span>
                  <Toggle enabled={isThinkingMode} onToggle={setIsThinkingMode} />
              </label>
          </div>
          <div className="flex-1 p-6 overflow-y-auto space-y-6">
              {messages.map((msg, i) => (
                  <div key={i} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                      {msg.role === 'model' && <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center shrink-0"><Bot size={18} /></div>}
                      <div className={`max-w-xl p-4 rounded-2xl shadow-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-white border'}`}>
                          {msg.text ? msg.text.split('**').map((part, index) => index % 2 === 1 ? <strong key={index}>{part}</strong> : part) : <Loader2 className="animate-spin" size={16}/>}
                      </div>
                  </div>
              ))}
              <div ref={messagesEndRef} />
          </div>
          <div className="p-4 border-t bg-white rounded-b-lg">
              <div className="relative">
                  <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyPress={e => e.key === 'Enter' && !isLoading && handleSend()} placeholder="Pide una explicación, un resumen del Módulo 2, o un quiz de 5 preguntas..." className="w-full pr-14 pl-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  <button onClick={handleSend} disabled={isLoading || !input.trim()} className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 disabled:opacity-50"><Send size={18} /></button>
              </div>
          </div>
      </div>
  );
};

interface LearningViewProps {
    course: Course;
    onToggleItemCompletion: (courseId: number, moduleId: number, itemId: string) => void;
}

export default function LearningView({ course, onToggleItemCompletion }: LearningViewProps) {
  const [activeTab, setActiveTab] = useState('syllabus');
  const [selectedItem, setSelectedItem] = useState<CourseItem | null>(null);

  const handleCompleteAndReturn = () => {
    if (selectedItem) {
        const module = course.modules.find(m => m.items.some(i => i.id === selectedItem.id));
        if (module && !selectedItem.completed) {
            onToggleItemCompletion(course.id, module.id, selectedItem.id);
        }
    }
    setSelectedItem(null); 
  };

  const renderVideoView = (item: CourseItem) => (
      <div className="w-full max-w-5xl mx-auto">
          <div className="relative w-full rounded-xl shadow-2xl overflow-hidden bg-black" style={{ paddingBottom: '56.25%' }}> 
              <iframe 
                  src="https://share.synthesia.io/embeds/videos/86648d27-6065-4c22-a3ff-ad10558546d7" 
                  loading="lazy" 
                  title="Synthesia video player - practica 1" 
                  allowFullScreen 
                  allow="encrypted-media; fullscreen; microphone;" 
                  className="absolute top-0 left-0 w-full h-full border-0"
              ></iframe>
          </div>
          <div className="text-center mt-8">
              <h1 className="text-2xl font-bold text-gray-900">{item.title}</h1>
              <p className="text-gray-500 mt-2">Lección en vídeo del Master en Ciberseguridad con IA.</p>
              <Button onClick={handleCompleteAndReturn} variant="primary" className="mt-6 mx-auto">
                  <CheckCircle size={18} /> Marcar como Completada
              </Button>
          </div>
      </div>
  );

  const renderPDFView = (item: CourseItem) => (
      <div className="max-w-4xl mx-auto w-full">
          <Card className="p-10 min-h-[60vh] flex flex-col">
              <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-6">
                  <div className="p-3 bg-blue-100 rounded-lg text-blue-600"><FileText size={32}/></div>
                  <div>
                      <h1 className="text-2xl font-bold text-gray-900">{item.title}</h1>
                      <p className="text-gray-500">Documento de lectura • 15 min de lectura</p>
                  </div>
              </div>
              <div className="prose prose-slate max-w-none flex-1">
                  {item.id === '1-2' ? (
                      <>
                          <h3>1. Introducción al Modelo TCP/IP</h3>
                          <p>El modelo TCP/IP es la base de Internet. Se compone de 4 capas principales que permiten la comunicación entre dispositivos en una red.</p>
                          <ul>
                              <li><strong>Capa de Aplicación:</strong> Donde interactúan las aplicaciones (HTTP, FTP, SMTP).</li>
                              <li><strong>Capa de Transporte:</strong> Garantiza la entrega de datos (TCP, UDP).</li>
                              <li><strong>Capa de Internet:</strong> Direccionamiento y enrutamiento (IP, ICMP).</li>
                              <li><strong>Capa de Acceso a la Red:</strong> Comunicación física y enlace de datos (Ethernet, Wi-Fi).</li>
                          </ul>
                          <h3>2. TCP vs UDP</h3>
                          <p>Mientras que <strong>TCP (Transmission Control Protocol)</strong> es orientado a conexión y garantiza que los datos lleguen en orden y sin errores (usado en web, email), <strong>UDP (User Datagram Protocol)</strong> es no orientado a conexión, más rápido pero sin garantías (usado en streaming, juegos online).</p>
                          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 my-4">
                              <h4 className="font-bold text-blue-800 text-sm mb-2 flex items-center gap-2"><AlertCircle size={16}/> Nota Importante</h4>
                              <p className="text-sm text-blue-700 m-0">En ciberseguridad, es crucial entender cómo los atacantes manipulan las cabeceras TCP (flags SYN, ACK, FIN) para realizar escaneos de puertos y ataques DoS.</p>
                          </div>
                      </>
                  ) : (
                      <p>Contenido del documento simulado...</p>
                  )}
              </div>
              <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end">
                  <Button onClick={handleCompleteAndReturn} variant="primary">
                      <CheckCircle size={18} /> He terminado de leer
                  </Button>
              </div>
          </Card>
      </div>
  );

  const renderQuizView = (item: CourseItem) => {
      const [answers, setAnswers] = useState<Record<number, number>>({});
      const [submitted, setSubmitted] = useState(false);
      
      const questions = [
          { q: "¿Qué característica define a la criptografía asimétrica?", options: ["Usa la misma clave para cifrar y descifrar", "Usa un par de claves: pública y privada", "No utiliza claves", "Es más rápida que la simétrica"], correct: 1 },
          { q: "¿Cuál es la función principal de un Hash?", options: ["Cifrar mensajes", "Comprimir datos", "Verificar la integridad de los datos", "Ocultar la IP"], correct: 2 },
          { q: "¿Qué protocolo se utiliza comúnmente para asegurar el tráfico web?", options: ["FTP", "HTTP", "HTTPS/TLS", "SMTP"], correct: 2 }
      ];

      const score = Object.keys(answers).reduce((acc, qIdx) => acc + (answers[parseInt(qIdx)] === questions[parseInt(qIdx)].correct ? 1 : 0), 0);

      return (
          <div className="max-w-3xl mx-auto w-full">
              <Card className="p-8">
                  <div className="text-center mb-8">
                      <div className="inline-flex p-3 bg-green-100 rounded-full text-green-600 mb-4"><CheckCircle size={32}/></div>
                      <h1 className="text-2xl font-bold text-gray-900">{item.title}</h1>
                      <p className="text-gray-500">Demuestra tu conocimiento. Acierta todas para aprobar.</p>
                  </div>
                  
                  <div className="space-y-8">
                      {questions.map((q, i) => (
                          <div key={i} className="space-y-3">
                              <p className="font-bold text-gray-800">{i + 1}. {q.q}</p>
                              <div className="space-y-2">
                                  {q.options.map((opt, optIdx) => (
                                      <label key={optIdx} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${submitted ? (optIdx === q.correct ? 'bg-green-50 border-green-200' : (answers[i] === optIdx ? 'bg-red-50 border-red-200' : 'border-gray-200 opacity-60')) : (answers[i] === optIdx ? 'bg-indigo-50 border-indigo-200 ring-1 ring-indigo-500' : 'border-gray-200 hover:bg-gray-50')}`}>
                                          <input type="radio" name={`q-${i}`} className="hidden" disabled={submitted} onChange={() => setAnswers({...answers, [i]: optIdx})} />
                                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${answers[i] === optIdx ? 'border-indigo-600' : 'border-gray-400'}`}>
                                              {answers[i] === optIdx && <div className="w-2 h-2 rounded-full bg-indigo-600"></div>}
                                          </div>
                                          <span className="text-sm text-gray-700">{opt}</span>
                                          {submitted && optIdx === q.correct && <CheckCircle size={16} className="ml-auto text-green-600"/>}
                                      </label>
                                  ))}
                              </div>
                          </div>
                      ))}
                  </div>

                  {submitted ? (
                      <div className="mt-8 p-6 bg-gray-50 rounded-xl text-center">
                          <p className="text-lg font-bold mb-2">Tu puntuación: <span className={score === questions.length ? 'text-green-600' : 'text-orange-500'}>{score}/{questions.length}</span></p>
                          <p className="text-sm text-gray-500 mb-4">{score === questions.length ? '¡Perfecto! Has dominado los conceptos.' : 'Repasa los conceptos y vuelve a intentarlo.'}</p>
                          <Button onClick={handleCompleteAndReturn} variant="primary" className="mx-auto">Continuar</Button>
                      </div>
                  ) : (
                      <div className="mt-8 flex justify-end">
                          <Button onClick={() => setSubmitted(true)} variant="primary" disabled={Object.keys(answers).length < questions.length}>Enviar Respuestas</Button>
                      </div>
                  )}
              </Card>
          </div>
      );
  };

  const renderAssignmentView = (item: CourseItem) => {
      const isNmap = item.title.includes("Nmap");
      return (
        <div className="max-w-4xl mx-auto w-full">
            <Card className="p-8">
                <div className="flex items-start justify-between mb-6">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                             <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded text-xs font-bold uppercase tracking-wider">Proyecto Práctico</span>
                             <span className="text-gray-400 text-xs">Estimado: 2 horas</span>
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900">{item.title}</h1>
                    </div>
                    <BookCopy size={32} className="text-orange-500"/>
                </div>

                <div className="prose prose-slate max-w-none mb-8">
                    <h3>Objetivo</h3>
                    <p>{isNmap ? "Realizar un escaneo de seguridad completo sobre la máquina virtual objetivo 'Metasploitable' e identificar servicios vulnerables." : "Entrenar un modelo de Machine Learning básico para clasificar archivos ejecutables como 'benignos' o 'malware' basándose en sus características estáticas."}</p>
                    
                    <h3>Instrucciones</h3>
                    {isNmap ? (
                        <ol>
                            <li>Configura tu entorno con Kali Linux.</li>
                            <li>Ejecuta un escaneo SYN sigiloso: <code>nmap -sS -p- 192.168.1.X</code>.</li>
                            <li>Identifica las versiones de los servicios: <code>nmap -sV 192.168.1.X</code>.</li>
                            <li>Genera un reporte en formato XML o Grepable.</li>
                            <li>Sube el archivo de reporte y un breve resumen de tus hallazgos.</li>
                        </ol>
                    ) : (
                        <ol>
                            <li>Descarga el dataset de características de malware proporcionado (dataset.csv).</li>
                            <li>Utiliza Python y Scikit-learn para preprocesar los datos.</li>
                            <li>Entrena un clasificador Random Forest.</li>
                            <li>Evalúa la precisión del modelo y genera la matriz de confusión.</li>
                            <li>Sube tu Jupyter Notebook (.ipynb) con el código y conclusiones.</li>
                        </ol>
                    )}
                </div>

                <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-100 transition-colors cursor-pointer">
                    <UploadCloud size={48} className="mx-auto text-gray-400 mb-4"/>
                    <p className="font-medium text-gray-700">Arrastra tus archivos aquí o haz clic para subir</p>
                    <p className="text-xs text-gray-400 mt-2">Soporta PDF, XML, TXT, IPYNB (Max 10MB)</p>
                </div>

                <div className="mt-8 flex justify-end gap-3">
                    <Button variant="ghost" onClick={() => setSelectedItem(null)}>Cancelar</Button>
                    <Button onClick={handleCompleteAndReturn} variant="primary">Entregar Tarea</Button>
                </div>
            </Card>
        </div>
      );
  };
  
  if (selectedItem) {
    return (
      <div className="p-8 animate-in h-full flex flex-col bg-slate-50 overflow-y-auto">
        <button onClick={() => setSelectedItem(null)} className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 mb-6 flex items-center gap-1 shrink-0 w-fit">
          <ArrowLeft size={16} /> Volver al Temario
        </button>
        
        {selectedItem.type === 'video' && renderVideoView(selectedItem)}
        {selectedItem.type === 'pdf' && renderPDFView(selectedItem)}
        {selectedItem.type === 'quiz' && renderQuizView(selectedItem)}
        {selectedItem.type === 'assignment' && renderAssignmentView(selectedItem)}
      </div>
    );
  }

  return (
    <div className="p-8 animate-in">
      <div className="mb-6">
        <p className="text-indigo-600 font-semibold text-sm">{course.category}</p>
        <h1 className="text-3xl font-bold text-gray-900">{course.title}</h1>
      </div>
      <div className="flex gap-2 border-b border-gray-200 mb-6">
        <button onClick={() => setActiveTab('syllabus')} className={`px-4 py-2 text-sm font-semibold ${activeTab === 'syllabus' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500 hover:text-gray-600'}`}>Temario</button>
        <button onClick={() => setActiveTab('buddy')} className={`px-4 py-2 text-sm font-semibold flex items-center gap-2 ${activeTab === 'buddy' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500 hover:text-gray-600'}`}><Sparkles size={16}/>AI Study Buddy</button>
      </div>
      {activeTab === 'syllabus' && <SyllabusTab course={course} onToggleItemCompletion={onToggleItemCompletion} onItemSelect={setSelectedItem} />}
      {activeTab === 'buddy' && <AIStudyBuddyTab course={course} />}
    </div>
  );
}