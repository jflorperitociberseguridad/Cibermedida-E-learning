
// FIX: Added Competency and Session to imports
import { User, Course, Grade, Project, CommunityPost, Competency, Session, CalendarEvent, Notification, ChatConversation, Email } from '../types';

export const MOCK_USER: User = {
  name: "Alex Estudiante",
  role: "Estudiante de Ciberseguridad",
  avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
  email: "alex.estudiante@educloud.ai",
  bio: "Apasionado por la ciberseguridad y la inteligencia artificial. Buscando siempre proteger sistemas y aprender sobre nuevas amenazas. Experiencia con Python, Pentesting y análisis de malware.",
  skills: ["Python", "Pentesting", "Nmap", "Redes", "Criptografía", "Análisis de Malware"],
};

export const INITIAL_COURSES: Course[] = [
  {
    id: 1,
    title: "Master en Ciberseguridad con IA",
    instructor: "Dr. Evelyn Reed",
    category: "Ciberseguridad",
    progress: 42,
    image: "https://images.unsplash.com/photo-1544256718-3b6274f65147?q=80&w=1974&auto=format&fit=crop",
    modules: [
      {
        id: 101,
        title: "Módulo 1: Fundamentos de Redes y Criptografía",
        isOpen: true,
        items: [
          { id: '1-1', type: 'video', title: 'Introducción a la Ciberseguridad', duration: '12 min', completed: true },
          { id: '1-2', type: 'pdf', title: 'Protocolos de Red (TCP/IP)', completed: true },
          { id: '1-3', type: 'quiz', title: 'Quiz: Conceptos de Criptografía', completed: false },
        ]
      },
      {
        id: 102,
        title: "Módulo 2: Hacking Ético y Pentesting",
        isOpen: false,
        items: [
          { id: '2-1', type: 'video', title: 'Metodologías de Pentesting', duration: '25 min', completed: false },
          { id: '2-2', type: 'assignment', title: 'Proyecto: Escaneo de Vulnerabilidades con Nmap', completed: false },
        ]
      },
       {
        id: 103,
        title: "Módulo 3: IA Aplicada a la Detección de Amenazas",
        isOpen: false,
        items: [
          { id: '3-1', type: 'video', title: 'Modelos de Machine Learning para Detección', duration: '18 min', completed: false },
          { id: '3-2', type: 'assignment', title: 'Análisis de Malware con IA', completed: false },
        ]
      },
    ]
  }
];

export const MOCK_GRADES: Grade[] = [
  { id: 1, activity: 'Quiz: Conceptos de Criptografía', module: 'Módulo 1', score: null, maxScore: 100, status: 'Pendiente', date: '25 Nov 2025' },
  { id: 2, activity: 'Proyecto: Escaneo de Vulnerabilidades', module: 'Módulo 2', score: null, maxScore: 100, status: 'Bloqueado', date: '15 Dic 2025' },
  { id: 3, activity: 'Examen Final', module: 'Módulo 3', score: null, maxScore: 100, status: 'Bloqueado', date: '30 Ene 2026' },
];

export const MOCK_PROJECTS: Project[] = [
    { id: 1, name: 'Analizador de Tráfico de Red', tool: 'python', status: 'active', successRate: 95, executions: 120 },
    { id: 2, name: 'Escáner de Puertos Personalizado', tool: 'python', status: 'paused', successRate: 100, executions: 50 },
    { id: 3, name: 'Dashboard de Alertas (POC)', tool: 'zapier', status: 'active', successRate: 88, executions: 340 },
];

export const MOCK_COMMUNITY_POSTS: CommunityPost[] = [
    {
        id: 1,
        author: {
            name: "Dr. Evelyn Reed",
            role: "Instructora",
            avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704a"
        },
        time: "hace 5 horas",
        content: "¡Atención a todos! He añadido un paper de investigación fascinante en el Módulo 3 sobre el uso de Redes Neuronales Convolucionales para la clasificación de malware. ¡Es una lectura obligada para el próximo proyecto!",
        likes: 18,
        comments: 5
    },
    {
        id: 2,
        author: {
            name: "Carlos Redes",
            role: "Compañero",
            avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704b"
        },
        time: "hace 2 días",
        content: "Estoy trabajando en el proyecto de Nmap y me pregunto qué scripts (NSE) consideran más útiles para una auditoría inicial de un servidor web. ¿Alguna sugerencia o script favorito que quieran compartir?",
        likes: 9,
        comments: 12
    }
];

// FIX: Added missing mock data for CourseView
export const MOCK_COMPETENCIES: Competency[] = [
    {
      id: 1,
      title: 'Análisis de Redes',
      level: 'Intermedio',
      progress: 75,
      color: 'bg-green-500',
      tasks: [
        { id: 101, name: 'Captura de paquetes con Wireshark', completed: true },
        { id: 102, name: 'Análisis de protocolos TCP/UDP', completed: true },
        { id: 103, name: 'Identificación de anomalías', completed: true },
        { id: 104, name: 'Uso de filtros de captura', completed: false },
      ],
      projects: 1,
    },
    {
      id: 2,
      title: 'Pentesting',
      level: 'Principiante',
      progress: 30,
      color: 'bg-indigo-500',
      tasks: [
        { id: 201, name: 'Escaneo de puertos con Nmap', completed: true },
        { id: 202, name: 'Enumeración de servicios', completed: true },
        { id: 203, name: 'Búsqueda de exploits públicos', completed: false },
        { id: 204, name: 'Reporte de vulnerabilidades', completed: false },
      ],
      projects: 2,
    }
];

export const MOCK_SESSIONS: Session[] = [
    {
      id: 1,
      title: 'Q&A en vivo: Hacking Ético',
      status: 'upcoming',
      month: 'DIC',
      day: '18',
      time: '18:00 CET',
      duration: '1h',
      platform: 'Zoom'
    },
    {
      id: 2,
      title: 'Taller: Implementando un IDS con IA',
      status: 'upcoming',
      month: 'ENE',
      day: '08',
      time: '17:00 CET',
      duration: '2h',
      platform: 'Google Meet'
    },
    {
      id: 3,
      title: 'Introducción a la Criptografía Cuántica',
      status: 'past',
      date: '20 Oct 2025',
      month: 'OCT',
      day: '20',
      time: '18:00 CET',
      duration: '1h',
      platform: 'Zoom'
    }
];

export const MOCK_REPORTS_DATA = {
    weekly: {
      labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
      activity: [30, 45, 60, 20, 75, 50, 40], // in minutes
      modulePerformance: [95, 60, 0] // score %
    },
    monthly: {
      labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
      activity: [240, 350, 290, 410], // in minutes
      modulePerformance: [95, 88, 30]
    },
    all: {
      labels: ['Sep', 'Oct', 'Nov', 'Dic'],
      activity: [500, 700, 800, 650], // in minutes
      modulePerformance: [95, 88, 50]
    }
};

export const MOCKED_PYTHON_CODE = `import nmap
import sys

def scan_host(target_host):
    """
    Realiza un escaneo de puertos básico en el host especificado.
    """
    if not target_host:
        print("Error: Se necesita un host objetivo.")
        return

    nm = nmap.PortScanner()
    print(f"Escaneando {target_host}...")
    
    try:
        nm.scan(target_host, '22-443')
        for host in nm.all_hosts():
            print('----------------------------------------------------')
            print(f'Host : {host} ({nm[host].hostname()})')
            print(f'State : {nm[host].state()}')
            for proto in nm[host].all_protocols():
                print('----------')
                print(f'Protocol : {proto}')
                ports = nm[host][proto].keys()
                for port in ports:
                    print (f'port : {port}\\tstate : {nm[host][proto][port]["state"]}')
    except nmap.PortScannerError:
        print("Error: Nmap no está instalado o no se encuentra en el PATH.")
    except Exception as e:
        print(f"Error inesperado: {e}")

# Uso del script
if len(sys.argv) == 2:
    scan_host(sys.argv[1])
else:
    print("Uso: python scanner.py <host>")
`;

export const MOCK_CALENDAR_EVENTS: CalendarEvent[] = [
  { day: 20, title: 'Quiz Módulo 1', type: 'quiz', time: '14:00', notes: 'Repasar apuntes antes.' },
  { day: 25, title: 'Webinar en vivo', type: 'live', time: '18:00', notes: 'Link en el aula virtual.' },
  { day: 30, title: 'Entrega Proyecto Bot', type: 'assignment', time: '23:59', notes: 'Subir a GitHub.' }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: 1, title: 'Actualización del curso', message: 'Nuevo módulo de Python agregado.', time: 'Hace 5 min', read: false, type: 'info' },
  { id: 2, title: 'Tarea pendiente', message: 'La tarea "Bot de Telegram" vence mañana.', time: 'Hace 2 horas', read: false, type: 'warning' },
  { id: 3, title: 'Nuevo mensaje', message: 'Roberto Auto ha respondido a tu pregunta.', time: 'Ayer', read: true, type: 'info' },
  { id: 4, title: 'Bienvenido', message: 'Gracias por unirte a EduCloud.', time: 'Hace 3 días', read: true, type: 'success' }
];

// --- Mock Data for Communications View ---

export const MOCK_CHATS: ChatConversation[] = [
  {
    id: 1,
    name: "Dr. Evelyn Reed",
    role: "Tutor",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704a",
    online: true,
    unread: 1,
    messages: [
      { id: 1, text: "Hola Alex, ¿cómo va el proyecto de Nmap?", sender: 'other', time: '10:30' },
      { id: 2, text: "Va bien, tengo una duda con los argumentos de salida.", sender: 'me', time: '10:32' },
      { id: 3, text: "Claro, dime en qué puedo ayudarte.", sender: 'other', time: '10:33' }
    ]
  },
  {
    id: 2,
    name: "Carlos Redes",
    role: "Alumno",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704b",
    online: false,
    unread: 0,
    messages: [
      { id: 1, text: "¿Viste el video nuevo del módulo 3?", sender: 'other', time: 'Ayer' },
      { id: 2, text: "Sí, la parte de Machine Learning está intensa.", sender: 'me', time: 'Ayer' }
    ]
  },
  {
    id: 3,
    name: "Soporte Técnico",
    role: "Admin",
    avatar: "https://ui-avatars.com/api/?name=Soporte+Tecnico&background=random",
    online: true,
    unread: 0,
    messages: [
      { id: 1, text: "Tu ticket #4829 ha sido resuelto.", sender: 'other', time: 'Lun' }
    ]
  }
];

export const MOCK_EMAILS: Email[] = [
  {
    id: 1,
    from: "Secretaría Académica",
    fromEmail: "secretaria@cibermedida.edu",
    subject: "Recordatorio: Inscripción a TFM",
    preview: "Estimado alumno, le recordamos que el plazo para inscribir su Trabajo Final de Máster...",
    body: "Estimado alumno,\n\nLe recordamos que el plazo para inscribir su Trabajo Final de Máster finaliza el próximo viernes.\n\nPor favor, asegúrese de tener su propuesta lista y validada por su tutor.\n\nAtentamente,\nSecretaría Académica",
    date: "10:45 AM",
    read: false,
    folder: 'inbox',
    avatar: "https://ui-avatars.com/api/?name=Sec+Acad&background=ef4444&color=fff"
  },
  {
    id: 2,
    from: "Dr. Evelyn Reed",
    fromEmail: "e.reed@cibermedida.edu",
    subject: "Feedback Entrega 1",
    preview: "Hola Alex, he revisado tu entrega preliminar y tengo algunos comentarios...",
    body: "Hola Alex,\n\nHe revisado tu entrega preliminar. En general está muy bien, pero necesito que profundices más en la sección de análisis de riesgos.\n\nTe adjunto un documento con notas detalladas.\n\nSaludos,\nEvelyn",
    date: "Ayer",
    read: true,
    folder: 'inbox',
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704a"
  },
  {
    id: 3,
    from: "Yo",
    fromEmail: "alex.estudiante@educloud.ai",
    subject: "Duda sobre el examen final",
    preview: "Buenos días, quería consultar sobre el formato del examen...",
    body: "Buenos días,\n\nQuería consultar sobre el formato del examen final. ¿Será tipo test o desarrollo práctico?\n\nGracias,\nAlex",
    date: "Lun",
    read: true,
    folder: 'sent',
    avatar: MOCK_USER.avatar
  }
];