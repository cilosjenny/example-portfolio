import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

// ─── EDIT YOUR INFO HERE ──────────────────────────────────────
export const DATA = {
  name: 'Seu Nome',
  role: 'Desenvolvedor Full Stack',
  tagline: 'Construindo interfaces que as pessoas adoram usar.',
  location: 'Brasil',
  email: 'seuemail@exemplo.com',
  github: 'https://github.com/seu-usuario',
  linkedin: 'https://linkedin.com/in/seu-usuario',

  about: `Olá! Sou um desenvolvedor apaixonado por criar produtos digitais
  com foco em usabilidade, performance e design. Tenho experiência
  construindo aplicações web modernas do front ao back-end.
  Quando não estou codando, estou explorando novas tecnologias
  e aprendendo coisas novas.`,

  projects: [
    {
      id: 1,
      title: 'Projeto Alpha',
      description: 'Uma aplicação web moderna construída com React e Node.js. Possui autenticação, dashboard em tempo real e integração com APIs externas.',
      tags: ['React', 'Node.js', 'PostgreSQL'],
      link: '#',
      repo: '#',
      year: '2024',
    },
    {
      id: 2,
      title: 'Projeto Beta',
      description: 'E-commerce completo com carrinho de compras, pagamentos via Stripe e painel administrativo para gestão de produtos.',
      tags: ['Next.js', 'Stripe', 'Prisma'],
      link: '#',
      repo: '#',
      year: '2024',
    },
    {
      id: 3,
      title: 'Projeto Gamma',
      description: 'API RESTful documentada com Swagger, com sistema de autenticação JWT, cache com Redis e deploy em containers Docker.',
      tags: ['Python', 'FastAPI', 'Redis', 'Docker'],
      link: '#',
      repo: '#',
      year: '2023',
    },
  ],

  skills: {
    'Front-end': ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML/CSS'],
    'Back-end': ['Node.js', 'Python', 'FastAPI', 'REST APIs', 'GraphQL'],
    'Banco de Dados': ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma'],
    'DevOps & Cloud': ['Git', 'Docker', 'Vercel', 'AWS', 'CI/CD'],
  },
}
// ──────────────────────────────────────────────────────────────

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}