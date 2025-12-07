import React, { useState } from 'react';
import { MOCK_PROJECTS, MOCK_COMMUNITY_POSTS, INITIAL_COURSES } from '../data/mock';
import { Project, CommunityPost, CourseItem } from '../types';
import { Card, Modal, Button, IconByType } from '../components/ui';
import { FolderKanban, Users, BookCopy, Search, ArrowRight, ExternalLink } from 'lucide-react';

interface SearchResultProps {
    title: string;
    children: React.ReactNode;
    icon: React.ReactNode;
}

const SearchResultSection: React.FC<SearchResultProps> = ({ title, icon, children }) => (
    <div>
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2 mb-3">
            {icon} {title}
        </h2>
        <div className="space-y-3">
            {children}
        </div>
    </div>
);

const NoResults = () => (
    <div className="text-center py-20">
        <Search size={48} className="mx-auto text-gray-300 mb-4" />
        <h2 className="text-xl font-semibold text-gray-700">No se encontraron resultados</h2>
        <p className="text-gray-500 mt-1">Intenta con otros términos de búsqueda.</p>
    </div>
);

interface SearchViewProps {
    searchQuery: string;
    onNavigate: (view: string) => void;
}

export default function SearchView({ searchQuery, onNavigate }: SearchViewProps) {
    const [selectedItem, setSelectedItem] = useState<any | null>(null);
    const [modalType, setModalType] = useState<'project' | 'post' | 'lesson' | null>(null);

    const lowerCaseQuery = searchQuery.toLowerCase();

    const filteredProjects = MOCK_PROJECTS.filter(p =>
        p.name.toLowerCase().includes(lowerCaseQuery)
    );

    const filteredPosts = MOCK_COMMUNITY_POSTS.filter(p =>
        p.content.toLowerCase().includes(lowerCaseQuery) ||
        p.author.name.toLowerCase().includes(lowerCaseQuery)
    );

    const allCourseItems: (CourseItem & { module: string })[] = [];
    INITIAL_COURSES.forEach(course => {
        course.modules.forEach(module => {
            module.items.forEach(item => {
                allCourseItems.push({ ...item, module: module.title });
            });
        });
    });

    const filteredCourseItems = allCourseItems.filter(item =>
        item.title.toLowerCase().includes(lowerCaseQuery)
    );

    const hasResults = filteredProjects.length > 0 || filteredPosts.length > 0 || filteredCourseItems.length > 0;

    const handleProjectClick = (project: Project) => {
        setSelectedItem(project);
        setModalType('project');
    };

    const handlePostClick = (post: CommunityPost) => {
        setSelectedItem(post);
        setModalType('post');
    };

    const handleLessonClick = (item: CourseItem & { module: string }) => {
        setSelectedItem(item);
        setModalType('lesson');
    };

    const closeModal = () => {
        setSelectedItem(null);
        setModalType(null);
    };

    const handleNavigate = (view: string) => {
        closeModal();
        onNavigate(view);
    };

    return (
        <div className="p-8 animate-in max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">
                Resultados para: <span className="text-indigo-600">"{searchQuery}"</span>
            </h1>

            {!hasResults ? <NoResults /> : (
                <div className="space-y-8">
                    {filteredProjects.length > 0 && (
                        <SearchResultSection title="Proyectos" icon={<FolderKanban size={16} />}>
                            {filteredProjects.map(p => (
                                <div key={p.id} onClick={() => handleProjectClick(p)} className="cursor-pointer group">
                                    <Card className="p-4 transition group-hover:shadow-md group-hover:border-indigo-300">
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <p className="font-semibold text-gray-800 group-hover:text-indigo-700">{p.name}</p>
                                                <p className="text-xs text-gray-500 capitalize">{p.tool}</p>
                                            </div>
                                            <ArrowRight size={16} className="text-gray-300 group-hover:text-indigo-500 opacity-0 group-hover:opacity-100 transition-all" />
                                        </div>
                                    </Card>
                                </div>
                            ))}
                        </SearchResultSection>
                    )}

                    {filteredPosts.length > 0 && (
                        <SearchResultSection title="Publicaciones en la Comunidad" icon={<Users size={16} />}>
                            {filteredPosts.map(post => (
                                <div key={post.id} onClick={() => handlePostClick(post)} className="cursor-pointer group">
                                    <Card className="p-4 transition group-hover:shadow-md group-hover:border-indigo-300">
                                        <p className="text-gray-700 text-sm mb-1 line-clamp-2 group-hover:text-gray-900">{post.content}</p>
                                        <div className="flex justify-between items-end">
                                            <p className="text-xs text-gray-500">por {post.author.name}</p>
                                            <ExternalLink size={14} className="text-gray-300 group-hover:text-indigo-500 opacity-0 group-hover:opacity-100 transition-all" />
                                        </div>
                                    </Card>
                                </div>
                            ))}
                        </SearchResultSection>
                    )}

                    {filteredCourseItems.length > 0 && (
                        <SearchResultSection title="Contenido del Curso" icon={<BookCopy size={16} />}>
                            {filteredCourseItems.map(item => (
                                <div key={item.id} onClick={() => handleLessonClick(item)} className="cursor-pointer group">
                                    <Card className="p-4 transition group-hover:shadow-md group-hover:border-indigo-300">
                                        <div className="flex items-center gap-3">
                                            <IconByType type={item.type} />
                                            <div className="flex-1">
                                                <p className="font-semibold text-gray-800 group-hover:text-indigo-700">{item.title}</p>
                                                <p className="text-xs text-gray-500">del {item.module}</p>
                                            </div>
                                            <div className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                                Ir
                                            </div>
                                        </div>
                                    </Card>
                                </div>
                            ))}
                        </SearchResultSection>
                    )}
                </div>
            )}

            {/* QUICK VIEW MODALS */}
            {modalType === 'project' && selectedItem && (
                <Modal title="Detalles del Proyecto" onClose={closeModal}>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-xl font-bold text-gray-900">{selectedItem.name}</h3>
                            <span className={`px-2 py-1 rounded text-xs uppercase font-bold tracking-wider ${selectedItem.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>{selectedItem.status}</span>
                        </div>
                        <p className="text-gray-600">Herramienta: <span className="font-semibold capitalize">{selectedItem.tool}</span></p>
                        <p className="text-gray-600">Tasa de éxito: <span className="font-semibold">{selectedItem.successRate}%</span></p>
                        <p className="text-sm text-gray-500">Este proyecto está en tu portafolio. Puedes administrarlo o utilizar la IA para optimizarlo desde la sección de Proyectos.</p>
                        <div className="flex justify-end pt-4">
                            <Button onClick={() => handleNavigate('projects')} variant="primary">Ir al Proyecto</Button>
                        </div>
                    </div>
                </Modal>
            )}

            {modalType === 'post' && selectedItem && (
                <Modal title="Publicación de Comunidad" onClose={closeModal}>
                    <div className="space-y-4">
                         <div className="flex items-center gap-3 mb-2">
                            <img src={selectedItem.author.avatar} className="w-10 h-10 rounded-full" alt={selectedItem.author.name} />
                            <div>
                                <p className="font-semibold text-gray-900">{selectedItem.author.name}</p>
                                <p className="text-xs text-gray-500">{selectedItem.author.role}</p>
                            </div>
                        </div>
                        <p className="text-gray-800 leading-relaxed bg-gray-50 p-4 rounded-lg border border-gray-100">{selectedItem.content}</p>
                        <div className="flex gap-4 text-sm text-gray-500">
                            <span>{selectedItem.likes} Likes</span>
                            <span>{selectedItem.comments} Comentarios</span>
                        </div>
                        <div className="flex justify-end pt-4">
                            <Button onClick={() => handleNavigate('community')} variant="primary">Ver en el Foro</Button>
                        </div>
                    </div>
                </Modal>
            )}

            {modalType === 'lesson' && selectedItem && (
                <Modal title="Recurso Educativo" onClose={closeModal}>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 p-4 bg-indigo-50 rounded-lg border border-indigo-100">
                             <IconByType type={selectedItem.type} />
                             <div>
                                 <h3 className="font-bold text-gray-900">{selectedItem.title}</h3>
                                 <p className="text-xs text-gray-600">Módulo: {selectedItem.module}</p>
                             </div>
                        </div>
                        <p className="text-sm text-gray-600">
                            {selectedItem.type === 'video' && "Video lección interactiva. Haz clic para ver el contenido."}
                            {selectedItem.type === 'pdf' && "Documento de lectura complementaria."}
                            {selectedItem.type === 'quiz' && "Evaluación de conocimientos."}
                            {selectedItem.type === 'assignment' && "Tarea práctica para evaluar tus habilidades."}
                        </p>
                        <div className="flex justify-end pt-4">
                            <Button onClick={() => handleNavigate('learning')} variant="primary">Ir a la Lección</Button>
                        </div>
                    </div>
                </Modal>
            )}
        </div>
    );
}