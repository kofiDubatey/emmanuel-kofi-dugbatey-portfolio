import { 
  Brain, 
  Code2, 
  Database, 
  Globe, 
  Stethoscope, 
  Cpu, 
  Layers, 
  Terminal,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  ChevronRight,
  Microscope,
  Smartphone,
  Bot,
  Activity,
  Search,
  DatabaseZap,
  CpuIcon,
  Server,
  Rocket
} from 'lucide-react';
import malariaSpeciesDetector from './assets/projects/malaria-species-detector.jpg';
import saatTracker from './assets/projects/saat-tracker.jpg';
import doc2Patient from './assets/projects/doc2patient.jpg';
import naesiXmart from './assets/projects/naesi-xmart.jpg';
import innoGuideChatbot from './assets/projects/innoguide-chatbot.jpg';
import virtualInnovationHub from './assets/projects/virtual-innovation-hub.jpg';

export const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Milestones', href: '#gallery' },
  { name: 'Certificates', href: '#certificates' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS = [
  { name: 'GitHub', href: 'https://github.com/kofiDubatey', icon: Github },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/emmanuel-kofi-dugbatey-95867024b/', icon: Linkedin },
  { name: 'Email', href: 'mailto:kofidugbatey59@gmail.com', icon: Mail },
];

export const SKILLS = [
  {
    category: 'AI / Machine Learning',
    icon: Brain,
    items: ['PyTorch', 'Deep Learning', 'Computer Vision', 'U-Net', 'U-Net++', 'NLP'],
  },
  {
    category: 'Software Engineering',
    icon: Code2,
    items: ['Python', 'Flask', 'FastAPI', 'APIs', 'React', 'TypeScript'],
  },
  {
    category: 'Data & Systems',
    icon: Database,
    items: ['PostgreSQL', 'Redis', 'Celery', 'System Architecture'],
  },
  {
    category: 'Deployment',
    icon: Terminal,
    items: ['Docker', 'Gunicorn', 'Render', 'Netlify', 'CI/CD'],
  },
  {
    category: 'Biomedical',
    icon: Stethoscope,
    items: ['Bioinformatics', 'Medical Device Design', 'Medical Imaging', 'Digital Health'],
  },
];

export const PROJECTS = [
  {
    title: 'Malaria Detection System',
    description: 'Advanced segmentation and classification pipeline using U-Net++ with EfficientNet-B4 encoder for high-precision malaria parasite detection.',
    tech: ['PyTorch', 'U-Net++', 'EfficientNet-B4', 'Computer Vision'],
    impact: 'Automates parasite detection, reducing diagnostic time and human error in resource-limited settings.',
    link: 'https://huggingface.co/spaces/finalyearprojectonmalaria/Malaria_Species_classifier',
    image: malariaSpeciesDetector,
    icon: Microscope,
  },
  {
    title: 'SA$AT Tracker',
    description: 'A comprehensive full-stack system for managing attendance, timetables, and automated SMS notifications.',
    tech: ['Flask', 'Redis', 'Celery', 'PostgreSQL'],
    impact: 'Streamlined administrative workflows and improved communication efficiency for educational institutions.',
    link: 'https://saat-app.onrender.com/',
    image: saatTracker,
    icon: Activity,
  },
  {
    title: 'Doc2Patient',
    description: 'Teleconsultation platform enabling global doctor-patient interaction in multiple languages, optimized for low-resource settings.',
    tech: ['React', 'Node.js', 'WebRTC', 'Multi-language Support'],
    impact: 'Democratizing healthcare access by connecting patients with specialists regardless of geographical barriers.',
    link: 'https://doc2patient.onrender.com/',
    image: doc2Patient,
    icon: Globe,
  },
  {
    title: 'Naesi Xmart AI Pharmacy Academy',
    description: 'AI-driven educational platform for pharmacy students featuring intelligent Q&A, slide analysis, and automated question generation.',
    tech: ['NLP', 'OpenAI API', 'React', 'Python'],
    impact: 'Personalized learning experience for pharmacy students through contextual insight extraction and interactive challenges.',
    link: 'https://naesixmart.netlify.app/',
    image: naesiXmart,
    icon: Bot,
  },
  {
    title: 'InnoGuide Chatbot',
    description: 'A context-aware university and innovation-hub assistant that helps users discover research units, updates, and support resources.',
    tech: ['Gemini', 'RAG', 'React', 'Knowledge Base'],
    impact: 'Makes institutional knowledge easier to access through guided conversational search and curated source grounding.',
    link: '#',
    image: innoGuideChatbot,
    icon: Smartphone,
  },
  {
    title: 'Virtual Innovation Hub',
    description: 'A strategic platform connecting academia to industry to foster collaboration and innovation.',
    tech: ['React', 'Tailwind CSS', 'Leadership Strategy'],
    impact: 'Accelerated the transition of research projects into viable commercial products.',
    link: 'https://virtualhub-ug.netlify.app/',
    image: virtualInnovationHub,
    icon: Layers,
  },
];

export const EXPERIENCE = [
  {
    role: 'AI & Digitalization Lead',
    company: 'IAST',
    period: 'Present',
    description: 'Leading digital transformation initiatives and AI integration strategies for healthcare and industrial systems.',
    achievements: ['AI Strategy', 'Digital Transformation', 'System Integration'],
  },
  {
    role: 'Research Intern',
    company: 'WACCBIP',
    period: 'Previous',
    description: 'Conducted research in bioinformatics and medical imaging, focusing on deep learning applications in healthcare.',
    achievements: ['Bioinformatics', 'Medical Imaging', 'Deep Learning'],
  },
  {
    role: 'Leadership Role',
    company: 'Biomedical Engineering Society',
    period: 'University Tenure',
    description: 'Fostered a community of innovators and organized technical workshops for aspiring biomedical engineers.',
    achievements: ['Community Building', 'Technical Workshops', 'Innovation'],
  },
];

export const PROCESS_STEPS = [
  {
    title: 'Problem Identification',
    description: 'Deep diving into real-world healthcare challenges to find high-impact opportunities for innovation.',
    icon: Search,
  },
  {
    title: 'Data Collection & Processing',
    description: 'Gathering and curating high-quality datasets, ensuring ethical standards and technical precision.',
    icon: DatabaseZap,
  },
  {
    title: 'Model Development',
    description: 'Building robust AI models using state-of-the-art architectures like U-Net++ and EfficientNet.',
    icon: CpuIcon,
  },
  {
    title: 'System Integration',
    description: 'Developing full-stack architectures to turn models into functional, user-facing applications.',
    icon: Server,
  },
  {
    title: 'Deployment & Scaling',
    description: 'Deploying systems using Docker and cloud platforms to reach users and create real impact.',
    icon: Rocket,
  },
];
