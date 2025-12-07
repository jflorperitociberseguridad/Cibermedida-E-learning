
import React, { useState } from 'react';
import { Mail, MessageSquare, Send, Search, Star, Trash2, Archive, Reply, MoreVertical, Paperclip, Inbox, File, PenSquare, ChevronRight, ArrowRight, ChevronLeft } from 'lucide-react';
import { MOCK_CHATS, MOCK_EMAILS } from '../data/mock';
import { ChatConversation, Email } from '../types';
import { Card, Button } from '../components/ui';

export default function CommunicationsView() {
    const [activeTab, setActiveTab] = useState<'chat' | 'email'>('chat');
    
    // Chat State
    const [selectedChat, setSelectedChat] = useState<ChatConversation>(MOCK_CHATS[0]);
    const [chatInput, setChatInput] = useState('');
    const [chats, setChats] = useState(MOCK_CHATS);

    // Email State
    const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
    const [emailFolder, setEmailFolder] = useState<'inbox' | 'sent' | 'drafts'>('inbox');
    const [emails, setEmails] = useState(MOCK_EMAILS);

    // Chat Handlers
    const handleSendChat = () => {
        if (!chatInput.trim()) return;
        const newMessage = {
            id: Date.now(),
            text: chatInput,
            sender: 'me' as const,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        
        const updatedChats = chats.map(c => 
            c.id === selectedChat.id 
            ? { ...c, messages: [...c.messages, newMessage] }
            : c
        );
        
        setChats(updatedChats);
        setSelectedChat(updatedChats.find(c => c.id === selectedChat.id)!);
        setChatInput('');
    };

    // Email Handlers
    const filteredEmails = emails.filter(e => e.folder === emailFolder);
    
    return (
        <div className="flex flex-col h-full bg-slate-50">
            {/* Header Tabs */}
            <div className="bg-white border-b border-gray-200 px-6 py-4 flex gap-6 shadow-sm shrink-0">
                <button 
                    onClick={() => setActiveTab('chat')}
                    className={`flex items-center gap-2 pb-1 text-sm font-semibold transition-colors border-b-2 ${activeTab === 'chat' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                >
                    <MessageSquare size={18} /> Mensajería Interna
                </button>
                <button 
                    onClick={() => setActiveTab('email')}
                    className={`flex items-center gap-2 pb-1 text-sm font-semibold transition-colors border-b-2 ${activeTab === 'email' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                >
                    <Mail size={18} /> Correo Electrónico
                </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-hidden">
                {activeTab === 'chat' ? (
                    <div className="flex h-full">
                        {/* Chat Sidebar */}
                        <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
                            <div className="p-4 border-b border-gray-100">
                                <div className="relative">
                                    <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
                                    <input type="text" placeholder="Buscar conversaciones..." className="w-full pl-9 pr-3 py-2 bg-gray-50 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500" />
                                </div>
                            </div>
                            <div className="flex-1 overflow-y-auto">
                                {chats.map(chat => (
                                    <div 
                                        key={chat.id} 
                                        onClick={() => setSelectedChat(chat)}
                                        className={`p-4 flex items-center gap-3 cursor-pointer hover:bg-gray-50 transition-colors ${selectedChat.id === chat.id ? 'bg-indigo-50/50 border-l-4 border-l-indigo-600' : 'border-l-4 border-l-transparent'}`}
                                    >
                                        <div className="relative">
                                            <img src={chat.avatar} alt={chat.name} className="w-10 h-10 rounded-full object-cover" />
                                            {chat.online && <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></span>}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-baseline mb-1">
                                                <h4 className="font-semibold text-gray-900 truncate text-sm">{chat.name}</h4>
                                                <span className="text-xs text-gray-400">{chat.messages[chat.messages.length -1].time}</span>
                                            </div>
                                            <p className="text-xs text-gray-500 truncate">{chat.messages[chat.messages.length -1].text}</p>
                                        </div>
                                        {chat.unread > 0 && <span className="bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[1.25rem] text-center">{chat.unread}</span>}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Chat Area */}
                        <div className="flex-1 flex flex-col bg-slate-50/50">
                            <div className="p-4 bg-white border-b border-gray-200 flex justify-between items-center shadow-sm">
                                <div className="flex items-center gap-3">
                                    <img src={selectedChat.avatar} alt={selectedChat.name} className="w-10 h-10 rounded-full object-cover" />
                                    <div>
                                        <h3 className="font-bold text-gray-900">{selectedChat.name}</h3>
                                        <p className="text-xs text-gray-500">{selectedChat.role} • {selectedChat.online ? 'En línea' : 'Desconectado'}</p>
                                    </div>
                                </div>
                                <Button variant="ghost"><MoreVertical size={18} /></Button>
                            </div>
                            
                            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                                {selectedChat.messages.map((msg, i) => (
                                    <div key={i} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[70%] p-3 rounded-2xl text-sm shadow-sm ${msg.sender === 'me' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-white text-gray-800 rounded-bl-none'}`}>
                                            <p>{msg.text}</p>
                                            <p className={`text-[10px] mt-1 text-right ${msg.sender === 'me' ? 'text-indigo-200' : 'text-gray-400'}`}>{msg.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="p-4 bg-white border-t border-gray-200">
                                <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-xl border border-gray-200 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-transparent transition-shadow">
                                    <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-200"><Paperclip size={18} /></button>
                                    <input 
                                        type="text" 
                                        value={chatInput} 
                                        onChange={(e) => setChatInput(e.target.value)} 
                                        onKeyPress={(e) => e.key === 'Enter' && handleSendChat()}
                                        placeholder="Escribe un mensaje..." 
                                        className="flex-1 bg-transparent border-none focus:outline-none text-sm"
                                    />
                                    <button onClick={handleSendChat} disabled={!chatInput.trim()} className="p-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 disabled:opacity-50 transition-colors"><Send size={16} /></button>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    // Email Interface
                    <div className="flex h-full relative">
                        {/* Email Sidebar */}
                        <div className={`w-64 bg-white border-r border-gray-200 flex-col py-4 ${selectedEmail ? 'hidden lg:flex' : 'flex'}`}>
                            <div className="px-4 mb-6">
                                <Button variant="primary" className="w-full justify-start pl-4" onClick={() => alert("Redactar nuevo correo...")}>
                                    <PenSquare size={16} /> Redactar
                                </Button>
                            </div>
                            <nav className="flex-1 px-2 space-y-1">
                                <button onClick={() => { setEmailFolder('inbox'); setSelectedEmail(null); }} className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${emailFolder === 'inbox' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-100'}`}>
                                    <div className="flex items-center gap-3"><Inbox size={18} /> Bandeja de entrada</div>
                                    <span className="text-xs font-semibold">{emails.filter(e => e.folder === 'inbox' && !e.read).length}</span>
                                </button>
                                <button onClick={() => { setEmailFolder('sent'); setSelectedEmail(null); }} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${emailFolder === 'sent' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-100'}`}>
                                    <Send size={18} /> Enviados
                                </button>
                                <button onClick={() => { setEmailFolder('drafts'); setSelectedEmail(null); }} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${emailFolder === 'drafts' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-100'}`}>
                                    <File size={18} /> Borradores
                                </button>
                            </nav>
                        </div>

                        {/* Email List */}
                        <div className={`w-full lg:w-80 bg-white border-r border-gray-200 flex-col ${selectedEmail ? 'hidden lg:flex' : 'flex'}`}>
                            <div className="p-4 border-b border-gray-100">
                                <h2 className="font-bold text-lg text-gray-800 capitalize">{emailFolder === 'inbox' ? 'Bandeja de Entrada' : emailFolder === 'sent' ? 'Enviados' : 'Borradores'}</h2>
                            </div>
                            <div className="flex-1 overflow-y-auto">
                                {filteredEmails.map(email => (
                                    <div 
                                        key={email.id} 
                                        onClick={() => setSelectedEmail(email)}
                                        className={`p-4 border-b border-gray-50 cursor-pointer hover:bg-gray-50 transition-colors ${selectedEmail?.id === email.id ? 'bg-indigo-50/60 border-l-4 border-l-indigo-600' : 'border-l-4 border-l-transparent'} ${!email.read ? 'bg-white' : 'bg-gray-50/20'}`}
                                    >
                                        <div className="flex justify-between items-start mb-1">
                                            <h4 className={`text-sm truncate pr-2 ${!email.read ? 'font-bold text-gray-900' : 'font-medium text-gray-700'}`}>{email.from}</h4>
                                            <span className={`text-[10px] whitespace-nowrap ${!email.read ? 'text-indigo-600 font-bold' : 'text-gray-400'}`}>{email.date}</span>
                                        </div>
                                        <p className={`text-sm mb-1 truncate ${!email.read ? 'font-semibold text-gray-800' : 'text-gray-600'}`}>{email.subject}</p>
                                        <p className="text-xs text-gray-500 line-clamp-2">{email.preview}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Reading Pane */}
                        <div className={`flex-1 flex-col bg-white w-full lg:static absolute inset-0 z-10 ${!selectedEmail ? 'hidden lg:flex items-center justify-center bg-gray-50' : 'flex'}`}>
                            {selectedEmail ? (
                                <>
                                    <div className="p-6 border-b border-gray-100">
                                        <div className="flex items-center gap-2 mb-4 lg:hidden">
                                            <Button variant="ghost" onClick={() => setSelectedEmail(null)} className="pl-0 text-gray-500">
                                                <ChevronLeft size={20} /> Volver
                                            </Button>
                                        </div>
                                        <div className="flex justify-between items-start mb-6">
                                            <h2 className="text-2xl font-bold text-gray-900">{selectedEmail.subject}</h2>
                                            <div className="flex items-center gap-2">
                                                <Button variant="ghost" className="text-gray-400 hover:text-red-500"><Trash2 size={18} /></Button>
                                                <Button variant="ghost" className="text-gray-400 hover:text-gray-600"><Archive size={18} /></Button>
                                                <Button variant="ghost" className="text-gray-400 hover:text-gray-600"><Star size={18} /></Button>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <img src={selectedEmail.avatar} alt="" className="w-12 h-12 rounded-full" />
                                            <div>
                                                <p className="font-bold text-gray-900">{selectedEmail.from} <span className="text-gray-400 font-normal text-sm">&lt;{selectedEmail.fromEmail}&gt;</span></p>
                                                <p className="text-xs text-gray-500">Para: Mí • {selectedEmail.date}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex-1 p-8 overflow-y-auto">
                                        <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-line">
                                            {selectedEmail.body}
                                        </div>
                                    </div>
                                    <div className="p-6 border-t border-gray-100 bg-gray-50">
                                        <Button variant="secondary" className="mr-2"><Reply size={16} /> Responder</Button>
                                        <Button variant="ghost"><ArrowRight size={16} /> Reenviar</Button>
                                    </div>
                                </>
                            ) : (
                                <div className="text-center text-gray-400">
                                    <Mail size={48} className="mx-auto mb-4 opacity-20" />
                                    <p>Selecciona un correo para leerlo</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}