import React, { useState, useEffect, useRef } from 'react';
import { X, Mic, MicOff, Video, VideoOff, PhoneOff, Users, MessageSquare, ScreenShare, Circle, AlertTriangle } from 'lucide-react';

const mockParticipants = [
    { id: 1, name: 'Dr. Evelyn Reed', muted: true },
    { id: 2, name: 'Carlos Redes', muted: false },
    { id: 3, name: 'Ana Dev', muted: true },
];

const mockChat = [
    { name: 'Dr. Evelyn Reed', message: 'Excelente pregunta, Alex.' },
    { name: 'Tú', message: 'Gracias, tenía dudas sobre ese punto.' },
    { name: 'Carlos Redes', message: 'A mí también me gustaría saber más sobre los firewalls de próxima generación.'}
];

const ControlButton = ({ icon, label, onClick, isToggled = false, danger = false }: { icon: React.ReactNode, label: string, onClick: () => void, isToggled?: boolean, danger?: boolean }) => (
    <div className="flex flex-col items-center gap-2 text-white">
        <button onClick={onClick} className={`w-14 h-14 flex items-center justify-center rounded-xl transition-colors ${ isToggled ? 'bg-white/20' : danger ? 'bg-red-600 hover:bg-red-700' : 'bg-slate-700/50 hover:bg-slate-600/50'}`}>
            {icon}
        </button>
        <span className="text-xs text-black">{label}</span>
    </div>
);


export default function VideoConferenceView({ onClose }: { onClose: () => void }) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const [isMuted, setIsMuted] = useState(false);
    const [isCameraOff, setIsCameraOff] = useState(false);
    const [sidebarView, setSidebarView] = useState<'participants' | 'chat' | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const startMedia = async () => {
            try {
                if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                     throw new Error('La API de MediaDevices no es compatible con este navegador.');
                }
                const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
                streamRef.current = stream;
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } catch (err) {
                console.error("Error accessing media devices.", err);
                if (err instanceof Error) {
                    if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
                        setError("Permiso denegado. Por favor, permite el acceso a la cámara y al micrófono en la configuración de tu navegador.");
                    } else {
                        setError(`No se pudo acceder a la cámara o al micrófono. Error: ${err.message}`);
                    }
                } else {
                     setError("Ocurrió un error desconocido al acceder a los dispositivos multimedia.");
                }
            }
        };

        startMedia();

        return () => {
            if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    const toggleMute = () => {
        if (streamRef.current) {
            streamRef.current.getAudioTracks().forEach(track => track.enabled = !track.enabled);
            setIsMuted(!isMuted);
        }
    };

    const toggleCamera = () => {
        if (streamRef.current) {
            streamRef.current.getVideoTracks().forEach(track => track.enabled = !track.enabled);
            setIsCameraOff(!isCameraOff);
        }
    };

    const handleSidebarToggle = (view: 'participants' | 'chat') => {
        if (sidebarView === view) {
            setSidebarView(null);
        } else {
            setSidebarView(view);
        }
    };
    
    const SidebarContent = () => {
        if (!sidebarView) return null;
        return (
             <aside className="w-80 bg-white border-l border-gray-200 flex flex-col shrink-0 animate-in slide-in-from-right-5 duration-300">
                <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
                    <h3 className="font-semibold capitalize text-gray-800">{sidebarView} ({sidebarView === 'participants' ? mockParticipants.length + 1 : mockChat.length})</h3>
                    <button onClick={() => setSidebarView(null)} className="text-gray-500 hover:text-gray-800"><X size={18} /></button>
                </div>
                {sidebarView === 'participants' && (
                    <ul className="flex-1 p-4 space-y-3 overflow-y-auto">
                        <li className="flex items-center justify-between text-sm text-gray-700"><span className="font-bold">Alex Estudiante (Tú)</span>{isMuted ? <MicOff size={16} className="text-red-500"/> : <Mic size={16} />}</li>
                        {mockParticipants.map(p => <li key={p.id} className="flex items-center justify-between text-sm text-gray-700"><span>{p.name}</span>{p.muted ? <MicOff size={16} className="text-red-500" /> : <Mic size={16} />}</li>)}
                    </ul>
                )}
                 {sidebarView === 'chat' && (
                    <>
                        <div className="flex-1 p-4 space-y-4 overflow-y-auto text-sm">
                            {mockChat.map((chat, i) => (<div key={i}><p className="font-bold text-indigo-600">{chat.name}</p><p className="text-gray-700">{chat.message}</p></div>))}
                        </div>
                        <div className="p-4 border-t border-gray-200 bg-gray-50"><input type="text" placeholder="Escribe un mensaje..." className="w-full bg-white border border-gray-300 p-2 rounded text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-800" /></div>
                    </>
                )}
            </aside>
        )
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/95 backdrop-blur-sm animate-in fade-in">
            <div className="bg-gray-100 rounded-2xl shadow-2xl w-full h-full max-w-7xl max-h-[90vh] overflow-hidden flex flex-col relative text-gray-800 border border-gray-200">
                 <div className="flex flex-1 min-h-0">
                    <main className="flex-1 flex items-center justify-center bg-white p-4">
                        <div className="w-full h-full max-w-6xl max-h-[calc(90vh-8rem)] bg-gray-50 rounded-lg flex items-center justify-center relative overflow-hidden border border-gray-200 shadow-inner">
                           {error ? (
                               <div className="text-center text-red-500 p-4">
                                   <AlertTriangle size={48} className="mx-auto mb-4" />
                                   <h3 className="font-bold text-lg">Error de Cámara/Micrófono</h3>
                                   <p className="text-sm">{error}</p>
                               </div>
                           ) : isCameraOff ? (
                               <div className="w-32 h-32 bg-indigo-100 rounded-full flex items-center justify-center text-5xl font-bold text-indigo-600">A</div>
                           ) : (
                               <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover transform -scale-x-100" />
                           )}
                           <span className="absolute bottom-3 left-3 bg-white/80 backdrop-blur-sm text-gray-800 text-sm px-3 py-1.5 rounded-lg shadow-sm font-medium">Alex Estudiante (Tú)</span>
                        </div>
                    </main>
                    <SidebarContent />
                </div>

                <div className="h-24 bg-white border-t border-gray-200 flex items-center justify-center">
                    <div className="flex items-center gap-4">
                        <ControlButton icon={isMuted ? <MicOff size={24} className="text-gray-700"/> : <Mic size={24} className="text-gray-700"/>} label="Audio" onClick={toggleMute} isToggled={isMuted} />
                        <ControlButton icon={isCameraOff ? <VideoOff size={24} className="text-gray-700"/> : <Video size={24} className="text-gray-700"/>} label="Video" onClick={toggleCamera} isToggled={isCameraOff} />
                        <div className="h-8 w-px bg-gray-300 mx-3"></div>
                        <ControlButton icon={<Users size={24} className="text-gray-700"/>} label="Participantes" onClick={() => handleSidebarToggle('participants')} isToggled={sidebarView === 'participants'} />
                        <ControlButton icon={<MessageSquare size={24} className="text-gray-700"/>} label="Chat" onClick={() => handleSidebarToggle('chat')} isToggled={sidebarView === 'chat'} />
                        <ControlButton icon={<ScreenShare size={24} className="text-gray-700"/>} label="Compartir" onClick={() => alert('Función no implementada')} />
                        <ControlButton icon={<Circle size={24} className="text-gray-700"/>} label="Grabar" onClick={() => alert('Función no implementada')} />
                         <div className="h-8 w-px bg-gray-300 mx-3"></div>
                        <button onClick={onClose} className="px-5 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold flex items-center gap-2 shadow-sm transition-colors">
                            <PhoneOff size={20} />
                            Salir
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}